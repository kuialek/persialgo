// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 kuialek. Part of PersiAlgo, https://github.com/kuialek/persialgo (see LICENSE).
// Pure helpers for the PersiAlgo mod. Nothing here calls the engine, so tests run them directly.
// Paths use forward slashes everywhere (Windows paths are converted on the way in).

export const PERSI = 'persi'

// How many characters of each part the start of a conversation loads, unless the project's
// persi/settings.json says otherwise. Claude reads a plugin's attachment in full up to 100,000
// characters (past that, only its start), so each limit is kept between LIMIT_MIN and LIMIT_MAX.
export const BUDGET = { state: 3200, map: 2200, recent: 2600 } as const
export const LIMIT_MIN = 500
export const LIMIT_MAX = 30_000
export const MORE = 'open the file for the rest'

export type Limits = { state: number; map: number; recent: number }
export type Settings = { limits: Limits; recentAtStart: 'auto' | 'all' | 'none' }

// persi/settings.json, read leniently: anything missing, unreadable or out of range falls back.
export function readSettings(text: string): Settings {
  const raw = parseJson<{ limits?: Record<string, unknown>; recentAtStart?: unknown }>(text, {})
  const limit = (key: keyof Limits): number => {
    const v = raw.limits && typeof raw.limits === 'object' ? raw.limits[key] : undefined
    return typeof v === 'number' && Number.isFinite(v)
      ? Math.min(LIMIT_MAX, Math.max(LIMIT_MIN, Math.round(v)))
      : BUDGET[key]
  }
  const mode = raw.recentAtStart
  return {
    limits: { state: limit('state'), map: limit('map'), recent: limit('recent') },
    recentAtStart: mode === 'all' || mode === 'none' ? mode : 'auto',
  }
}

// Reset hints: after this many exchanges since the last reset, then every few.
export const RESET_HINT_AT = 12
export const HINT_EVERY = 3

// Rolling thread kept in thread.md, and how much of each side it keeps.
export const KEEP_EXCHANGES = 3
export const CLIP = { you: 700, claude: 1100 } as const

// `at` is shown (local time, to the minute); `t` (ms since the epoch) orders exchanges recorded
// within the same minute by different conversations. Exchanges from before 0.2.2 have no `t`.
export type Exchange = { at: string; t?: number; you: string; claude: string }

export function clip(text: string | undefined, max: number, more = 'full text in log/'): string {
  if (!text) return ''
  const t = String(text).trim()
  return t.length <= max ? t : `${t.slice(0, max)}\n[…clipped ${t.length - max} chars; ${more}]`
}

const pad = (n: number) => String(n).padStart(2, '0')
export const today = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const clock = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`

export function shouldHint(count: number): boolean {
  return count >= RESET_HINT_AT && (count - RESET_HINT_AT) % HINT_EVERY === 0
}

export function resetHint(count: number): string {
  return (
    `PersiAlgo: ${count} exchanges since the last reset. If this topic or task is done, ` +
    `update state.md and suggest a reset to the user.`
  )
}

// One file per conversation, persi/.runtime/conversations/<id>.json, written only by the
// Claude Code process that runs that conversation: several conversations open at once in
// one project never write the same file, so none can overwrite another's.
export type Conversation = {
  id: string
  count?: number // exchanges since the last reset (reset hints, status line)
  sizeHintAt?: number
  first?: string // a few words of its first message, to list it by
  last?: string // when its newest exchange was recorded, "YYYY-MM-DD HH:MM"
  lastT?: number // the same, in ms since the epoch
  total?: number // exchanges recorded in all
  exchanges?: Exchange[] // its newest few
}
// The id used when Claude Code gives none, and the one older versions' thread becomes.
export const NO_ID = 'default'
export const EARLIER = 'earlier'
// Conversation files kept; older ones are pruned (their log/ files stay).
export const KEEP_CONVERSATIONS = 20

export const short = (id: string) => id.slice(0, 8)

export function firstWords(text: string, max = 60): string {
  const t = text.replace(/\s+/g, ' ').trim()
  return t.length <= max ? t : `${t.slice(0, max - 1)}…`
}

export type LabeledExchange = Exchange & { from: string }

// Newest first: the conversation whose last exchange is the most recent leads.
export function byLatest(convs: readonly Conversation[]): Conversation[] {
  return [...convs].sort((a, b) => (b.last ?? '').localeCompare(a.last ?? '') || (b.lastT ?? 0) - (a.lastT ?? 0))
}

// The newest `n` exchanges across conversations, oldest first, each labeled with its conversation.
export function newestExchanges(convs: readonly Conversation[], n: number): LabeledExchange[] {
  const all = convs.flatMap(c => (c.exchanges ?? []).map(e => ({ ...e, from: c.id })))
  all.sort((a, b) => a.at.localeCompare(b.at) || (a.t ?? 0) - (b.t ?? 0))
  return all.slice(-n)
}

// The day's log name for a conversation: YYYY-MM-DD-<first 8 of its id>.
export function logBase(day: string, id: string): string {
  return id === NO_ID ? day : `${day}-${short(id)}`
}

// What a session.load does, read from its input: { messages: [] } (or nothing) clears,
// { id } resumes, { messages } branches, and both together rewind.
export type LoadKind = 'clear' | 'resume' | 'branch' | 'rewind'
export function loadKind(e: { id?: string; messages?: readonly unknown[] }): LoadKind {
  if (e.id === undefined) return e.messages?.length ? 'branch' : 'clear'
  return e.messages === undefined ? 'resume' : 'rewind'
}

// Size hints: once the conversation is this full (the share Claude Code's own status line
// shows), then again at every further step.
export const SIZE_HINT_AT = 50
export const SIZE_HINT_STEP = 10

export function shouldSizeHint(percent: number, lastAt: number | undefined): boolean {
  return percent >= SIZE_HINT_AT && (lastAt === undefined || percent >= lastAt + SIZE_HINT_STEP)
}

export const STATE_CHANGED =
  'PersiAlgo: persi/state.md was changed outside this conversation (by another conversation or an editor) ' +
  'since you loaded it. Read it again before you change it, and change it with small edits.'

export const STATE_STALE_WRITE =
  'PersiAlgo: persi/state.md was changed (by another conversation or an editor) since you last read it, ' +
  'so writing the whole file now would erase that change. Read it again, then change it with small edits (Edit).'

// A write lock on state.md, in persi/.runtime/state.lock: the conversation holding it and since when.
export type StateLock = { id?: string; at?: number }
export const LOCK_WAIT_MS = 5_000 // longest a write waits for another conversation's
export const LOCK_STALE_MS = 30_000 // a lock this old was left by a conversation that stopped
export const LOCK_POLL_MS = 50

export function sizeHint(percent: number): string {
  return (
    `PersiAlgo: this conversation is ${percent}% full. If this topic or task is done, ` +
    `update state.md and suggest a reset to the user.`
  )
}

export function parseJson<T>(text: string, fallback: T): T {
  try {
    return text ? (JSON.parse(text) as T) : fallback
  } catch {
    return fallback
  }
}

// ---------- paths ----------

export const toSlash = (p: string) => p.replace(/\\/g, '/')

export function isAbsolute(p: string): boolean {
  return /^([A-Za-z]:)?\//.test(toSlash(p))
}

export function normalize(p: string): string {
  const s = toSlash(p)
  const head = s.match(/^([A-Za-z]:)?(\/)?/)?.[0] ?? ''
  const out: string[] = []
  for (const seg of s.slice(head.length).split('/')) {
    if (!seg || seg === '.') continue
    if (seg === '..') {
      if (out.length && out[out.length - 1] !== '..') out.pop()
      else if (!head) out.push('..')
      continue
    }
    out.push(seg)
  }
  return head + out.join('/') || '.'
}

export function join(...parts: string[]): string {
  return normalize(parts.filter(Boolean).join('/'))
}

export function resolve(base: string, p: string): string {
  return isAbsolute(p) ? normalize(p) : join(base, p)
}

export function relative(from: string, to: string): string {
  const a = normalize(from).split('/').filter(Boolean)
  const b = normalize(to).split('/').filter(Boolean)
  let i = 0
  while (i < a.length && i < b.length && a[i] === b[i]) i++
  return [...Array<string>(a.length - i).fill('..'), ...b.slice(i)].join('/')
}

// ---------- what the model reads at the start of a conversation ----------

export function notEnabledText(engine: string): string {
  return (
    `PersiAlgo is installed (engine: ${engine}) but not enabled in this project. ` +
    `If the user wants persistent context here, suggest the "Turn on" button above the prompt box, or /persialgo:init.`
  )
}

// ---------- recent conversations, loaded at the start of a conversation ----------
// What a new conversation is shown of the others: "auto" (default) gives the last exchanges of
// the conversation it continues (after /clear or compaction) and a short list of the others;
// "all", the newest exchanges of every conversation that fit; "none", nothing.
export type RecentMode = 'auto' | 'all' | 'none'
export const LIST_MAX = 5

// The newest blocks that fit in `budget` characters, oldest first, and how many were left out.
// The newest always comes, clipped if it alone is too long.
export function fitNewest(blocks: readonly string[], budget: number): { text: string; left: number } {
  const kept: string[] = []
  let used = 0
  for (let i = blocks.length - 1; i >= 0; i--) {
    const b = blocks[i] ?? ''
    if (used + b.length + 1 > budget) break
    kept.unshift(b)
    used += b.length + 1
  }
  const newest = blocks[blocks.length - 1]
  if (!kept.length && newest !== undefined) {
    return { text: clip(newest, Math.max(0, budget - 60)), left: blocks.length - 1 }
  }
  return { text: kept.join('\n'), left: blocks.length - kept.length }
}

function exchangesText(convs: readonly Conversation[], budget: number): string {
  const blocks = newestExchanges(convs, Number.MAX_SAFE_INTEGER).map(exchangeMarkdown)
  const { text, left } = fitNewest(blocks, budget)
  return text + (left ? `\n[${left} older exchange${left === 1 ? '' : 's'} not loaded; full text in log/]` : '')
}

export function listLine(c: Conversation): string {
  const n = c.total ?? c.exchanges?.length ?? 0
  return `- ${c.last ?? '?'} · ${short(c.id)} · "${c.first ?? ''}" · ${n} exchange${n === 1 ? '' : 's'}`
}

export function recentText(args: {
  convs: readonly Conversation[]
  current: string // this conversation: already in front of Claude, unless it is the one continued
  continues: string | null
  mode: RecentMode
  budget: number
}): string {
  const { convs, current, continues, mode, budget } = args
  if (mode === 'none') return '(not loaded: the user chose None for this conversation. Recent conversations are in log/.)'
  if (mode === 'all') {
    const from = convs.filter(c => c.id !== current || c.id === continues)
    return from.length ? exchangesText(from, budget) : '(none yet)'
  }
  const others = byLatest(convs.filter(c => c.id !== current && c.id !== continues)).slice(0, LIST_MAX)
  const list = others.length
    ? 'Other recent conversations in this project. Each one is in log/<date>-<id8>.md: ' +
      "search one only if the user's message is about it, and read only the part that matches.\n" +
      others.map(listLine).join('\n')
    : ''
  const cont = continues ? convs.find(c => c.id === continues) : undefined
  const parts: string[] = []
  if (cont?.exchanges?.length) {
    parts.push(
      `Last exchanges of the conversation this one continues (${short(cont.id)}):\n` +
        exchangesText([cont], Math.max(300, budget - list.length - 100)),
    )
  }
  if (list) parts.push(list)
  return parts.join('\n\n') || '(none yet)'
}

export function contextText(args: {
  engine: string
  persi: string
  protocol: string
  state: string
  map: string
  recent: string
  limits?: Limits
}): string {
  const { engine, persi, protocol, state, map, recent, limits = BUDGET } = args
  const n = (x: number) => x.toLocaleString('en-US')
  const notes: string[] = []
  if (state.length > limits.state) {
    notes.push(`state.md is over its ${n(limits.state)}-character limit: condense it this turn.`)
  }
  if (map.length > limits.map) {
    notes.push(`CONTEXT-MAP.md is over its ${n(limits.map)}-character limit: merge or prune gates this turn.`)
  }

  return [
    `# PersiAlgo active · engine: ${engine} · project memory: ${persi}`,
    protocol.trim(),
    notes.length ? `\n> ${notes.join(' ')}` : '',
    '\n---\n## persi/state.md\n' + (clip(state, limits.state, MORE) || '(empty)'),
    '\n## persi/CONTEXT-MAP.md\n' + (clip(map, limits.map, MORE) || '(empty)'),
    '\n## Recent conversations\n' + (recent || '(none yet)'),
  ].join('\n')
}

// ---------- what the recorder writes ----------

export function logEntry(time: string, you: string, claude: string): string {
  return `\n### ${time}\n**You:** ${you || '(no prompt captured)'}\n\n**Claude:** ${claude || '(no text reply)'}\n`
}

export function logHeader(id: string): string {
  return id === NO_ID ? '' : `<!-- Conversation ${id}. Written automatically after every reply. -->\n`
}

export function exchangeMarkdown(e: LabeledExchange): string {
  return `### ${e.at} · ${short(e.from)}\n**You:** ${clip(e.you, CLIP.you)}\n\n**Claude:** ${clip(e.claude, CLIP.claude)}\n`
}

// thread.md: the newest exchanges across this project's conversations, rebuilt from their
// files after every reply. Losing one rebuild loses nothing: the next one has it all again.
export function threadMarkdown(recent: readonly LabeledExchange[]): string {
  return (
    '<!-- Written automatically after every reply, from every conversation in this project. Do not edit. -->\n' +
    recent.map(exchangeMarkdown).join('\n')
  )
}

export const POINTER =
  'This project uses PersiAlgo: persistent context lives in persi/ (start with persi/state.md and persi/CONTEXT-MAP.md).'

// The CLAUDE.md text after adding the pointer line, or null when it already points at persi/.
export function withPointer(current: string): string | null {
  if (current.includes('persi/state.md')) return null
  return (current ? current.replace(/\s*$/, '\n\n') : '') + POINTER + '\n'
}

// ---------- Obsidian edition: persi/map.canvas ----------

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g

export type Gate = { section: string; condition: string; label: string; href: string }

export function parseGates(mapMd: string): Gate[] {
  const gates: Gate[] = []
  let section = ''
  for (const line of mapMd.replace(/<!--[\s\S]*?-->/g, '').split(/\r?\n/)) {
    const h = line.match(/^#{2,6}\s+(.*)$/)
    if (h) {
      section = (h[1] ?? '').trim()
      continue
    }
    if (!/^\s*[-*]\s+/.test(line)) continue
    const links = [...line.matchAll(LINK)]
    const first = links[0]
    if (!first) continue
    const condition = line
      .slice(0, first.index)
      .replace(/^\s*[-*]\s+/, '')
      .replace(/(→|->|=>|:)\s*$/u, '')
      .trim()
    for (const l of links) gates.push({ section, condition: condition || section || 'link', label: l[1] ?? '', href: l[2] ?? '' })
  }
  return gates
}

export function vaultRootFor(flagText: string, persi: string, project: string): string {
  const m = flagText.match(/^\s*vault-root:\s*(persi|project)\s*$/im)
  return m?.[1]?.toLowerCase() === 'persi' ? persi : project
}

// Where each gate points: an absolute path, for the caller to look up.
export function gateTargets(gates: readonly Gate[], persi: string): (string | null)[] {
  return gates.map(g => {
    if (/^[a-z]+:\/\//i.test(g.href)) return null // web link
    let href = g.href.split('#')[0] ?? ''
    try {
      href = decodeURI(href)
    } catch {}
    return resolve(persi, href)
  })
}

type CanvasNode = Record<string, string | number>
type CanvasEdge = Record<string, string>

// `isFile` says whether a target is a file on disk (or, when missing, looks like one).
export function buildCanvas(args: {
  gates: readonly Gate[]
  targets: readonly (string | null)[]
  isFile: (abs: string) => boolean
  persi: string
  vaultRoot: string
}): string {
  const { gates, targets, isFile, persi, vaultRoot } = args
  const toVault = (abs: string) => relative(vaultRoot, abs)
  const nodes: CanvasNode[] = [
    { id: 'map', type: 'file', file: toVault(join(persi, 'CONTEXT-MAP.md')), x: 0, y: 0, width: 400, height: 260, color: '6' },
  ]
  const edges: CanvasEdge[] = []
  const seen = new Map<string, string>()
  const top = -((gates.length - 1) * 170) / 2

  gates.forEach((g, i) => {
    const abs = targets[i]
    if (!abs) return
    let id = seen.get(abs)
    if (!id) {
      id = `n${seen.size + 1}`
      seen.set(abs, id)
      const inVault = !toVault(abs).startsWith('..')
      const y = top + i * 170
      nodes.push(
        inVault && isFile(abs)
          ? { id, type: 'file', file: toVault(abs), x: 620, y, width: 380, height: 140 }
          : { id, type: 'text', text: `**${g.label}**\n${toVault(abs)}`, x: 620, y, width: 380, height: 110 },
      )
    }
    edges.push({
      id: `e${i + 1}`,
      fromNode: 'map',
      fromSide: 'right',
      toNode: id,
      toSide: 'left',
      label: g.condition.length > 70 ? `${g.condition.slice(0, 67)}...` : g.condition,
      ...(/always/i.test(g.section) ? { color: '4' } : {}),
    })
  })

  return JSON.stringify({ nodes, edges }, null, 2) + '\n'
}

// ---------- sharing a proposal upstream (a public GitHub issue) ----------
// The share check is a deterministic guardrail under the share skill: it flags anything in a
// draft that could identify the user or their project before it can become public.

export type Finding = { kind: string; text: string }

// Folder names too common to identify anyone.
const GENERIC_SEGMENTS = new Set([
  'users', 'user', 'home', 'documents', 'desktop', 'downloads', 'projects', 'project', 'code', 'src', 'dev',
  'repos', 'repo', 'git', 'github', 'workspace', 'work', 'tmp', 'temp', 'private', 'var', 'opt', 'mnt',
  'volumes', 'library', 'onedrive', 'dropbox', 'icloud', 'sites', 'apps',
])

// Words from the project's path that could name the user or the project (e.g. a username, the folder name).
export function privateWords(root: string): string[] {
  return normalize(root)
    .split('/')
    .filter(s => s.length >= 3 && !/^[A-Za-z]:$/.test(s) && !GENERIC_SEGMENTS.has(s.toLowerCase()))
}

// [kind, pattern, is a secret (shown masked, never keepable)]
const PATTERNS: readonly [string, RegExp, boolean][] = [
  ['private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/g, true],
  [
    'key or token',
    /(?:sk-[A-Za-z0-9_-]{16,}|(?:sk|pk|rk)_(?:live|test)_[A-Za-z0-9]{10,}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|xox[abprs]-[A-Za-z0-9-]{10,}|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{35}|eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,})/g,
    true,
  ],
  ['long random-looking string', /(?<![A-Za-z0-9_-])[A-Za-z0-9_-]{32,}(?![A-Za-z0-9_-])/g, true],
  ['email address', /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, false],
  ['file path', /(?:~[\\/]|\/(?:Users|home|root|var|opt|private|mnt|Volumes|srv|etc)\/|[A-Za-z]:\\)[^\s)`'"<>]*/g, false],
  ['IP address', /\b(?:\d{1,3}\.){3}\d{1,3}\b/g, false],
  ['web link', /\bhttps?:\/\/[^\s)<>\]"'`]+/gi, false],
]

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export function findSensitive(
  text: string,
  opts: { words: readonly string[]; repo?: string | null; keep?: readonly string[] },
): Finding[] {
  const found: Finding[] = []
  const seen = new Set<string>()
  const keep = new Set(opts.keep ?? [])
  const add = (kind: string, match: string, isSecret: boolean) => {
    if (!isSecret && keep.has(match)) return
    const key = `${kind}\u0000${match}`
    if (seen.has(key)) return
    seen.add(key)
    found.push({ kind, text: isSecret ? `${match.slice(0, 4)}… (${match.length} characters, hidden)` : match })
  }
  const upstream = opts.repo ? `https://github.com/${opts.repo}`.toLowerCase() : null
  const secrets = new Set<string>()
  for (const [kind, re, isSecret] of PATTERNS) {
    for (const m of text.matchAll(re)) {
      const s = m[0]
      if (kind === 'web link' && upstream && s.toLowerCase().startsWith(upstream)) continue
      if (kind === 'long random-looking string') {
        if (!(/\d/.test(s) && /[A-Za-z]/.test(s))) continue
        if ([...secrets].some(k => k.includes(s))) continue // already flagged as a key
      }
      if (isSecret) secrets.add(s)
      add(kind, s, isSecret)
    }
  }
  for (const w of opts.words) {
    if (new RegExp(`(?<![A-Za-z0-9])${escapeRegExp(w)}(?![A-Za-z0-9])`, 'i').test(text)) {
      add('project or user name', w, false)
    }
  }
  return found
}

// "owner/repo" from a manifest's `repository` (a GitHub URL, "owner/repo", or { url }).
export function githubRepo(repository: unknown): string | null {
  const raw =
    typeof repository === 'string'
      ? repository
      : repository && typeof repository === 'object' && typeof (repository as { url?: unknown }).url === 'string'
        ? (repository as { url: string }).url
        : ''
  const m = raw
    .trim()
    .match(/^(?:(?:git\+)?https?:\/\/github\.com\/|git@github\.com:|github:)?([A-Za-z0-9-]+\/[A-Za-z0-9._-]+?)(?:\.git)?\/?$/)
  return m?.[1] ?? null
}

export function shareFooter(version: string): string {
  return `\n\n---\nSent with /persialgo:share from PersiAlgo ${version || '(unknown version)'}.`
}

// GitHub's "new issue" page, filled in. Nothing is sent until the user presses Submit there.
export function issueUrl(repo: string, title: string, body: string): string {
  const q = (s: string) => encodeURIComponent(s)
  return `https://github.com/${repo}/issues/new?labels=proposal&title=${q(title)}&body=${q(body)}`
}

export const ISSUE_URL_MAX = 7500
