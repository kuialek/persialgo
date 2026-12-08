# PersiAlgo architecture (v0.2)

PersiAlgo (Persistence Algorithm) makes every Claude Code reply start from a small, curated memory instead of the whole conversation. The conversation becomes disposable; the files are the memory. The Scout and Improver read this file to know what PersiAlgo is right now and to hold every change to its north star, so keep it current.

## North star
**Lose nothing that matters, load nothing that doesn't.**

PersiAlgo exists for efficient persistence: the work stays continuous across conversations, resets and compaction, and every conversation, several at once included, starts where the work stands and on the same page, for as few tokens as possible. Every feature of PersiAlgo serves this.

What it removes:
- **Re-explaining.** The user doesn't retell the project, and a new conversation doesn't spend its first replies working out where things stand: it starts from `state.md`, the context map and the newest exchanges.
- **Long-conversation bloat.** Every reply rereads the whole conversation, so a long one costs more per reply and loses focus. Claude says when to reset; the files carry the work over.
- **Compaction losses.** Claude Code's compaction is a summary it writes by itself when the conversation is full, and details can go missing. A PersiAlgo reset keeps what was written down on purpose, in files the user can read and fix; when compaction happens anyway, the files are loaded again with the next message.
- **Loading too much.** A few small files at the start, within set limits; anything else only when a gate matches; logs by search, never whole.
- **Drift between conversations.** Conversations open at once share one `state.md`, take turns writing it, hear when another changed it, and see each other's newest exchanges.

**Weigh both sides.** Tokens saved now are a loss if they cost context that has to be re-explained or redone later; tokens spent are worth it when they save more than they cost. Aim for the best overall result: what matters kept, as little as possible given up.

**The test for new behaviour** (the Improver and the Scout ask it, and so does every pull request that changes what PersiAlgo does): does it keep more of what matters, load less of what doesn't, or keep conversations more in step, and does it give up less than it gains? Count both sides: tokens at each conversation start and each turn, and the re-explaining, rereading or redone work it causes or saves.

**A compass, not a fence.**
- **Fixes, speed, compatibility, code quality, tests and docs** make PersiAlgo better in their own right. They don't have to serve the north star, only not work against it.
- **Growing the architecture** (a redesign, a new way to store or load things, a bigger bet) is welcome. It's judged by where it takes PersiAlgo, counting what it makes possible later and not only what it costs now: a redesign that costs more for a while can still be right.
- **The north star itself is open to challenge.** A proposal may argue that the aim is wrong or too narrow. Changing it takes an explicit yes, like any change, and the new wording replaces this section.

## Two halves
- **Engine** (this plugin, same for every project): a Claude Code mod (`hooks/register.tsx`, helpers in `hooks/lib.ts`), protocol, skills, safety rules. The mod runs inside Claude Code itself, so it needs no Node.js and works the same in the terminal and the desktop app.
- **Project memory** (`persi/` in each project): the files the engine loads and maintains.

## The loop
1. **Conversation start** (new or resumed session, `/clear`, `/resume`, compaction): the first user message carries PROTOCOL.md, `state.md`, `CONTEXT-MAP.md` and recent conversations as context the user doesn't see (about 8k characters with the default limits, which `settings.json` can change). Recent conversations, by default: after `/clear` or compaction, the last exchanges of the conversation it continues, newest kept when they don't all fit; then one line for each of up to 5 other conversations (when, its id, its first words, how many exchanges), so Claude searches one's log only if the message is about it, and reads only the part that matches, never a whole log. Until that first message, a band above the prompt box offers **All recent** (the newest exchanges of every conversation that fit) or **None**; ignored, the default stands. In a project without `persi/` it carries one line instead, and a "Turn on" band sits above the prompt box. A reload of the mod's code (a plugin installed, updated or removed; a linked copy edited) is not a conversation start: what the mod knows of the conversation (whether it has loaded `persi/`, the message waiting to be recorded, `state.md` as it last saw it) is kept on the host in the `current` value, which a reload leaves as it was, so nothing loads twice and the band stays away.
2. **User message** (`prompt.submit`): the mod keeps the prompt (one typed while a reply runs joins that exchange); after 12 exchanges since a reset, or once the conversation is 50% full, it attaches a one-line reset nudge.
3. **Claude answers**, opening only files whose gate in `CONTEXT-MAP.md` matches, then updates `state.md`/`decisions.md` if something durable changed.
4. **Reply ends** (`turn.complete`, main conversation only, and only for turns the user started): the mod appends the exchange to this conversation's own files: its log for the day first (the one record nothing rebuilds, should a reload cut the rest short), then `.runtime/conversations/<id>.json` (its reset count and newest exchanges), so a resumed one picks up its count. Then it rebuilds `thread.md` from every conversation's file. Conversations open at once each run in their own Claude Code process and never write the same file, so none can lose another's exchange; `thread.md` is only a view, and the next rebuild restores anything a simultaneous one dropped. The status line shows the count and how full the conversation is. Zero model tokens.
5. **`state.md` is shared**: it is the one file every conversation writes. An Edit or Write of it takes a lock (`.runtime/state.lock`) at `tool.run`, once it has been allowed, and holds it while it runs, so conversations take turns and a write waiting for the person's yes holds nothing. Claude Code checks for a change since Claude read the file before asking, and again right before it writes; holding the lock, PersiAlgo also refuses a whole-file Write of a copy older than the file (as last read by Read or written whole by this conversation, per loop). An Edit goes on: it applies to the file as it is now. A write waits 5 s at most, and a lock older than 30 s is taken over. When another conversation (or an editor) changed it since this one loaded it, the next message carries one line saying so.
6. **Dynamic reset**: Claude says when it's a good point to `/clear`; the user types it. Compaction is the safety net, since the mod reloads state after it too.

## Project memory files
| File | Written by | Rule |
|---|---|---|
| `state.md` | Claude | Small edits, never rewritten whole; writes take turns across conversations; under ~3,200 characters (clipped there at load); always loaded |
| `CONTEXT-MAP.md` | Claude + user | Gates: "if X → open Y"; always loaded |
| `thread.md` | mod | Newest 3 exchanges across conversations, each labeled; rebuilt after every reply |
| `decisions.md` | Claude | Append-only; opened by gate |
| `friction-log.md` | Claude | Append-only; fuel for improvement |
| `log/YYYY-MM-DD-<id8>.md` | mod | Full history, one file per conversation and day (`<id8>`: the start of its session id); searched, never read whole |
| `.runtime/conversations/` | mod | One file per conversation: reset count, newest exchanges; the newest 20 kept; never committed |
| `settings.json` | user | Optional: `limits` (characters loaded at start for state, map and recent conversations; 500 to 30,000 each, so the load stays under the 100,000 characters Claude reads of an attachment in full) and `recentAtStart` (auto, all or none) |
| `PRIVATE.md` | user | Optional switch: never offer to share from this project |

## Editions
- **Lite** (default): plain markdown with standard relative links, which work in any editor and on GitHub.
- **Obsidian**: add `persi/OBSIDIAN.md` (or pick Obsidian in init). The mod then regenerates `persi/map.canvas` (JSON Canvas) after each reply. It only reads core files, so every core improvement automatically benefits both editions. Claude never reads the canvas.

## Setup
- `/persialgo:init` (or the "Turn on" button, which runs it) asks Lite or Obsidian, then calls the mod's `mcp__persialgo__setup` tool to copy `templates/persi/` into the project without overwriting anything and add one pointer line to CLAUDE.md, then seeds `state.md`.

## Self-improvement
- **As it goes**: friction gets logged; Claude may end a reply with "PersiAlgo proposal: … Approve?"
- **/persialgo:improve**: turns friction or approved proposals into engine changes (git commit + CHANGELOG) in a clone. An installed copy never edits itself: it offers the proposal upstream through /persialgo:share.
- **/persialgo:scout**: checks what's new in AI and agent tooling since the last scout run and brainstorms how PersiAlgo could use it.
- **Guardrails**: SAFETY.md is protected; every change needs an explicit yes and is reversible.

## Sharing upstream
- Public GitHub issues on the repository named in `.claude-plugin/plugin.json` (`repository`) are the shared PROPOSALS.md; see CONTRIBUTING.md.
- `/persialgo:share` asks first (send / not this time / never from this project), drafts the issue in general terms, and runs it through the mod's `mcp__persialgo__share_check`.
- The share check is deterministic. It flags file paths, words from the project's path (user and project names), emails, links other than the upstream repository, IPs and keys, and refuses outright in a project with `persi/PRIVATE.md`. When the draft is clear it adds a footer and builds a prefilled "new issue" link.
- The user sees the exact title and body, says yes, then presses Submit on GitHub themselves (or Claude runs `gh issue create` after the yes). The mod itself never sends anything.

## Add-ons
- **appBuildAlgo** (`plugins/appbuildalgo`): a Critic → Builder → Verifier → Documenter pipeline for building code, run flat from the main session.

## Swappable slots (future)
- The bookkeeper (who updates `state.md`) could move from the main model to a cheaper or local model.
- The Coordinator and Improver as dedicated agents (v1).
