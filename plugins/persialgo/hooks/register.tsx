// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 kuialek. Part of PersiAlgo, https://github.com/kuialek/persialgo (see LICENSE).
// PersiAlgo as a Claude Code mod: runs inside Claude Code itself, so it needs no Node.js
// and works the same in the terminal and in the desktop app.
//
// What it does, each part zero model tokens unless noted:
//  - First message of a conversation (startup, new session, /clear, after compaction):
//    attaches PROTOCOL.md + persi/state.md + CONTEXT-MAP.md + recent conversations (the "load"):
//    by default the last exchanges of the one it continues and a list of the others. Until
//    then a band above the prompt box offers All recent or None instead. A reload of this
//    code (an install, an update, an edit of a linked copy) is not a new conversation: what
//    the mod knows of the conversation is kept on the host, so nothing loads twice.
//  - Each message: remembers the prompt; after 12 exchanges since a reset, attaches a reset hint.
//  - End of each reply: appends the exchange to this conversation's own log/ file and
//    .runtime/conversations/<id>.json (its counter and newest exchanges), rebuilds thread.md from
//    every conversation, and regenerates persi/map.canvas when persi/OBSIDIAN.md exists.
//    Several conversations open at once in one project never write the same file but thread.md.
//  - Edits and writes of persi/state.md take turns across conversations (a lock taken after the
//    person's yes), a whole-file write of an old copy is refused, and a conversation hears
//    when another one changed it.
//  - A "Turn on" band above the prompt box in projects without persi/.
//  - The setup tool the init skill calls to create persi/ from the template.
//  - The share check the share skill must pass before a proposal can become a public GitHub issue:
//    it flags paths, project/user names, emails, links, IPs and keys, refuses in a project with
//    persi/PRIVATE.md, and builds a prefilled "new issue" link. It sends nothing itself.
// Writes stay inside the project's persi/ folder, plus the one pointer line setup adds to CLAUDE.md.
// It never sends anything off the device. Every hook is best-effort and never blocks the session.
import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import {
  EARLIER,
  ISSUE_URL_MAX,
  KEEP_CONVERSATIONS,
  KEEP_EXCHANGES,
  NO_ID,
  PERSI,
  buildCanvas,
  byLatest,
  clock,
  contextText,
  findSensitive,
  firstWords,
  gateTargets,
  githubRepo,
  issueUrl,
  join,
  logBase,
  logEntry,
  logHeader,
  newestExchanges,
  normalize,
  notEnabledText,
  parseGates,
  parseJson,
  privateWords,
  readSettings,
  recentText,
  resolve,
  LOCK_POLL_MS,
  LOCK_STALE_MS,
  LOCK_WAIT_MS,
  STATE_CHANGED,
  STATE_STALE_WRITE,
  type StateLock,
  relative,
  resetHint,
  loadKind,
  shouldSizeHint,
  sizeHint,
  shareFooter,
  shouldHint,
  threadMarkdown,
  today,
  vaultRootFor,
  withPointer,
  type Conversation,
  type Exchange,
  type RecentMode,
  type Settings,
} from './lib'

type Engine = EngineInterface

const SETUP = 'setup'
const SETUP_TOOL = 'mcp__persialgo__setup'
const SHARE_CHECK = 'share_check'
const SHARE_CHECK_TOOL = 'mcp__persialgo__share_check'
const LOG_PART_MAX = 3_000_000 // bytes; a day's log rolls over to -2, -3 ... past this

// Whether persi/ exists in this project (null until first checked), and whether the
// "Turn on" band was dismissed here.
const isOn = atom({ plugin: 'persialgo', key: 'isOn' } as const, null)
const isDismissed = atom({ plugin: 'persialgo', key: 'isDismissed' } as const, false)
// The start band: how many other conversations it offers, 0 when hidden; and the choice made.
const startBand = atom({ plugin: 'persialgo', key: 'startBand' } as const, 0)
const recentPick = atom({ plugin: 'persialgo', key: 'recentPick' } as const, null)
// What the project loads when nothing is picked (persi/settings.json, recentAtStart).
const recentDefault = atom({ plugin: 'persialgo', key: 'recentDefault' } as const, 'auto')
// What the mod knows of this conversation (types/index.d.ts, Current). It lives on the host,
// not in this module's variables: a reload of the code (an install, an update, an edit of a
// linked copy) starts the module over but leaves atoms as they were, so the conversation goes
// on with no start band, no second load, and its pending message still recorded.
const current = atom({ plugin: 'persialgo', key: 'current' } as const, {
  id: null,
  loaded: false,
  continues: null,
  stateSeen: null,
  pending: '',
})

async function guard(work: () => Promise<unknown>): Promise<void> {
  try {
    await work()
  } catch {
    // Best-effort: never interfere with the session.
  }
}

async function projectRoot($: Engine): Promise<string> {
  return normalize(await $.session.root())
}

async function persiDir($: Engine): Promise<string | null> {
  const p = join(await projectRoot($), PERSI)
  try {
    return (await $.fs.stat(p)).kind === 'dir' ? p : null
  } catch {
    return null
  }
}

async function refresh($: Engine): Promise<string | null> {
  const persi = await persiDir($)
  if ((await read($, isOn)) !== !!persi) await update($, isOn, () => !!persi)
  return persi
}

async function readText($: Engine, path: string): Promise<string> {
  try {
    return await $.fs.read(path)
  } catch {
    return ''
  }
}

function status($: Engine, count: number | null, percent: number | null = null): void {
  $.ui.status(
    count === null
      ? undefined
      : `PersiAlgo on · ${count} since reset` + (percent === null ? '' : ` · ${percent}% full`),
  )
}

// How full the conversation is, as Claude Code's own status line counts it; null when unknown.
async function contextPercent($: Engine): Promise<number | null> {
  try {
    const p = (await $.session.usage()).context.percent
    return typeof p === 'number' ? Math.round(p) : null
  } catch {
    return null
  }
}

async function sessionId($: Engine): Promise<string> {
  try {
    return await $.session.id()
  } catch {
    return ''
  }
}

// This conversation's key: its session id, or NO_ID when Claude Code gives none.
async function convKey($: Engine): Promise<string> {
  return (await sessionId($)) || NO_ID
}

const convDir = (persi: string) => join(persi, '.runtime', 'conversations')
const convFile = (persi: string, id: string) => join(convDir(persi), `${id}.json`)

async function readConv($: Engine, persi: string, id: string): Promise<Conversation> {
  return { ...parseJson<Partial<Conversation>>(await readText($, convFile(persi, id)), {}), id }
}

async function writeConv($: Engine, persi: string, conv: Conversation): Promise<void> {
  await $.fs.write(convFile(persi, conv.id), JSON.stringify(conv))
}

// Every conversation with something recorded, newest first.
async function readConversations($: Engine, persi: string): Promise<Conversation[]> {
  let entries: { name: string; kind: string }[] = []
  try {
    entries = await $.fs.list(convDir(persi))
  } catch {
    return []
  }
  const convs: Conversation[] = []
  for (const e of entries) {
    if (e.kind !== 'file' || !e.name.endsWith('.json')) continue
    const c = await readConv($, persi, e.name.slice(0, -'.json'.length))
    if (c.exchanges?.length) convs.push(c)
  }
  return byLatest(convs)
}

// Up to 0.2.1 one counter (.runtime/session.json) and one thread (.runtime/thread.json) served
// every conversation. The thread becomes a conversation of its own, "earlier"; a count kept
// for this conversation in session.json carries over.
async function migrate($: Engine, persi: string, id: string): Promise<number | undefined> {
  const oldThread = join(persi, '.runtime', 'thread.json')
  const exchanges = parseJson<Exchange[]>(await readText($, oldThread), [])
  if (exchanges.length && !(await $.fs.exists(convFile(persi, EARLIER)))) {
    await writeConv($, persi, {
      id: EARLIER,
      first: '(recorded before PersiAlgo 0.2.2)',
      last: exchanges[exchanges.length - 1]?.at,
      total: exchanges.length,
      exchanges,
    })
  }
  if (await $.fs.exists(oldThread)) await $.fs.remove(oldThread)
  const old = parseJson<{ count?: number; session?: string; past?: Record<string, number> }>(
    await readText($, join(persi, '.runtime', 'session.json')),
    {},
  )
  return old.session === id ? old.count : old.past?.[id]
}

// Keeps the newest KEEP_CONVERSATIONS conversation files (and always this one's).
async function prune($: Engine, persi: string, keep: string): Promise<void> {
  const files = (await $.fs.list(convDir(persi))).filter(e => e.kind === 'file' && e.name.endsWith('.json'))
  if (files.length <= KEEP_CONVERSATIONS) return
  files.sort((a, b) => b.mtimeMs - a.mtimeMs)
  for (const f of files.slice(KEEP_CONVERSATIONS)) {
    if (f.name === `${keep}.json`) continue
    await guard(() => $.fs.remove(join(convDir(persi), f.name)))
  }
}

// Count for the conversation now bound: `restart` starts at 0; otherwise one seen before
// (a resume) keeps its count.
async function startCounter($: Engine, persi: string, restart: boolean): Promise<void> {
  const id = await convKey($)
  const carried = await migrate($, persi, id).catch(() => undefined)
  const exists = await $.fs.exists(convFile(persi, id))
  const conv = await readConv($, persi, id)
  if (restart) {
    if (exists) await writeConv($, persi, { ...conv, count: 0, sizeHintAt: undefined })
  } else if (!exists && carried) {
    await writeConv($, persi, { ...conv, count: carried })
  }
  status($, restart ? 0 : (conv.count ?? carried ?? 0))
  await guard(() => prune($, persi, id))
}

// `continues`: the conversation whose last exchanges the load shows first, or null.
async function loadText($: Engine, persi: string, continues: string | null): Promise<string> {
  const engine = normalize($.plugin.root)
  const settings = await readProjectSettings($, persi)
  const mode: RecentMode = (await read($, recentPick)) ?? settings.recentAtStart
  return contextText({
    engine,
    persi,
    protocol: await readText($, join(engine, 'PROTOCOL.md')),
    state: await readText($, join(persi, 'state.md')),
    map: await readText($, join(persi, 'CONTEXT-MAP.md')),
    recent: recentText({
      convs: await readConversations($, persi),
      current: await convKey($),
      continues,
      mode,
      budget: settings.limits.recent,
    }),
    limits: settings.limits,
  })
}

async function readProjectSettings($: Engine, persi: string): Promise<Settings> {
  return readSettings(await readText($, join(persi, 'settings.json')))
}

// This conversation's log for the day, with room left: YYYY-MM-DD-<id8>.md, then -2, -3 ...
async function logFile($: Engine, persi: string, day: string, id: string): Promise<string> {
  const base = logBase(day, id)
  for (let part = 1; ; part++) {
    const file = join(persi, 'log', part === 1 ? `${base}.md` : `${base}-${part}.md`)
    try {
      if ((await $.fs.stat(file)).size < LOG_PART_MAX) return file
    } catch {
      return file // missing: start it
    }
  }
}

// Each write here is to this conversation's own files, except thread.md, which is rebuilt
// from all of them: a rebuild lost to another conversation's is redone by the next.
// The full log comes first: a reload of this code landing mid-way (the desktop app applies one
// as a reply ends) cuts the rest, and the log is the one record nothing rebuilds.
async function record($: Engine, persi: string, you: string, claude: string): Promise<number | null> {
  you = you.trim()
  claude = claude.trim()
  if (!you && !claude) return null
  const now = new Date(await $.clock.now())
  const id = await convKey($)
  const at = `${today(now)} ${clock(now)}`

  // 1. Full log, one file per conversation and day (searchable history, git-ignored).
  const file = await logFile($, persi, today(now), id)
  const before = (await $.fs.exists(file)) ? await $.fs.read(file) : logHeader(id)
  await $.fs.write(file, before + logEntry(clock(now), you, claude))

  // 2. This conversation: its counter for reset hints, and its newest exchanges.
  const conv = await readConv($, persi, id)
  const count = (conv.count ?? 0) + 1
  await writeConv($, persi, {
    ...conv,
    count,
    first: conv.first || firstWords(you),
    last: at,
    lastT: now.getTime(),
    total: (conv.total ?? 0) + 1,
    exchanges: [...(conv.exchanges ?? []), { at, t: now.getTime(), you, claude }].slice(-KEEP_EXCHANGES),
  })

  // 3. thread.md, the newest exchanges across conversations.
  await $.fs.write(
    join(persi, 'thread.md'),
    threadMarkdown(newestExchanges(await readConversations($, persi), KEEP_EXCHANGES)),
  )

  return count
}

async function isFileAt($: Engine, abs: string): Promise<boolean> {
  try {
    return (await $.fs.stat(abs)).kind === 'file'
  } catch {
    return /\.[a-z0-9]+$/i.test(abs) // missing: judge by the name
  }
}

// Obsidian edition: regenerate persi/map.canvas from CONTEXT-MAP.md.
async function writeCanvas($: Engine, persi: string): Promise<void> {
  const flag = await readText($, join(persi, 'OBSIDIAN.md'))
  const gates = parseGates(await readText($, join(persi, 'CONTEXT-MAP.md')))
  const targets = gateTargets(gates, persi)
  const kinds = new Map<string, boolean>()
  for (const t of targets) if (t && !kinds.has(t)) kinds.set(t, await isFileAt($, t))
  const canvas = buildCanvas({
    gates,
    targets,
    isFile: abs => kinds.get(abs) ?? false,
    persi,
    vaultRoot: vaultRootFor(flag, persi, await projectRoot($)),
  })
  await $.fs.write(join(persi, 'map.canvas'), canvas)
}

// Copies a template folder without overwriting anything.
async function copyTree(
  $: Engine,
  from: string,
  to: string,
  root: string,
  done: { created: string[]; kept: string[] },
): Promise<void> {
  for (const entry of await $.fs.list(from)) {
    const src = join(from, entry.name)
    const dest = join(to, entry.name)
    if (entry.kind === 'dir') {
      await copyTree($, src, dest, root, done)
    } else if (entry.kind === 'file') {
      if (await $.fs.exists(dest)) {
        done.kept.push(relative(root, dest))
      } else {
        await $.fs.copy(src, dest)
        done.created.push(relative(root, dest))
      }
    }
  }
}

// The deterministic half of /persialgo:share's guardrails. Sends nothing.
async function shareCheck($: Engine, title: string, body: string, keep: readonly string[]) {
  const root = await projectRoot($)
  if (await $.fs.exists(join(root, PERSI, 'PRIVATE.md'))) {
    return { deny: 'This project is marked private (persi/PRIVATE.md): PersiAlgo shares nothing from it.' }
  }
  const manifest = parseJson<{ repository?: unknown; version?: unknown }>(
    await readText($, join(normalize($.plugin.root), '.claude-plugin', 'plugin.json')),
    {},
  )
  const repo = githubRepo(manifest.repository)
  const findings = findSensitive(`${title}\n${body}`, { words: privateWords(root), repo, keep })
  if (findings.length) {
    const list = findings.map(f => `- ${f.kind}: ${f.text}`).join('\n')
    return {
      result:
        `Not clear to share. Rewrite the draft without these, then check again:\n${list}\n` +
        'Keep an item (pass it in keep) only if the user said that exact item may be public. Keys can never be kept.',
    }
  }
  const finalBody = body + shareFooter(typeof manifest.version === 'string' ? manifest.version : '')
  const link = repo ? issueUrl(repo, title, finalBody) : null
  const tooLong = link !== null && link.length > ISSUE_URL_MAX
  if (!repo) {
    return {
      result:
        'Clear to share, but this copy of PersiAlgo names no GitHub repository (repository in plugin.json), so there is nowhere to send it.',
    }
  }
  const draft = `Title: ${title}\n\nBody:\n${finalBody}`
  const how = tooLong
    ? 'Too long for a link: shorten the body and check again, or send exactly this text with gh issue create after the yes.'
    : `Link (opens GitHub's new-issue page, filled in; nothing is sent until the user presses Submit there):\n${link}`
  return {
    result:
      `Clear to share. Show the user exactly this title and body, and send only after their yes.\n` +
      `Repository: ${repo}\n\n${draft}\n\n${how}`,
  }
}

// A conversation that hasn't read persi/ yet (a new or resumed session, /clear, setup): load
// it with the next message. `restart` starts the counter at 0; otherwise a conversation seen
// before (a resume) keeps its count. `continuing`: the conversation /clear replaced, whose last
// exchanges the load shows first.
async function fresh($: Engine, restart: boolean, continuing: string | null = null): Promise<void> {
  const id = await convKey($)
  await update($, current, () => ({ id, loaded: false, continues: continuing, stateSeen: null, pending: '' }))
  const persi = await refresh($)
  if (persi) {
    await startCounter($, persi, restart)
    await showStartBand($, persi)
  } else status($, null)
}

// ---------- state.md: shared by every conversation ----------
// Conversations open at once take turns writing it: an Edit or Write of persi/state.md takes a
// lock once it has been allowed, never while it waits for the person's yes, and holds it only
// while it runs, so another conversation's write waits a few ms (LOCK_WAIT_MS at most).
// Each conversation notes the file as it last saw it (current.stateSeen), and hears when
// another changed it.
// The file as each loop (the main one '', a subagent by its id) last read it whole: by Read,
// by its own Write, or by an Edit of a copy that was still current. Unknown until then.
const stateRead = new Map<string, string | null>()

const lockFile = (persi: string) => join(persi, '.runtime', 'state.lock')

async function stateMark($: Engine, persi: string): Promise<string | null> {
  try {
    const st = await $.fs.stat(join(persi, 'state.md'))
    return `${st.mtimeMs}:${st.size}`
  } catch {
    return null
  }
}

// Takes the lock and answers its version, or null when another conversation still held it
// after LOCK_WAIT_MS: the write then goes ahead without it rather than wait longer.
async function takeStateLock($: Engine, persi: string): Promise<number | null> {
  const id = await convKey($)
  const start = await $.clock.now()
  for (;;) {
    const now = await $.clock.now()
    const got = await $.fs.write(lockFile(persi), JSON.stringify({ id, at: now }), { ifVersion: 0 })
    if (got.isSet) return got.version
    const held = parseJson<StateLock>(await readText($, lockFile(persi)), {})
    let since = held.at
    if (typeof since !== 'number') {
      // Being written this moment, or left empty: judge by the file's own time.
      since = await $.fs.stat(lockFile(persi)).then(st => st.mtimeMs, () => now)
    }
    if (now - since > LOCK_STALE_MS) {
      await $.fs.remove(lockFile(persi), { ifVersion: got.version }).catch(() => undefined)
      continue
    }
    if (now - start >= LOCK_WAIT_MS) return null
    await $.clock.sleep(LOCK_POLL_MS)
  }
}

async function isStateFile($: Engine, persi: string, path: unknown): Promise<boolean> {
  return typeof path === 'string' && resolve(await projectRoot($), path) === join(persi, 'state.md')
}

// A tool call that was refused or reported an error.
function failed(r: object): boolean {
  return Boolean((r as { deny?: unknown }).deny) || (r as { isError?: unknown }).isError === true
}

// Until the first message loads persi/, a band offers what to load of the other conversations.
async function showStartBand($: Engine, persi: string): Promise<void> {
  const id = await convKey($)
  const others = (await readConversations($, persi)).filter(c => c.id !== id).length
  const { recentAtStart } = await readProjectSettings($, persi)
  await update($, recentPick, () => null)
  await update($, recentDefault, () => recentAtStart)
  await update($, startBand, () => others)
}

export const register: Register = on => {
  // Fires at the start of each process, and again at each reload of this code. A reload in a
  // conversation the host already holds as `current` goes on as it was: no start band, no
  // second load, the pending message kept. Only the status line is drawn again.
  on('session.start', async ($, e, next) => {
    await guard(() =>
      $.tool.register({
        name: SETUP,
        title: 'PersiAlgo setup',
        description:
          'Turns PersiAlgo on in the current project: creates the persi/ folder from the template ' +
          '(never overwrites an existing file) and adds one pointer line to CLAUDE.md. ' +
          'Set obsidian to true for the Obsidian edition. Use only when the user asked to turn PersiAlgo on ' +
          '(/persialgo:init or the Turn on button).',
        inputSchema: {
          type: 'object',
          properties: {
            obsidian: { type: 'boolean', description: 'Also add persi/OBSIDIAN.md (Obsidian edition). Default false.' },
          },
        },
        searchHint: 'persialgo init setup turn on persistent context persi folder',
      }),
    )
    await guard(() =>
      $.tool.register({
        name: SHARE_CHECK,
        title: 'PersiAlgo share check',
        description:
          'Required before any PersiAlgo proposal is shared publicly. Checks a draft GitHub issue for anything ' +
          'that could identify the user or their project (paths, project or user names, emails, links, IPs, keys) ' +
          'and refuses outright in a project marked private (persi/PRIVATE.md). When the draft is clear it returns ' +
          'the final body and a prefilled GitHub "new issue" link. It sends nothing itself. Use only from /persialgo:share.',
        inputSchema: {
          type: 'object',
          properties: {
            title: { type: 'string', description: 'The issue title.' },
            body: { type: 'string', description: 'The issue body, without a footer (the check adds one).' },
            keep: {
              type: 'array',
              items: { type: 'string' },
              description:
                'Flagged items the user explicitly said may be public, each exactly as the check listed it. Never a key.',
            },
          },
          required: ['title', 'body'],
        },
        isReadOnly: true,
        searchHint: 'persialgo share proposal upstream github issue privacy check',
      }),
    )
    const result = await next(e)
    await guard(async () => {
      const id = await convKey($)
      if ((await read($, current)).id === id) {
        const persi = await refresh($)
        if (persi) status($, (await readConv($, persi, id)).count ?? 0, await contextPercent($))
      } else await fresh($, false)
      const here = await projectRoot($)
      if ((await $.store.get(`dismissed:${here}`)) === true) await update($, isDismissed, () => true)
    })
    return result
  })

  // /clear, /resume, /branch and /rewind swap the conversation. A clear or a resume binds one
  // that hasn't read persi/ in this session: load it with the next message. A clear restarts
  // the counter; a resume picks up that conversation's count. A branch or a rewind keeps the
  // rows that already carry the notebook, so nothing changes.
  on('session.load', async ($, e, next) => {
    const before = await convKey($).catch(() => NO_ID)
    const result = await next(e)
    if (result.skip !== undefined) return result
    const kind = loadKind(e)
    if (kind === 'clear' || kind === 'resume') {
      await guard(() => fresh($, kind === 'clear', kind === 'clear' ? before : null))
    }
    return result
  })

  on('session.compact', async ($, e, next) => {
    const result = await next(e)
    await guard(async () => {
      const id = await convKey($)
      await update($, current, v => ({ ...v, id, loaded: false, continues: id }))
    })
    return result
  })

  on('prompt.submit', async ($, e, next) => {
    if (e.isMeta) return next(e)
    const extra: string[] = []
    await guard(async () => {
      const persi = await refresh($)
      // The id follows the conversation (a branch takes a new one), so a reload finds it.
      const id = await convKey($)
      const was = await read($, current)
      if (!persi) {
        // Installed but not on here: one line, once per conversation.
        if (!was.loaded) extra.push(notEnabledText(normalize($.plugin.root)))
        await update($, current, v => ({ ...v, id, loaded: true }))
        return
      }
      let seen: string | null
      if (!was.loaded) {
        extra.push(await loadText($, persi, was.continues))
        seen = await stateMark($, persi)
        await update($, startBand, () => 0)
      } else {
        seen = await stateMark($, persi)
        if (was.stateSeen !== null && seen !== was.stateSeen) extra.push(STATE_CHANGED)
      }
      // A prompt typed while a reply is running joins that exchange.
      await update($, current, v => ({
        ...v,
        id,
        loaded: true,
        stateSeen: seen,
        pending: e.turnId && v.pending ? `${v.pending}\n\n${e.text}` : e.text,
      }))
      const conv = await readConv($, persi, id)
      const count = conv.count ?? 0
      const percent = await contextPercent($)
      if (percent !== null && shouldSizeHint(percent, conv.sizeHintAt)) {
        extra.push(sizeHint(percent))
        await writeConv($, persi, { ...conv, sizeHintAt: percent })
      } else if (shouldHint(count)) extra.push(resetHint(count))
    })
    return next(extra.length ? { ...e, context: [...(e.context ?? []), ...extra] } : e)
  })

  on('turn.complete', async ($, e, next) => {
    const result = await next(e)
    if (e.agentId !== undefined || e.reason !== 'answer') return result
    let you = ''
    await guard(() =>
      update($, current, v => {
        you = v.pending
        return v.pending ? { ...v, pending: '' } : v
      }),
    )
    // A turn nobody typed (a background notice, another session's report) is not an exchange.
    if (!you.trim()) return result
    await guard(async () => {
      const persi = await persiDir($)
      if (!persi) return
      const count = await record($, persi, you, e.answer)
      if (count !== null) status($, count, await contextPercent($))
      if (await $.fs.exists(join(persi, 'OBSIDIAN.md'))) await writeCanvas($, persi)
    })
    return result
  })

  // A Read of state.md: the file is noted as it was just before, so a change during the read
  // counts as unseen (the safe side).
  on('tool.run', { tool: 'Read' }, async ($, e, next) => {
    let mark: string | null | undefined
    await guard(async () => {
      const persi = await persiDir($)
      if (persi && (await isStateFile($, persi, (e as { file_path?: unknown }).file_path))) {
        mark = await stateMark($, persi)
      }
    })
    const result = await next(e)
    if (mark !== undefined && !failed(result)) stateRead.set(e.agentId ?? '', mark)
    return result
  })

  // Edits and writes of persi/state.md take turns across conversations. The lock is taken at
  // tool.run, once the call is allowed: a write waiting for the person's yes holds nothing, and
  // the others go on. Claude Code checks whether the file changed since Claude read it before
  // that yes, which may come minutes later; so, holding the lock, PersiAlgo checks again and
  // refuses a whole-file Write of an older copy. An Edit goes on: Claude Code applies it to the
  // file as it is now, and refuses it itself when the text it replaces is gone. Shell commands
  // aren't matched (that would turn off Bash's live output); PROTOCOL.md says to use Edit.
  on('tool.run', { tool: /^(Edit|Write)$/ }, async ($, e, next) => {
    let persi: string | null = null
    let held: number | null = null
    try {
      persi = await persiDir($)
      if (persi && (await isStateFile($, persi, (e as { file_path?: unknown }).file_path))) {
        held = await takeStateLock($, persi)
      } else persi = null
    } catch {
      // Best-effort: never keep a write from running.
    }
    try {
      if (!persi) return await next(e)
      const loop = e.agentId ?? ''
      const readAt = stateRead.get(loop)
      const before = await stateMark($, persi)
      const upToDate = readAt !== undefined && before === readAt
      if (e.tool === 'Write' && readAt !== undefined && !upToDate) return { deny: STATE_STALE_WRITE }
      const result = await next(e)
      // Claude now knows the whole file only if it wrote all of it, or edited a current copy.
      if (!failed(result) && (e.tool === 'Write' || upToDate)) stateRead.set(loop, await stateMark($, persi))
      return result
    } finally {
      if (persi) {
        const p = persi
        if (held !== null) await $.fs.remove(lockFile(p), { ifVersion: held }).catch(() => undefined)
        await guard(async () => {
          const seen = await stateMark($, p)
          await update($, current, v => ({ ...v, stateSeen: seen }))
        })
      }
    }
  })

  on('tool.run', { tool: SETUP_TOOL }, async ($, e) => {
    const root = await projectRoot($)
    const persi = join(root, PERSI)
    const engine = normalize($.plugin.root)
    const done = { created: [] as string[], kept: [] as string[] }
    try {
      await copyTree($, join(engine, 'templates', 'persi'), persi, root, done)
      if ((e as { obsidian?: unknown }).obsidian === true) {
        await copyTree($, join(engine, 'templates', 'obsidian'), persi, root, done)
      }
      // One pointer line, so any Claude session (even without the plugin) knows where memory lives.
      const claudeMd = join(root, 'CLAUDE.md')
      const pointed = withPointer(await readText($, claudeMd))
      if (pointed !== null) {
        await $.fs.write(claudeMd, pointed)
        done.created.push('CLAUDE.md (pointer line added)')
      }
    } catch (err) {
      return { deny: `PersiAlgo setup failed: ${err instanceof Error ? err.message : String(err)}` }
    }
    await guard(() => fresh($, true)) // the next message loads the new persi/ files
    const summary =
      `PersiAlgo is on in ${root}. Created: ${done.created.join(', ') || 'nothing'}.` +
      (done.kept.length ? ` Kept existing: ${done.kept.join(', ')}.` : '')
    return { result: summary }
  })

  on('tool.run', { tool: SHARE_CHECK_TOOL }, async ($, e) => {
    const input = e as { title?: unknown; body?: unknown; keep?: unknown }
    const title = typeof input.title === 'string' ? input.title.trim() : ''
    const body = typeof input.body === 'string' ? input.body.trim() : ''
    const keep = Array.isArray(input.keep) ? input.keep.filter((k): k is string => typeof k === 'string') : []
    if (!title || !body) return { deny: 'Give both a title and a body.' }
    return shareCheck($, title, body, keep)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if ((await read($, isOn)) === true) {
      // Before the first message: what to load of the other conversations. Ignored, the default stands.
      const n = await read($, startBand)
      if (!n || e.props.hasSurvey) return next(e)
      const chosen: RecentMode = (await read($, recentPick)) ?? (await read($, recentDefault))
      const { Box, Button, Text } = $.ui.resolve(e)
      const label = (m: RecentMode, text: string) => (chosen === m ? `✓ ${text}` : text)
      const choose = (m: RecentMode) => () => guard(() => update($, recentPick, () => m))
      return (
        <Box>
          <Text>{`PersiAlgo · ${n} recent conversation${n === 1 ? '' : 's'} here. Load at start: `}</Text>
          <Button key="recent-auto" label={label('auto', 'Standard')} onPress={choose('auto')} />
          <Text> </Text>
          <Button key="recent-all" label={label('all', 'All recent')} onPress={choose('all')} />
          <Text> </Text>
          <Button key="recent-none" label={label('none', 'None')} onPress={choose('none')} />
        </Box>
      )
    }
    if ((await read($, isOn)) !== false || e.props.hasSurvey || (await read($, isDismissed))) return next(e)
    const { Box, Button, Text } = $.ui.resolve(e)
    return (
      <Box>
        <Text>PersiAlgo isn't on in this project. </Text>
        <Button
          key="turn-on"
          label="Turn on"
          onPress={() =>
            guard(async () => {
              // Hide the band at once so it can't be pressed twice, and bring it back if
              // setup can't start. A plugin's prompt may not begin with "/", so the command
              // runs through $.command.run, as if the person had typed it.
              await update($, isDismissed, () => true)
              try {
                await $.command.run({ command: 'persialgo:init' })
              } catch {
                await update($, isDismissed, () => false)
                $.ui.toast("PersiAlgo couldn't start setup. Type /persialgo:init to turn it on.")
              }
            })
          }
        />
        <Text> </Text>
        <Button
          key="not-here"
          label="Not in this project"
          onPress={async () => {
            await update($, isDismissed, () => true)
            await $.store.set(`dismissed:${await projectRoot($)}`, true)
          }}
        />
      </Box>
    )
  })
}
