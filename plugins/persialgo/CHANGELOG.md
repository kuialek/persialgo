# Changelog

Every engine change gets an entry here and its own git commit.

## 0.2.2 — 2026-12-08
- Each project can set its own limits in `persi/settings.json`: how many characters of `state.md`, `CONTEXT-MAP.md` and recent conversations load at the start of every conversation (500 to 30,000 each; defaults 3,200, 2,200 and 2,600), and `recentAtStart`, what a new conversation loads of the others when nobody picks on the band (`auto`, `all` or `none`). New projects get the file from the template; without it the defaults apply. The over-limit note names the project's own limit. The start band's choices are now **Standard**, **All recent** and **None**.
- `state.md` is safe to change from several conversations at once. An Edit or Write of it now holds a lock around Claude Code's own changed-since-read check and the write itself, so conversations take turns and a write based on an old copy is refused instead of silently erasing another's change. A write waits 5 seconds at most; a lock older than 30 seconds (left by a conversation that stopped) is taken over. When another conversation or an editor changed `state.md` after this one loaded it, the next message carries one line saying so. PROTOCOL.md now says to change `state.md` with small edits, never by rewriting it whole. Tested with 10 conversations each adding a line at the same moment: with small edits, 10 of 10 kept, before and after. With whole-file rewrites, 5 of 10 before (one silent overwrite, the rest sessions that gave up after their writes were refused) and 7 of 10 with the lock (no silent overwrite; the 3 missing gave up).
- What a new conversation loads of the others. By default: after `/clear` (or compaction), the last exchanges of the conversation it continues, and one line for each of up to 5 other recent conversations (when, which, its first words, how many exchanges), so Claude opens one's log only when the message is about it. A brand-new conversation gets only the list, about 100 tokens instead of up to 650. Until the first message, a band above the prompt box offers **All recent** or **None** instead. When exchanges don't all fit, the oldest are left out: before, the load kept the start of `thread.md` and cut the newest exchange.
- Several conversations open at once in one project no longer lose each other's records. Each conversation writes only its own files: its log for the day (`log/YYYY-MM-DD-<id8>.md`, `<id8>` being the start of its session id) and `.runtime/conversations/<id>.json` with its reset count and newest exchanges. `thread.md` is rebuilt from all of them after every reply, each exchange labeled with its conversation. Before, every conversation read, changed and rewrote the same counter, thread and daily log, so replies ending together overwrote each other: in a test with 4 conversations sending 3 messages each at the same moment, 3 of 12 exchanges never reached the log and the counts read 7, 4, 2 and 0 instead of 3 each. The same test now saves 12 of 12 with every count at 3. The 0.2.1 thread carries over as a conversation named "earlier", and a conversation's count carries over from the old counter.
- The size rule for `state.md` is now in characters: under ~3,200, where the hook cuts it off when it loads the file. PROTOCOL.md and the template said "under ~60 lines", so a file of 29 long lines passed the rule but went over the hook's limit, and the end of it was cut from every conversation.

## 0.2.1 — 2026-12-07
- Fix: the "Turn on" button now starts setup. It ran `/persialgo:init` through `$.prompt.submit`, which refuses a plugin's text that begins with "/", so the press hid the band and nothing else happened (#1). It now runs the command with `$.command.run`, inside `guard()`. If setup can't start, the band comes back with a hint to type `/persialgo:init`. Two new tests press the button.
- `hooks/lib.ts` passes the type check: regex groups and split results are narrowed instead of assumed (8 warnings from `claude plugin validate`). No change in behaviour.
- PROTOCOL.md splits the work with Claude Code's auto memory: project notes go in `persi/`, facts about the user go in auto memory, never the same note in both. Both are loaded every conversation, so a note kept twice cost tokens twice.
- PersiAlgo follows `/clear` and `/resume` through the `session.load` event, which replaces its `/clear` command hook. A clear or a resume loads `persi/` again with the next message. The reset count is kept per conversation, so a resumed one picks up its own count instead of restarting at 0 (the known difference in 0.2.0). A branch or a rewind keeps its rows and count.
- Reset hints also go by size: once the conversation is 50% full (the share Claude Code's own status line shows), then at every 10 points more, Claude is reminded to suggest a reset. The status line adds the fill: "PersiAlgo on · 3 since reset · 18% full".
- README rewritten for everyday users: a 5-minute trial, everyday use, making your own copy, and developer notes. Install and uninstall steps use the app's own labels (**Install for me**, **Remove plugin?**).
- README, sharing a fork: people who already have PersiAlgo remove the **persialgo** marketplace first, then add the fork, and do the same to go back. Claude Code won't add a second marketplace named `persialgo` from another git address; only a local folder can take a name over, which is what the first test used. In a terminal, a fork installs in one line: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

## 0.2.0 — 2026-12-07
- Runs as a Claude Code mod (`hooks/register.tsx`) instead of Node.js command hooks: no Node needed, same behaviour in the terminal and the desktop app. The old `scripts/*.mjs` are removed.
- Session start loading now rides on the first user message of each conversation (new or resumed session, `/clear`, compaction), as context the user doesn't see.
- New `mcp__persialgo__setup` tool replaces `scripts/init.mjs`; the init skill calls it.
- New "Turn on" band above the prompt box in projects without `persi/` (runs /persialgo:init), with "Not in this project" to hide it there for good.
- Status line shows "PersiAlgo on · N since reset".
- Sharing upstream: new `/persialgo:share` skill and `mcp__persialgo__share_check` tool. An installed copy offers approved proposals to the PersiAlgo project as public GitHub issues, never without a yes on the exact text, never from a project with `persi/PRIVATE.md`, and only after the check finds no paths, names, emails, links or keys. `/persialgo:improve` and `/persialgo:scout` no longer edit an installed copy.
- Turns the user didn't start (background notices) are no longer recorded as exchanges; a prompt typed while a reply runs joins that exchange.
- Licensed GPL-3.0-or-later; CONTRIBUTING.md and a proposal issue template added.
- Context-map template examples and appBuildAlgo's data checks reworded to be project-neutral; plugins list their author as kuialek.
- `repository`/`homepage` set to kuialek/persialgo (the share check's destination). README: app-first install and use steps.
- Fix: the setup and share-check tools answer in plain text; the live engine refuses object results for a plugin's tool (the test kit didn't).
- Known difference: a resumed session restarts the reset-hint counter.

## 0.1.0 — 2026-12-07
- First version: session-start loader, prompt stash + reset nudge, zero-token exchange recorder.
- persi/ template: state, context map with gates, decisions, friction log, rolling thread, daily logs.
- Skills: init, scout, improve.
- Obsidian edition via a single flag file (persi/OBSIDIAN.md) that generates map.canvas.
- appBuildAlgo add-on: Critic, Builder, Verifier, Documenter + build skill.
