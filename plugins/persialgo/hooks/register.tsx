// PersiAlgo as a Claude Code mod: runs inside Claude Code itself, so it needs no Node.js
// and works the same in the terminal and in the desktop app.
//
// What it does, each part zero model tokens unless noted:
//  - First message of a conversation (startup, new session, /clear, after compaction):
//    attaches PROTOCOL.md + persi/state.md + CONTEXT-MAP.md + thread.md (the "load").
//  - Each message: remembers the prompt; after 12 exchanges since a reset, attaches a reset hint.
//  - End of each reply: appends the exchange to persi/log/, rewrites thread.md, bumps the counter,
//    and regenerates persi/map.canvas when persi/OBSIDIAN.md exists.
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
  ISSUE_URL_MAX,
  KEEP_EXCHANGES,
  PERSI,
  buildCanvas,
  clock,
  contextText,
  findSensitive,
  gateTargets,
  githubRepo,
  issueUrl,
  join,
  logEntry,
  normalize,
  notEnabledText,
  parseGates,
  parseJson,
  privateWords,
  relative,
  resetHint,
  loadKind,
  nextCounter,
  shouldSizeHint,
  sizeHint,
  shareFooter,
  shouldHint,
  threadMarkdown,
  today,
  vaultRootFor,
  withPointer,
  type Exchange,
} from './lib'
import type { Counter } from './lib'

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

const counterFile = (persi: string) => join(persi, '.runtime', 'session.json')

async function readCounter($: Engine, persi: string): Promise<Counter> {
  return parseJson<Counter>(await readText($, counterFile(persi)), {})
}

// Count for the conversation now bound: `restart` starts at 0; otherwise one seen before
// (a resume) keeps its count.
async function startCounter($: Engine, persi: string, restart: boolean): Promise<void> {
  const started = new Date(await $.clock.now()).toISOString()
  const next = nextCounter(await readCounter($, persi), await sessionId($), started, restart)
  await $.fs.write(counterFile(persi), JSON.stringify(next))
  status($, next.count ?? 0)
}

async function loadText($: Engine, persi: string): Promise<string> {
  const engine = normalize($.plugin.root)
  return contextText({
    engine,
    persi,
    protocol: await readText($, join(engine, 'PROTOCOL.md')),
    state: await readText($, join(persi, 'state.md')),
    map: await readText($, join(persi, 'CONTEXT-MAP.md')),
    thread: await readText($, join(persi, 'thread.md')),
  })
}

// The day's log file with room left: YYYY-MM-DD.md, then -2, -3 ...
async function logFile($: Engine, persi: string, day: string): Promise<string> {
  for (let part = 1; ; part++) {
    const file = join(persi, 'log', part === 1 ? `${day}.md` : `${day}-${part}.md`)
    try {
      if ((await $.fs.stat(file)).size < LOG_PART_MAX) return file
    } catch {
      return file // missing: start it
    }
  }
}

async function record($: Engine, persi: string, you: string, claude: string): Promise<number | null> {
  you = you.trim()
  claude = claude.trim()
  if (!you && !claude) return null
  const now = new Date(await $.clock.now())

  // 1. Rolling thread of the last few exchanges, loaded at the next conversation start.
  const threadFile = join(persi, '.runtime', 'thread.json')
  const thread = parseJson<Exchange[]>(await readText($, threadFile), [])
  thread.push({ at: `${today(now)} ${clock(now)}`, you, claude })
  const recent = thread.slice(-KEEP_EXCHANGES)
  await $.fs.write(threadFile, JSON.stringify(recent))
  await $.fs.write(join(persi, 'thread.md'), threadMarkdown(recent))

  // 2. Exchange counter for reset hints.
  const sessionFile = join(persi, '.runtime', 'session.json')
  const session = parseJson<{ count?: number }>(await readText($, sessionFile), {})
  const count = (session.count ?? 0) + 1
  await $.fs.write(sessionFile, JSON.stringify({ ...session, count }))

  // 3. Full log, one file per day (searchable history, git-ignored).
  const file = await logFile($, persi, today(now))
  const before = (await $.fs.exists(file)) ? await $.fs.read(file) : ''
  await $.fs.write(file, before + logEntry(clock(now), you, claude))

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

// Load persi/ into the next user message: true at session start (a new or resumed
// session, or a reload of this mod), after /clear and after compaction.
let needsLoad = true
// The user's message, kept until the reply ends so the exchange can be recorded.
let pending = ''

// A conversation that hasn't read persi/ yet: load it with the next message. `restart`
// starts the counter at 0; otherwise a conversation seen before (a resume) keeps its count.
async function fresh($: Engine, restart: boolean): Promise<void> {
  needsLoad = true
  pending = ''
  const persi = await refresh($)
  if (persi) await startCounter($, persi, restart)
  else status($, null)
}

export const register: Register = on => {
  needsLoad = true
  pending = ''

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
      await fresh($, false)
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
    const result = await next(e)
    if (result.skip !== undefined) return result
    const kind = loadKind(e)
    if (kind === 'clear' || kind === 'resume') await guard(() => fresh($, kind === 'clear'))
    return result
  })

  on('session.compact', async ($, e, next) => {
    const result = await next(e)
    needsLoad = true
    return result
  })

  on('prompt.submit', async ($, e, next) => {
    if (e.isMeta) return next(e)
    const extra: string[] = []
    await guard(async () => {
      const persi = await refresh($)
      if (!persi) {
        // Installed but not on here: one line, once per conversation.
        if (needsLoad) extra.push(notEnabledText(normalize($.plugin.root)))
        needsLoad = false
        return
      }
      if (needsLoad) {
        extra.push(await loadText($, persi))
        needsLoad = false
      }
      // A prompt typed while a reply is running joins that exchange.
      pending = e.turnId && pending ? `${pending}\n\n${e.text}` : e.text
      const counter = await readCounter($, persi)
      const count = counter.count ?? 0
      const percent = await contextPercent($)
      if (percent !== null && shouldSizeHint(percent, counter.sizeHintAt)) {
        extra.push(sizeHint(percent))
        await $.fs.write(counterFile(persi), JSON.stringify({ ...counter, sizeHintAt: percent }))
      } else if (shouldHint(count)) extra.push(resetHint(count))
    })
    return next(extra.length ? { ...e, context: [...(e.context ?? []), ...extra] } : e)
  })

  on('turn.complete', async ($, e, next) => {
    const result = await next(e)
    if (e.agentId !== undefined || e.reason !== 'answer') return result
    const you = pending
    pending = ''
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
    await guard(async () => {
      await fresh($, true) // the next message loads the new persi/ files
      pending = ''
    })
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
