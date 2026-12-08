// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 kuialek. Part of PersiAlgo, https://github.com/kuialek/persialgo (see LICENSE).
// Run with: claude plugin test plugins/persialgo
// Each test runs the mod against an in-memory file system: nothing touches the disk.
import { describe, expect, test } from 'claude-code/testing'
import type { On } from 'claude-code'

import {
  byLatest,
  findSensitive,
  fitNewest,
  githubRepo,
  loadKind,
  logBase,
  newestExchanges,
  normalize,
  parseGates,
  privateWords,
  readSettings,
  recentText,
  relative,
  shouldHint,
  shouldSizeHint,
  withPointer,
} from '../hooks/lib'

const ROOT = '/Users/sam/Documents/acme-billing'
const MANIFEST = JSON.stringify({ name: 'persialgo', version: '0.2.0', repository: 'https://github.com/example/persialgo' })
const NOW = Date.UTC(2026, 11, 7, 9, 30)

const TEMPLATE: Record<string, string> = {
  'state.md': '# State\n',
  'CONTEXT-MAP.md': '# Context map\n- Why something was decided → [decisions](decisions.md)\n',
  'decisions.md': '# Decisions\n',
  'friction-log.md': '# Friction log\n',
  'thread.md': '(no exchanges recorded yet)\n',
  '.gitignore': 'log/*\n',
  'log/.gitkeep': '',
}

class NotFound extends Error {
  code = 'ENOENT'
}

// What a test can set or read beneath the mod: the session id, the context fill, the status
// line, and the clock (each write stamps the file with it).
type Live = { id?: string; percent?: number; status?: string; now?: number }

// A file system in a Map. Template files are served under any path ending in templates/persi/
// (the plugin's own folder in a test is wherever the kit loads it from). Each file has a
// version that every write bumps, as $.fs's conditional writes need.
function memoryFs(on: On, files: Map<string, string>, live: Live) {
  const meta = new Map<string, { version: number; mtimeMs: number }>()
  let versions = 1
  const touch = (p: string) => meta.set(p, { version: ++versions, mtimeMs: live.now ?? NOW })
  const metaOf = (p: string) => meta.get(p) ?? { version: 1, mtimeMs: 0 }
  const templateOf = (p: string) => {
    const m = p.match(/\/templates\/persi\/(.+)$/)
    if (m && m[1] in TEMPLATE) return TEMPLATE[m[1]]
    if (p.endsWith('/PROTOCOL.md')) return 'PROTOCOL TEXT'
    if (p.endsWith('/.claude-plugin/plugin.json') && !p.startsWith(ROOT)) return MANIFEST
    return undefined
  }
  const fileAt = (p: string) => files.get(p) ?? templateOf(p)
  const isDir = (p: string) =>
    /\/templates\/persi(\/log)?$/.test(p) || [...files.keys()].some(f => f.startsWith(p + '/'))
  const versionNow = (p: string) => (fileAt(p) === undefined ? 0 : metaOf(p).version)

  on('fs.read', (_, e) => {
    const text = fileAt(e.path)
    if (text === undefined) throw new NotFound(e.path)
    return { value: text }
  })
  on('fs.write', (_, e) => {
    if (e.ifVersion !== undefined && versionNow(e.path) !== e.ifVersion) {
      return { value: { isSet: false, version: versionNow(e.path) } }
    }
    files.set(e.path, e.text)
    touch(e.path)
    return { value: e.ifVersion === undefined ? undefined : { isSet: true, version: metaOf(e.path).version } }
  })
  on('fs.remove', (_, e) => {
    if (e.ifVersion !== undefined && versionNow(e.path) !== e.ifVersion) {
      return { value: { isDeleted: false, version: versionNow(e.path) } }
    }
    if (!files.has(e.path)) throw new NotFound(e.path)
    files.delete(e.path)
    meta.delete(e.path)
    return { value: e.ifVersion === undefined ? undefined : { isDeleted: true, version: 0 } }
  })
  on('fs.copy', (_, e) => {
    const text = fileAt(e.from)
    if (text === undefined) throw new NotFound(e.from)
    files.set(e.to, text)
    touch(e.to)
    return { value: undefined }
  })
  on('fs.exists', (_, e) => ({ value: fileAt(e.path) !== undefined || isDir(e.path) }))
  on('fs.stat', (_, e) => {
    const text = fileAt(e.path)
    if (text !== undefined) {
      const m = metaOf(e.path)
      return { value: { kind: 'file', size: text.length, mtimeMs: m.mtimeMs, isLink: false, version: m.version } }
    }
    if (isDir(e.path)) return { value: { kind: 'dir', size: 0, mtimeMs: 0, isLink: false } }
    throw new NotFound(e.path)
  })
  on('fs.list', (_, e) => {
    if (/\/templates\/persi$/.test(e.path)) {
      return {
        value: [
          ...Object.keys(TEMPLATE)
            .filter(k => !k.includes('/'))
            .map(name => ({ name, kind: 'file' as const, size: 1, mtimeMs: 0, isLink: false })),
          { name: 'log', kind: 'dir' as const, size: 0, mtimeMs: 0, isLink: false },
        ],
      }
    }
    if (/\/templates\/persi\/log$/.test(e.path)) {
      return { value: [{ name: '.gitkeep', kind: 'file' as const, size: 0, mtimeMs: 0, isLink: false }] }
    }
    // Anything else: the files and folders directly inside.
    const inside = new Map<string, { name: string; kind: 'file' | 'dir'; size: number; mtimeMs: number; isLink: boolean }>()
    for (const [p, text] of files) {
      if (!p.startsWith(e.path + '/')) continue
      const [name, ...rest] = p.slice(e.path.length + 1).split('/')
      if (!name) continue
      inside.set(
        name,
        rest.length
          ? { name, kind: 'dir', size: 0, mtimeMs: 0, isLink: false }
          : { name, kind: 'file', size: text.length, mtimeMs: metaOf(p).mtimeMs, isLink: false },
      )
    }
    if (!inside.size && !isDir(e.path)) throw new NotFound(e.path)
    return { value: [...inside.values()] }
  })
}

// Everything beneath the mod: the engine's own answers.
function engine(on: On, files: Map<string, string>, live: Live = {}) {
  memoryFs(on, files, live)
  on('session.id', () => {
    if (live.id === undefined) throw new Error('no session id')
    return { value: live.id }
  })
  on('session.usage', () => {
    if (live.percent === undefined) throw new Error('no usage')
    return { value: { context: { window: 200_000, tokens: live.percent * 2_000, percent: live.percent } } as never }
  })
  on('session.root', () => ({ value: ROOT }))
  on('clock.now', () => ({ value: live.now ?? NOW }))
  on('store.get', () => ({ value: undefined }))
  on('store.set', () => ({ value: undefined }))
  on('ui.status', (_, e) => {
    live.status = e.text
    return { value: undefined }
  })
  on('tool.register', (_, e) => ({ value: { name: `mcp__persialgo__${e.name}` } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('prompt.submit', (_, e) => ({ text: e.text, context: e.context }))
  on('turn.complete', (_, e) => ({ text: e.answer }))
}

function enabledProject(): Map<string, string> {
  return new Map([
    [`${ROOT}/persi/state.md`, '# State\n## Project\nA test project.\n'],
    [`${ROOT}/persi/CONTEXT-MAP.md`, '# Context map\n'],
    [`${ROOT}/persi/thread.md`, '(no exchanges recorded yet)\n'],
  ])
}

describe('lib', () => {
  test('paths normalize and relate with forward slashes', () => {
    expect(normalize('C:\\Users\\me\\proj\\..\\x')).toBe('C:/Users/me/x')
    expect(normalize('/a/./b//c/')).toBe('/a/b/c')
    expect(relative('/proj', '/proj/persi/state.md')).toBe('persi/state.md')
    expect(relative('/proj/persi', '/proj/docs/x.md')).toBe('../docs/x.md')
  })

  test('gates are read from the context map, comments skipped', () => {
    const gates = parseGates(
      '## Gates\n- Asking why → [decisions](decisions.md)\n<!-- - Hidden → [x](x.md) -->\n- plain line\n',
    )
    expect(gates).toEqual([{ section: 'Gates', condition: 'Asking why', label: 'decisions', href: 'decisions.md' }])
  })

  test('the CLAUDE.md pointer is added once', () => {
    const once = withPointer('# Notes\n')
    expect(once).toContain('persi/state.md')
    expect(withPointer(once ?? '')).toBe(null)
  })

  test('the share check flags what could identify the user or project', () => {
    const words = privateWords(ROOT)
    expect(words).toEqual(['sam', 'acme-billing'])
    const draft =
      'Proposal: shorter state\nSeen in acme-billing at /Users/sam/x.ts, mail sam@example.com, ' +
      'key ghp_abcdefghijklmnopqrstuvwxyz0123, docs https://internal.example.com/a and ' +
      'https://github.com/example/persialgo/issues/1'
    const kinds = findSensitive(draft, { words, repo: 'example/persialgo' }).map(f => f.kind)
    expect(kinds).toEqual(
      expect.arrayContaining(['file path', 'email address', 'key or token', 'web link', 'project or user name']),
    )
    const found = findSensitive(draft, { words, repo: 'example/persialgo' })
    expect(found.some(f => f.text.includes('github.com/example/persialgo'))).toBe(false)
    expect(found.find(f => f.kind === 'key or token')?.text).toContain('hidden')
    expect(findSensitive('Claude re-read a large file every session.', { words })).toEqual([])
  })

  test('only the user can keep a flagged item, and never a key', () => {
    const words = privateWords(ROOT)
    const text = 'see https://docs.example.com and ghp_abcdefghijklmnopqrstuvwxyz0123'
    const kept = findSensitive(text, {
      words,
      keep: ['https://docs.example.com', 'ghp_abcdefghijklmnopqrstuvwxyz0123'],
    })
    expect(kept.map(f => f.kind)).toEqual(['key or token'])
  })

  test('the upstream repository is read from several spellings', () => {
    expect(githubRepo('https://github.com/a-b/persialgo.git')).toBe('a-b/persialgo')
    expect(githubRepo({ url: 'git@github.com:a/b.git' })).toBe('a/b')
    expect(githubRepo('a/b')).toBe('a/b')
    expect(githubRepo('https://gitlab.com/a/b')).toBe(null)
    expect(githubRepo(undefined)).toBe(null)
  })

  test('reset hints come at 12, then every 3', () => {
    expect([11, 12, 13, 15, 18].map(shouldHint)).toEqual([false, true, false, true, true])
  })

  test('a session.load is read as clear, resume, branch or rewind', () => {
    expect(loadKind({ messages: [] })).toBe('clear')
    expect(loadKind({})).toBe('clear')
    expect(loadKind({ id: 'a' })).toBe('resume')
    expect(loadKind({ messages: [{}] })).toBe('branch')
    expect(loadKind({ id: 'a', messages: [{}] })).toBe('rewind')
  })

  test('size hints come at 50% full, then every 10 points more', () => {
    expect(shouldSizeHint(49, undefined)).toBe(false)
    expect(shouldSizeHint(50, undefined)).toBe(true)
    expect(shouldSizeHint(58, 50)).toBe(false)
    expect(shouldSizeHint(60, 50)).toBe(true)
  })

  test('the newest exchanges across conversations come oldest first, each labeled', () => {
    const ex = (at: string) => ({ at, you: at, claude: 'ok' })
    const a = { id: 'aaaaaaaa-1', last: '2026-12-08 09:05', exchanges: [ex('2026-12-08 09:00'), ex('2026-12-08 09:05')] }
    const b = { id: 'bbbbbbbb-2', last: '2026-12-08 09:03', exchanges: [ex('2026-12-08 09:01'), ex('2026-12-08 09:03')] }
    expect(newestExchanges([a, b], 3).map(e => `${e.at} ${e.from}`)).toEqual([
      '2026-12-08 09:01 bbbbbbbb-2',
      '2026-12-08 09:03 bbbbbbbb-2',
      '2026-12-08 09:05 aaaaaaaa-1',
    ])
    expect(byLatest([b, a]).map(c => c.id)).toEqual(['aaaaaaaa-1', 'bbbbbbbb-2'])
    // Within one minute, the exact time decides.
    const c = { id: 'c', exchanges: [{ at: '2026-12-08 09:05', t: 2, you: 'c', claude: '' }] }
    const d = { id: 'd', exchanges: [{ at: '2026-12-08 09:05', t: 1, you: 'd', claude: '' }] }
    expect(newestExchanges([c, d], 2).map(e => e.from)).toEqual(['d', 'c'])
    expect(logBase('2026-12-08', 'aaaaaaaa-1')).toBe('2026-12-08-aaaaaaaa')
    expect(logBase('2026-12-08', 'default')).toBe('2026-12-08')
  })

  test('when exchanges are over the limit, the oldest are left out, never the newest', () => {
    const blocks = ['a'.repeat(1500), 'b'.repeat(1500), 'c'.repeat(1500)]
    expect(fitNewest(blocks, 2600)).toEqual({ text: 'c'.repeat(1500), left: 2 })
    expect(fitNewest(blocks, 4000)).toEqual({ text: `${'b'.repeat(1500)}\n${'c'.repeat(1500)}`, left: 1 })
    const one = fitNewest(['x'.repeat(5000)], 1000)
    expect(one.text.startsWith('xxx')).toBe(true)
    expect(one.text.length).toBeLessThan(1000)
  })

  test('settings are read leniently and limits kept between 500 and 30,000', () => {
    expect(readSettings('')).toEqual({ limits: { state: 3200, map: 2200, recent: 2600 }, recentAtStart: 'auto' })
    expect(readSettings('not json').limits.state).toBe(3200)
    const s = readSettings(JSON.stringify({ limits: { state: 9000, map: 10, recent: 1e9 }, recentAtStart: 'all' }))
    expect(s).toEqual({ limits: { state: 9000, map: 500, recent: 30000 }, recentAtStart: 'all' })
    expect(readSettings(JSON.stringify({ limits: { state: 'big' }, recentAtStart: 'everything' }))).toEqual(readSettings(''))
  })

  test('a new conversation gets the one it continues and a list of the others', () => {
    const conv = (id: string, last: string, you: string) => ({
      id, last, first: `${you} first`, total: 4, exchanges: [{ at: last, you, claude: 'answer' }],
    })
    const convs = [conv('cleared-1', '2026-12-08 09:00', 'cleared q'), conv('other-22', '2026-12-08 08:00', 'other q'),
      conv('current', '2026-12-08 07:00', 'current q')]
    const auto = recentText({ convs, current: 'current', continues: 'cleared-1', mode: 'auto', budget: 2600 })
    expect(auto).toContain('continues (cleared-)')
    expect(auto).toContain('**You:** cleared q')
    expect(auto).toContain('- 2026-12-08 08:00 · other-22 · "other q first" · 4 exchanges')
    expect(auto).not.toContain('**You:** other q')
    expect(auto).not.toContain('current q')
    expect(auto).toContain('read only the part that matches') // a log is searched, never read whole
    const all = recentText({ convs, current: 'current', continues: null, mode: 'all', budget: 2600 })
    expect(all).toContain('**You:** cleared q')
    expect(all).toContain('**You:** other q')
    expect(all).not.toContain('current q')
    expect(recentText({ convs, current: 'current', continues: null, mode: 'none', budget: 2600 })).toContain('chose None')
    expect(recentText({ convs: [], current: 'x', continues: null, mode: 'auto', budget: 2600 })).toBe('(none yet)')
  })
})

describe('mod', () => {
  test('a project without persi/ gets one line, once, and the Turn on band', async ($, on) => {
    const files = new Map<string, string>()
    engine(on, files)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })

    const first = await $.prompt.submit({ text: 'hello' })
    expect('context' in first ? first.context?.join('\n') : '').toContain('not enabled in this project')
    const second = await $.prompt.submit({ text: 'again' })
    expect('context' in second ? (second.context ?? []).length : -1).toBe(0)

    for (const surface of ['terminal', 'desktop'] as const) {
      const ui = await $.ui.mount({ plugin: 'persialgo', component: 'AbovePrompt', surface, props: {} as never })
      expect((await ui.find({ type: 'Button', key: 'turn-on' }))?.text).toBe('Turn on')
      await ui.unmount()
    }
    expect(files.size).toBe(0)
  })

  test('Turn on runs /persialgo:init as a command and hides the band', async ($, on) => {
    const files = new Map<string, string>()
    engine(on, files)
    const ran: string[] = []
    on('command.run', (_, e) => {
      ran.push(e.command)
      return { text: '' }
    })
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })

    const ui = await $.ui.mount({ plugin: 'persialgo', component: 'AbovePrompt', surface: 'desktop', props: {} as never })
    await ui.press({ key: 'turn-on' })
    expect(ran).toEqual(['persialgo:init'])
    expect(await ui.find({ type: 'Button', key: 'turn-on' })).toBeUndefined()
    await ui.unmount()
  })

  test('if setup cannot start, the band comes back with a hint', async ($, on) => {
    const files = new Map<string, string>()
    engine(on, files)
    const toasts: string[] = []
    on('command.run', () => {
      throw new Error('refused')
    })
    on('ui.toast', (_, e) => {
      toasts.push(e.text)
      return { value: undefined }
    })
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })

    const ui = await $.ui.mount({ plugin: 'persialgo', component: 'AbovePrompt', surface: 'desktop', props: {} as never })
    await ui.press({ key: 'turn-on' })
    expect((await ui.find({ type: 'Button', key: 'turn-on' }))?.text).toBe('Turn on')
    expect(toasts.join('\n')).toContain('/persialgo:init')
    await ui.unmount()
  })

  test('an enabled project loads persi/ on the first message and records the exchange', async ($, on) => {
    const files = enabledProject()
    const live: Live = {}
    engine(on, files, live)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    expect(live.status).toBe('PersiAlgo on · 0 since reset')

    const sent = await $.prompt.submit({ text: 'What is this project?' })
    const context = 'context' in sent ? (sent.context ?? []).join('\n') : ''
    expect(context).toContain('# PersiAlgo active')
    expect(context).toContain('PROTOCOL TEXT')
    expect(context).toContain('A test project.')

    await $.turn.complete({ answer: 'A test project.', durationMs: 5, isAborted: false, turnId: 't1', reason: 'answer' })

    const thread = files.get(`${ROOT}/persi/thread.md`) ?? ''
    expect(thread).toContain('**You:** What is this project?')
    expect(thread).toContain('**Claude:** A test project.')
    const logs = [...files.keys()].filter(k => k.startsWith(`${ROOT}/persi/log/`))
    expect(logs.length).toBe(1)
    expect(JSON.parse(files.get(`${ROOT}/persi/.runtime/conversations/default.json`) ?? '{}').count).toBe(1)
    expect(live.status).toBe('PersiAlgo on · 1 since reset')

    const later = await $.prompt.submit({ text: 'next' })
    expect('context' in later ? (later.context ?? []).length : -1).toBe(0)
  })

  test("a subagent's reply is not recorded", async ($, on) => {
    const files = enabledProject()
    engine(on, files)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    await $.prompt.submit({ text: 'build it' })
    await $.turn.complete({
      answer: 'report',
      durationMs: 5,
      isAborted: false,
      turnId: 't2',
      reason: 'answer',
      agentId: 'a1',
    })
    expect(files.get(`${ROOT}/persi/thread.md`)).toBe('(no exchanges recorded yet)\n')
  })

  test('setup copies the template without overwriting, and adds the pointer once', async ($, on) => {
    const files = new Map([[`${ROOT}/persi/state.md`, 'MINE']])
    engine(on, files)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })

    const made = await $.tool.call({ tool: 'mcp__persialgo__setup', obsidian: false })
    expect(typeof (made as { result?: unknown }).result).toBe('string')
    expect(files.get(`${ROOT}/persi/state.md`)).toBe('MINE')
    expect(files.get(`${ROOT}/persi/CONTEXT-MAP.md`)).toContain('Context map')
    expect(files.has(`${ROOT}/persi/log/.gitkeep`)).toBe(true)
    expect(files.get(`${ROOT}/CLAUDE.md`)).toContain('persi/state.md')

    const pointer = files.get(`${ROOT}/CLAUDE.md`)
    await $.tool.call({ tool: 'mcp__persialgo__setup', obsidian: false })
    expect(files.get(`${ROOT}/CLAUDE.md`)).toBe(pointer)
  })

  test('the Obsidian edition writes map.canvas after a reply', async ($, on) => {
    const files = enabledProject()
    files.set(`${ROOT}/persi/OBSIDIAN.md`, 'vault-root: project\n')
    files.set(`${ROOT}/persi/CONTEXT-MAP.md`, '## Gates\n- Why → [decisions](decisions.md)\n')
    files.set(`${ROOT}/persi/decisions.md`, '# Decisions\n')
    engine(on, files)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    await $.prompt.submit({ text: 'hi' })
    await $.turn.complete({ answer: 'hello', durationMs: 5, isAborted: false, turnId: 't3', reason: 'answer' })

    const canvas = JSON.parse(files.get(`${ROOT}/persi/map.canvas`) ?? '{}')
    expect(canvas.nodes[1]).toEqual(expect.objectContaining({ type: 'file', file: 'persi/decisions.md' }))
    expect(canvas.edges[0].label).toBe('Why')
  })

  test('a turn nobody typed is not recorded', async ($, on) => {
    const files = enabledProject()
    engine(on, files)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    await $.turn.complete({ answer: 'A background notice was handled.', durationMs: 5, isAborted: false, turnId: 't4', reason: 'answer' })
    expect(files.get(`${ROOT}/persi/thread.md`)).toBe('(no exchanges recorded yet)\n')
    expect([...files.keys()].some(k => k.includes('/persi/log/'))).toBe(false)
  })

  // (The test kit can't raise session.load, so /clear and /resume are checked in live runs.)
  test('a resumed session picks up its own count; a new one starts at 0', async ($, on) => {
    const files = enabledProject()
    files.set(`${ROOT}/persi/.runtime/conversations/old.json`, JSON.stringify({ id: 'old', count: 9 }))
    files.set(`${ROOT}/persi/.runtime/conversations/other.json`, JSON.stringify({ id: 'other', count: 3 }))
    const live: Live = { id: 'old' }
    engine(on, files, live)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    expect(live.status).toBe('PersiAlgo on · 9 since reset')
    const sent = await $.prompt.submit({ text: 'where were we?' })
    expect('context' in sent ? (sent.context ?? []).join('\n') : '').toContain('# PersiAlgo active')
    expect(JSON.parse(files.get(`${ROOT}/persi/.runtime/conversations/other.json`) ?? '{}').count).toBe(3)
  })

  test('a new conversation starts at 0', async ($, on) => {
    const files = enabledProject()
    files.set(`${ROOT}/persi/.runtime/conversations/old.json`, JSON.stringify({ id: 'old', count: 9 }))
    const live: Live = { id: 'new' }
    engine(on, files, live)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    expect(live.status).toBe('PersiAlgo on · 0 since reset')
  })

  test('the start band offers what to load, and the choice decides the load', async ($, on) => {
    const files = enabledProject()
    files.set(`${ROOT}/persi/.runtime/conversations/bbbbbbbb-x.json`, JSON.stringify({
      id: 'bbbbbbbb-x', first: 'refactor the parser', last: '2026-12-07 08:00', total: 4,
      exchanges: [{ at: '2026-12-07 08:00', you: 'parser question', claude: 'parser answer' }],
    }))
    const live: Live = { id: 'aaaaaaaa-new' }
    engine(on, files, live)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    const ui = await $.ui.mount({ plugin: 'persialgo', component: 'AbovePrompt', surface: 'desktop', props: {} as never })
    expect((await ui.find({ type: 'Button', key: 'recent-auto' }))?.text).toBe('✓ Standard')
    await ui.press({ key: 'recent-all' })
    expect((await ui.find({ type: 'Button', key: 'recent-all' }))?.text).toBe('✓ All recent')

    const sent = await $.prompt.submit({ text: 'hello' })
    const context = 'context' in sent ? (sent.context ?? []).join('\n') : ''
    expect(context).toContain('## Recent conversations')
    expect(context).toContain('**You:** parser question')
    expect(await ui.find({ type: 'Button', key: 'recent-all' })).toBeUndefined()
    await ui.unmount()
  })

  test('by default a new conversation gets a list line, not the exchanges', async ($, on) => {
    const files = enabledProject()
    files.set(`${ROOT}/persi/.runtime/conversations/bbbbbbbb-x.json`, JSON.stringify({
      id: 'bbbbbbbb-x', first: 'refactor the parser', last: '2026-12-07 08:00', total: 4,
      exchanges: [{ at: '2026-12-07 08:00', you: 'parser question', claude: 'parser answer' }],
    }))
    engine(on, files, { id: 'aaaaaaaa-new' })
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    const sent = await $.prompt.submit({ text: 'hello' })
    const context = 'context' in sent ? (sent.context ?? []).join('\n') : ''
    expect(context).toContain('· bbbbbbbb · "refactor the parser" · 4 exchanges')
    expect(context).not.toContain('parser question')
  })

  test("a project's settings set its limits and what loads at start", async ($, on) => {
    const files = enabledProject()
    files.set(`${ROOT}/persi/state.md`, `# State\n${'s'.repeat(800)}`)
    files.set(`${ROOT}/persi/settings.json`, JSON.stringify({ limits: { state: 600 }, recentAtStart: 'all' }))
    files.set(`${ROOT}/persi/.runtime/conversations/bbbbbbbb-x.json`, JSON.stringify({
      id: 'bbbbbbbb-x', first: 'parser', last: '2026-12-07 08:00', total: 1,
      exchanges: [{ at: '2026-12-07 08:00', you: 'parser question', claude: 'parser answer' }],
    }))
    engine(on, files, { id: 'aaaaaaaa-new' })
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    const ui = await $.ui.mount({ plugin: 'persialgo', component: 'AbovePrompt', surface: 'desktop', props: {} as never })
    expect((await ui.find({ type: 'Button', key: 'recent-all' }))?.text).toBe('✓ All recent')
    await ui.unmount()
    const sent = await $.prompt.submit({ text: 'hello' })
    const context = 'context' in sent ? (sent.context ?? []).join('\n') : ''
    expect(context).toContain('state.md is over its 600-character limit')
    expect(context).toContain('clipped 208 chars')
    expect(context).toContain('**You:** parser question')
  })

  test('with no other conversation there is no start band', async ($, on) => {
    engine(on, enabledProject(), { id: 'aaaaaaaa-new' })
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    const ui = await $.ui.mount({ plugin: 'persialgo', component: 'AbovePrompt', surface: 'desktop', props: {} as never })
    expect(await ui.find({ type: 'Button', key: 'recent-auto' })).toBeUndefined()
    await ui.unmount()
  })

  // A reload of the mod's code (an install, an update, an edit of a linked copy) raises
  // session.start again in the same conversation: here, a second $.session.start.
  test('a reload mid-conversation brings back no start band and loads nothing twice', async ($, on) => {
    const files = enabledProject()
    files.set(`${ROOT}/persi/.runtime/conversations/bbbbbbbb-x.json`, JSON.stringify({
      id: 'bbbbbbbb-x', first: 'refactor the parser', last: '2026-12-07 08:00', total: 1,
      exchanges: [{ at: '2026-12-07 08:00', you: 'parser question', claude: 'parser answer' }],
    }))
    const live: Live = { id: 'aaaaaaaa-new' }
    engine(on, files, live)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    const ui = await $.ui.mount({ plugin: 'persialgo', component: 'AbovePrompt', surface: 'desktop', props: {} as never })
    expect(await ui.find({ type: 'Button', key: 'recent-auto' })).toBeDefined()
    const first = await $.prompt.submit({ text: 'hello' })
    expect('context' in first ? (first.context ?? []).join('\n') : '').toContain('# PersiAlgo active')
    await $.turn.complete({ answer: 'hi', durationMs: 5, isAborted: false, turnId: 't1', reason: 'answer' })

    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true }) // the reload
    expect(await ui.find({ type: 'Button', key: 'recent-auto' })).toBeUndefined()
    expect(live.status).toBe('PersiAlgo on · 1 since reset')
    const next = await $.prompt.submit({ text: 'next' })
    expect('context' in next ? (next.context ?? []).length : -1).toBe(0)
    await ui.unmount()
  })

  test('a reload during a reply still records the exchange', async ($, on) => {
    const files = enabledProject()
    engine(on, files, { id: 'aaaaaaaa-new' })
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    await $.prompt.submit({ text: 'install the new version' })
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true }) // the reload
    await $.turn.complete({ answer: 'installed', durationMs: 5, isAborted: false, turnId: 't1', reason: 'answer' })
    expect(files.get(`${ROOT}/persi/thread.md`)).toContain('**You:** install the new version')
    const log = [...files.entries()].find(([k]) => k.startsWith(`${ROOT}/persi/log/`))?.[1] ?? ''
    expect(log).toContain('install the new version')
  })

  test('after a reload Claude still hears when another conversation changed state.md', async ($, on) => {
    const files = enabledProject()
    const live: Live = { id: 'mine', now: NOW }
    engine(on, files, live)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    await $.prompt.submit({ text: 'first' })
    live.now = NOW + 1000
    files.set(`${ROOT}/persi/state.md`, `${files.get(`${ROOT}/persi/state.md`)}\n- from another conversation`)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true }) // the reload
    const sent = await $.prompt.submit({ text: 'second' })
    const context = 'context' in sent ? (sent.context ?? []).join('\n') : ''
    expect(context).toContain('changed outside this conversation')
    expect(context).not.toContain('# PersiAlgo active')
  })

  // Read, Edit and Write as Claude Code would run them: the test answers tool.run beneath the
  // mod's own tool.run hook, noting who held the lock while the tool ran. An Edit appends its
  // new_string; a Write replaces the file.
  function editTool(on: On, files: Map<string, string>, seen: { holder?: string | null }) {
    on('tool.run', (_, e) => {
      const lock = files.get(`${ROOT}/persi/.runtime/state.lock`)
      seen.holder = lock ? (JSON.parse(lock) as { id?: string }).id ?? null : null
      const input = e as { tool: string; file_path?: string; new_string?: string; content?: string }
      if (!input.file_path) return { result: 'done' }
      if (input.tool === 'Read') return { result: files.get(input.file_path) ?? '' }
      if (input.tool === 'Write') files.set(input.file_path, input.content ?? '')
      else files.set(input.file_path, (files.get(input.file_path) ?? '') + (input.new_string ?? ''))
      return { result: 'edited' }
    })
  }
  const STATE = `${ROOT}/persi/state.md`
  const LOCK = `${ROOT}/persi/.runtime/state.lock`

  test("a write to state.md waits for another conversation's lock, then holds its own", async ($, on) => {
    const files = enabledProject()
    files.set(LOCK, JSON.stringify({ id: 'other', at: NOW }))
    const live: Live = { id: 'mine', now: NOW }
    let sleeps = 0
    engine(on, files, live)
    on('clock.sleep', (_, e) => {
      live.now = (live.now ?? NOW) + e.ms
      if (++sleeps === 3) files.delete(LOCK) // the other conversation's write ends
      return { value: undefined }
    })
    const seen: { holder?: string | null } = {}
    editTool(on, files, seen)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    await $.tool.call({ tool: 'Edit', file_path: STATE, old_string: 'x', new_string: '\n- added' })
    expect(sleeps).toBe(3)
    expect(seen.holder).toBe('mine')
    expect(files.has(LOCK)).toBe(false)
    expect(files.get(STATE)).toContain('- added')
  })

  test('a lock left by a stopped conversation is taken over; a live one is waited for 5 s at most', async ($, on) => {
    const files = enabledProject()
    files.set(LOCK, JSON.stringify({ id: 'gone', at: NOW - 60_000 }))
    const live: Live = { id: 'mine', now: NOW }
    let sleeps = 0
    engine(on, files, live)
    on('clock.sleep', (_, e) => {
      live.now = (live.now ?? NOW) + e.ms
      sleeps++
      files.set(LOCK, JSON.stringify({ id: 'busy', at: live.now })) // a busy conversation keeps it
      return { value: undefined }
    })
    const seen: { holder?: string | null } = {}
    editTool(on, files, seen)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    await $.tool.call({ tool: 'Edit', file_path: STATE, old_string: 'x', new_string: 'y' })
    expect([sleeps, seen.holder]).toEqual([0, 'mine'])

    files.set(LOCK, JSON.stringify({ id: 'busy', at: live.now }))
    await $.tool.call({ tool: 'Write', file_path: STATE, content: 'z' })
    expect(sleeps).toBe(100) // 5 s in 50 ms steps, then the write ran anyway
    expect(seen.holder).toBe('busy')
    expect(JSON.parse(files.get(LOCK) ?? '{}').id).toBe('busy')
  })

  test("a write waiting for the person's yes holds no lock; it takes it once allowed", async ($, on) => {
    const files = enabledProject()
    engine(on, files, { id: 'mine', now: NOW })
    const asked: { lockedWhileAsking?: boolean } = {}
    on('tool.check', (_, e) => {
      if ((e as { input?: { file_path?: string } }).input?.file_path === STATE) asked.lockedWhileAsking = files.has(LOCK)
      return { decision: 'allow' }
    })
    const seen: { holder?: string | null } = {}
    editTool(on, files, seen)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    await $.tool.call({ tool: 'Edit', file_path: STATE, old_string: 'x', new_string: '\n- added' })
    expect(asked.lockedWhileAsking).toBe(false)
    expect(seen.holder).toBe('mine')
    expect(files.has(LOCK)).toBe(false)
  })

  test('a whole-file Write of an old copy is refused; an Edit goes on; a Read clears it', async ($, on) => {
    const files = enabledProject()
    engine(on, files, { id: 'mine', now: NOW })
    editTool(on, files, {})
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    await $.tool.call({ tool: 'Read', file_path: STATE })
    files.set(STATE, `${files.get(STATE)}- from another conversation\n`) // while this one waited

    const refused = await $.tool.call({ tool: 'Write', file_path: STATE, content: '# State\nmine only\n' })
    // A refusal at tool.run reaches Claude as the tool's own error.
    expect(refused.isError && refused.text).toContain('since you last read it')
    expect(files.get(STATE)).toContain('- from another conversation')
    expect(files.has(LOCK)).toBe(false)

    await $.tool.call({ tool: 'Edit', file_path: STATE, old_string: 'x', new_string: '- mine\n' })
    expect(files.get(STATE)).toContain('- from another conversation\n- mine')
    // That Edit went onto a copy Claude hasn't seen whole, so a Write is still refused.
    const still = await $.tool.call({ tool: 'Write', file_path: STATE, content: 'z' })
    expect(still.isError).toBe(true)

    await $.tool.call({ tool: 'Read', file_path: STATE })
    const written = await $.tool.call({ tool: 'Write', file_path: STATE, content: '# State\nall of it\n' })
    expect(written.isError).toBeUndefined()
    expect(files.get(STATE)).toBe('# State\nall of it\n')
  })

  test('other files take no lock', async ($, on) => {
    const files = enabledProject()
    engine(on, files, { id: 'mine' })
    const seen: { holder?: string | null } = {}
    editTool(on, files, seen)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    await $.tool.call({ tool: 'Edit', file_path: `${ROOT}/persi/decisions.md`, old_string: 'x', new_string: 'y' })
    expect(seen.holder).toBe(null)
  })

  test('Claude hears once when another conversation changed state.md, never for its own edit', async ($, on) => {
    const files = enabledProject()
    const live: Live = { id: 'mine', now: NOW }
    engine(on, files, live)
    editTool(on, files, {})
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    const ctx = async (text: string) => {
      const sent = await $.prompt.submit({ text })
      return 'context' in sent ? (sent.context ?? []).join('\n') : ''
    }
    await ctx('first')
    live.now = NOW + 1000
    await $.tool.call({ tool: 'Edit', file_path: STATE, old_string: 'x', new_string: '\n- mine' })
    expect(await ctx('second')).not.toContain('changed outside this conversation')

    live.now = NOW + 2000
    files.set(STATE, `${files.get(STATE)}\n- from another conversation`) // a write by another process
    expect(await ctx('third')).toContain('changed outside this conversation')
    expect(await ctx('fourth')).not.toContain('changed outside this conversation')
  })

  test("0.2.1's shared counter and thread carry over", async ($, on) => {
    const files = enabledProject()
    files.set(`${ROOT}/persi/.runtime/session.json`, JSON.stringify({ count: 4, session: 'new-1', past: { s1: 6 } }))
    files.set(
      `${ROOT}/persi/.runtime/thread.json`,
      JSON.stringify([{ at: '2026-12-06 10:00', you: 'old question', claude: 'old answer' }]),
    )
    const live: Live = { id: 's1' }
    engine(on, files, live)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    expect(live.status).toBe('PersiAlgo on · 6 since reset')
    expect(files.has(`${ROOT}/persi/.runtime/thread.json`)).toBe(false)
    const earlier = JSON.parse(files.get(`${ROOT}/persi/.runtime/conversations/earlier.json`) ?? '{}')
    expect(earlier.exchanges[0].you).toBe('old question')
  })

  test('conversations open at once each write only their own files', async ($, on) => {
    const files = enabledProject()
    // Another conversation, run by another Claude Code process, already recorded one exchange.
    const other = { id: 'bbbbbbbb-other', count: 1, first: 'other work', last: '2026-12-07 09:00', total: 1,
      exchanges: [{ at: '2026-12-07 09:00', you: 'other question', claude: 'other answer' }] }
    const otherConv = JSON.stringify(other)
    files.set(`${ROOT}/persi/.runtime/conversations/bbbbbbbb-other.json`, otherConv)
    files.set(`${ROOT}/persi/log/2026-12-07-bbbbbbbb.md`, 'OTHER LOG')
    const live: Live = { id: 'aaaaaaaa-mine', now: Date.UTC(2026, 11, 7, 12, 0) }
    engine(on, files, live)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    await $.prompt.submit({ text: 'my question' })
    await $.turn.complete({ answer: 'my answer', durationMs: 5, isAborted: false, turnId: 't1', reason: 'answer' })

    expect(files.get(`${ROOT}/persi/.runtime/conversations/bbbbbbbb-other.json`)).toBe(otherConv)
    expect(files.get(`${ROOT}/persi/log/2026-12-07-bbbbbbbb.md`)).toBe('OTHER LOG')
    const mine = [...files.keys()].filter(k => /\/persi\/log\/\d{4}-\d\d-\d\d-aaaaaaaa\.md$/.test(k))
    expect(mine.length).toBe(1)
    expect(files.get(mine[0] ?? '')).toContain('Conversation aaaaaaaa-mine')
    expect(files.get(mine[0] ?? '')).toContain('**You:** my question')
    const conv = JSON.parse(files.get(`${ROOT}/persi/.runtime/conversations/aaaaaaaa-mine.json`) ?? '{}')
    expect([conv.count, conv.total, conv.first]).toEqual([1, 1, 'my question'])
    // thread.md shows both, each labeled with its conversation.
    const thread = files.get(`${ROOT}/persi/thread.md`) ?? ''
    expect(thread).toContain('· bbbbbbbb\n**You:** other question')
    expect(thread).toContain('· aaaaaaaa\n**You:** my question')
  })

  test('a conversation half full gets one size hint, and the status line shows the fill', async ($, on) => {
    const files = enabledProject()
    const live: Live = { id: 's1', percent: 62 }
    engine(on, files, live)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    const first = await $.prompt.submit({ text: 'one' })
    expect('context' in first ? (first.context ?? []).join('\n') : '').toContain('62% full')
    await $.turn.complete({ answer: 'ok', durationMs: 5, isAborted: false, turnId: 't1', reason: 'answer' })
    expect(live.status).toBe('PersiAlgo on · 1 since reset · 62% full')

    const second = await $.prompt.submit({ text: 'two' })
    expect('context' in second ? (second.context ?? []).join('\n') : '').not.toContain('% full')
    live.percent = 72
    await $.turn.complete({ answer: 'ok', durationMs: 5, isAborted: false, turnId: 't2', reason: 'answer' })
    const third = await $.prompt.submit({ text: 'three' })
    expect('context' in third ? (third.context ?? []).join('\n') : '').toContain('72% full')
  })

  test('the share check refuses in a private project', async ($, on) => {
    const files = enabledProject()
    files.set(`${ROOT}/persi/PRIVATE.md`, 'private\n')
    engine(on, files)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    const res = await $.tool.call({ tool: 'mcp__persialgo__share_check', title: 'Proposal: x', body: 'General friction.' })
    expect(JSON.stringify(res)).toContain('marked private')
    expect(JSON.stringify(res)).not.toContain('issues/new')
  })

  test('the share check lists findings and gives no link', async ($, on) => {
    const files = enabledProject()
    engine(on, files)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    const res = await $.tool.call({
      tool: 'mcp__persialgo__share_check',
      title: 'Proposal: x',
      body: 'In acme-billing, Claude re-read /Users/sam/Documents/acme-billing/README.md every session.',
    })
    expect(typeof (res as { result?: unknown }).result).toBe('string')
    const text = JSON.stringify(res)
    expect(text).toContain('Not clear to share')
    expect(text).toContain('project or user name')
    expect(text).not.toContain('issues/new')
  })

  test('a clear draft gets a footer and a prefilled issue link', async ($, on) => {
    const files = enabledProject()
    engine(on, files)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    const res = await $.tool.call({
      tool: 'mcp__persialgo__share_check',
      title: 'Proposal: shorter state.md budget',
      body: '**Change:** lower the state budget.\n**Why:** Claude re-read a large state file every session.',
    })
    expect(typeof (res as { result?: unknown }).result).toBe('string')
    const text = JSON.stringify(res)
    expect(text).toContain('Clear to share')
    expect(text).toContain('https://github.com/example/persialgo/issues/new?labels=proposal&title=Proposal%3A%20shorter')
    expect(text).toContain('Sent with /persialgo:share from PersiAlgo 0.2.0')
  })
})
