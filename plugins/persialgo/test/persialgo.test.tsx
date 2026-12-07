// Run with: claude plugin test plugins/persialgo
// Each test runs the mod against an in-memory file system: nothing touches the disk.
import { describe, expect, test } from 'claude-code/testing'
import type { On } from 'claude-code'

import {
  PAST_MAX,
  findSensitive,
  githubRepo,
  loadKind,
  nextCounter,
  normalize,
  parseGates,
  privateWords,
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

// A file system in a Map. Template files are served under any path ending in templates/persi/
// (the plugin's own folder in a test is wherever the kit loads it from).
function memoryFs(on: On, files: Map<string, string>) {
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

  on('fs.read', (_, e) => {
    const text = fileAt(e.path)
    if (text === undefined) throw new NotFound(e.path)
    return { value: text }
  })
  on('fs.write', (_, e) => {
    files.set(e.path, e.text)
    return { value: undefined }
  })
  on('fs.copy', (_, e) => {
    const text = fileAt(e.from)
    if (text === undefined) throw new NotFound(e.from)
    files.set(e.to, text)
    return { value: undefined }
  })
  on('fs.exists', (_, e) => ({ value: fileAt(e.path) !== undefined || isDir(e.path) }))
  on('fs.stat', (_, e) => {
    const text = fileAt(e.path)
    if (text !== undefined) return { value: { kind: 'file', size: text.length, mtimeMs: 0, isLink: false } }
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
    return { value: [] }
  })
}

// What a test can set or read beneath the mod: the session id, the context fill, the status line.
type Live = { id?: string; percent?: number; status?: string }

// Everything beneath the mod: the engine's own answers.
function engine(on: On, files: Map<string, string>, live: Live = {}) {
  memoryFs(on, files)
  on('session.id', () => {
    if (live.id === undefined) throw new Error('no session id')
    return { value: live.id }
  })
  on('session.usage', () => {
    if (live.percent === undefined) throw new Error('no usage')
    return { value: { context: { window: 200_000, tokens: live.percent * 2_000, percent: live.percent } } as never }
  })
  on('session.root', () => ({ value: ROOT }))
  on('clock.now', () => ({ value: NOW }))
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

  test('a resumed conversation keeps its count; a restart and a new one start at 0', () => {
    const before = { count: 7, session: 'a', past: { b: 4 } }
    expect(nextCounter(before, 'b', 't', false)).toEqual({ count: 4, started: 't', session: 'b', past: { b: 4, a: 7 } })
    expect(nextCounter(before, 'b', 't', true).count).toBe(0)
    expect(nextCounter(before, 'new', 't', false).count).toBe(0)
    expect(nextCounter(before, '', 't', false)).toEqual({ count: 0, started: 't', past: { b: 4, a: 7 } })
    const many = Object.fromEntries(Array.from({ length: PAST_MAX + 5 }, (_, i) => [`s${i}`, i]))
    expect(Object.keys(nextCounter({ past: many }, 'x', 't', false).past ?? {}).length).toBe(PAST_MAX)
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
    engine(on, files)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    expect(JSON.parse(files.get(`${ROOT}/persi/.runtime/session.json`) ?? '{}').count).toBe(0)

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
    expect(JSON.parse(files.get(`${ROOT}/persi/.runtime/session.json`) ?? '{}').count).toBe(1)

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

  test('a resumed session picks up its own count; a new one starts at 0', async ($, on) => {
    const files = enabledProject()
    files.set(`${ROOT}/persi/.runtime/session.json`, JSON.stringify({ count: 3, session: 'new-1', past: { old: 9 } }))
    const live: Live = { id: 'old' }
    engine(on, files, live)
    await $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
    const counter = JSON.parse(files.get(`${ROOT}/persi/.runtime/session.json`) ?? '{}')
    expect(counter.count).toBe(9)
    expect(counter.past).toEqual({ old: 9, 'new-1': 3 })
    expect(live.status).toBe('PersiAlgo on · 9 since reset')
    const sent = await $.prompt.submit({ text: 'where were we?' })
    expect('context' in sent ? (sent.context ?? []).join('\n') : '').toContain('# PersiAlgo active')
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
