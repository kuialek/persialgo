# Proposals

Ideas for changing PersiAlgo. Status: proposed → approved → done (or declined). Only "approved" items may be applied, one at a time, by /persialgo:improve. New behaviour is judged by the north star in ARCHITECTURE.md (lose nothing that matters, load nothing that doesn't); fixes and cleanup only must not work against it.

<!-- Format:
## P-001 · short title · proposed · YYYY-MM-DD
- Source: friction log / scout / user
- Change:
- Why:
- North star: what it keeps, what it stops loading, what it gives up (tokens vs re-explaining or redone work); for a fix or cleanup, that it doesn't work against it
- Critic questions:
- Status notes:
-->

## P-001 · state.md size rule in characters · done · 2026-12-08
- Source: friction log
- Change: PROTOCOL.md step 4, templates/persi/state.md and ARCHITECTURE.md say "under ~3,200 characters" instead of "under ~60 lines".
- Why: the hook warns and clips at 3,200 characters (BUDGET.state); a state.md of 29 long lines was 3.8k characters and lost its end at load.
- Critic questions: a few more characters in PROTOCOL.md per turn; reversible with git revert; both editions read PROTOCOL.md.
- Status notes: approved in chat 2026-12-08; done in 0.2.2.

## P-002 · own files per conversation · done · 2026-12-08
- Source: user (several conversations open at once in one project)
- Change: each conversation writes only its own log file and .runtime/conversations/<id>.json; thread.md is rebuilt from all of them.
- Why: one shared counter, thread and daily log were read, changed and rewritten by every conversation; 4 at once lost 3 of 12 exchanges and scrambled the counts.
- Critic questions: more small files (pruned to the newest 20 conversations); grep by date still works (log names start with the date); thread.md can still lose one rebuild to a simultaneous one, but it is only a view and the next rebuild restores it.
- Status notes: approved in chat 2026-12-08 (R1); live test 12/12, counts 3 each.

## P-003 · what a new conversation loads of the others · done · 2026-12-08
- Source: user (a picker at conversation start) and friction log (the load cut the newest exchange)
- Change: default load = the continued conversation's last exchanges + a one-line list of the others; a start band offers All recent / None; newest kept when over the limit.
- Why: a new conversation rarely needs other conversations' exchanges, and when it does Claude can open the log; the old load kept the oldest and cut the newest.
- Critic questions: fewer tokens by default; one more band before the first message (only when other conversations exist); /clear and compaction can't be raised by the test kit, so they need live checks.
- Status notes: approved in chat 2026-12-08 (R2). The asked-for "Only this one" button was dropped: the default already loads the continued conversation.

## P-004 · state.md shared safely · done · 2026-12-08
- Source: user (what if 10 conversations write state.md at once?)
- Change: a lock in tool.call around Edit/Write of persi/state.md (check + write as one step per conversation); a one-line notice when state.md changed elsewhere; PROTOCOL says small edits, never whole rewrites.
- Why: rewrites from an old copy erase other conversations' changes; Claude Code's own check was racy across processes.
- Critic questions: a write waiting on a permission prompt holds the lock (others wait 5 s, then go ahead); shell writes aren't covered (matching Bash would turn off its live output); weaker models may still give up after repeated refusals, so small edits matter most.
- Status notes: approved in chat 2026-12-08 (R3). Lock in tool.run was tried first: it ran after the check, so it couldn't make check + write one step. Moved to tool.run with a check of its own by P-006.

## P-006 · state.md lock after the yes · done · 2026-12-08
- Source: user (a permission prompt on an away user lasts minutes; let the other conversations go on)
- Change: take the state.md lock at tool.run (after the yes) instead of tool.call (before the prompt); holding it, refuse a whole-file Write when state.md changed since this conversation (loop) last read it whole.
- Why: a write waiting on a prompt held the lock, so every other conversation's write waited 5 s, then went ahead without it, and the lock was taken over after 30 s anyway.
- Critic questions: no extra tokens; one more hook (tool.run on Read, a stat per Read of state.md); the refusal only fires when time passes between Claude Code's first check and the write (a prompt), and Claude Code's write-time check would refuse most of those too; reversible with git revert.
- Status notes: approved in chat 2026-12-08. Live: prompt held 20 s; the other conversation's Edit took 4.4 s (9.3 s before), the stale Write was refused by PersiAlgo, both lines kept.

## P-007 · a reload is not a new conversation · done · 2026-12-08
- Source: friction log (the start band came back after replies, with a second full load)
- Change: what the mod knows of the conversation (loaded or not, the conversation the load continues, state.md as last seen, the pending message) moves from module variables to one host atom, `current`; session.start in a conversation the atom already holds only redraws the status line. record() writes the full log first.
- Why: Claude Code reloads a plugin's code on an install, update or removal (the app does it in every open conversation, as a reply ends) and on an edit of a linked copy, and raises session.start again; the module's variables started over, so the mod took the reload for a new conversation: band back, ~2k tokens loaded again, and an exchange half-recorded when the reload landed mid-record.
- Critic questions: no extra tokens (fewer: no second load); a few host reads per message instead of variables; a reload before the first message still offers the band; per-loop Read tracking for stale Writes (stateRead) still starts over at a reload, leaving Claude Code's own changed-since-read check; reversible with git revert.
- Status notes: approved in chat 2026-12-08 ("Yes, build it"). 3 new tests fail on 0.2.2, pass here; 42 of 42.

## P-011 · the north star is a compass, not a fence · done · 2026-12-08
- Source: user (fixes, compatibility and architecture ideas may be far from the north star and still make PersiAlgo better)
- Change: the north star's test judges new behaviour; fixes, speed, compatibility, code quality, tests and docs only must not work against it; architecture growth is judged by where it leads; the north star itself may be challenged. In ARCHITECTURE.md, the improve and scout skills, the proposal formats, CONTRIBUTING.md and the README.
- Why: P-009 said every change must serve the north star, which would turn away good work that doesn't move toward it, and left no room to question the aim.
- North star: no effect on what loads; keeps the aim from blocking growth.
- Critic questions: "doesn't work against it" is a judgment call; reversible with git revert.
- Status notes: approved in chat 2026-12-08 ("Yes build it").

## P-010 · license: AGPL-3.0-or-later · done · 2026-12-08
- Source: user
- Change: LICENSE becomes the AGPL-3.0 text (gnu.org), with a copy in each plugin folder; both plugin.json files say AGPL-3.0-or-later; SPDX and copyright lines head the source files; README and CONTRIBUTING say so. From 0.2.3 on; earlier versions stay GPL.
- Why: the AGPL also covers a changed PersiAlgo run for others over a network, which the GPL leaves open.
- North star: no effect on what loads or what is kept.
- Critic questions: some companies don't allow AGPL code; the user is the only copyright holder (no outside contributions, no forks), so the switch is theirs to make; reversible for future versions, not for copies already released.
- Status notes: approved in chat 2026-12-08 ("Yes let's go AGPL").

## P-009 · the north star · done · 2026-12-08
- Source: user (make efficient persistence the purpose every later build holds to)
- Change: a "North star" section at the top of ARCHITECTURE.md; one sentence in PROTOCOL.md; the improve and scout skills judge every idea by it; a North star line in the proposal format, the GitHub template and the share skill; CONTRIBUTING.md and the README say it.
- Why: the purpose was spread across friction lines and critic questions ("token cost per turn") that weighed tokens alone; continuity, sync across conversations and the cost of re-explaining had no place in how changes were judged.
- North star: keeps the purpose in front of every build; about 35 tokens more per conversation start for the PROTOCOL sentence, which gives Claude a tie-breaker where no rule fits.
- Critic questions: one more line to weigh per proposal; the wording is the user's to refine; reversible with git revert; both editions read PROTOCOL.md and ARCHITECTURE.md.
- Status notes: asked for in chat 2026-12-08.

## P-008 · search logs, never read them whole · done · 2026-12-08
- Source: user (does a pointer to a log mean reading the whole log?)
- Change: PROTOCOL.md step 1 and the "Recent conversations" list line say to search a log for the date, time or a keyword and read only the matching part, never the whole file.
- Why: both said "open" a log, while only the context map's log gate said "grep; never read whole files"; a 44 KB daily log read whole is about 11k tokens, and a conversation's log grows with every exchange.
- Critic questions: about 40 more tokens per conversation start; a search can miss what a whole read would find, so the model may need a second, wider search; reversible with git revert; both editions read PROTOCOL.md.
- Status notes: approved in chat 2026-12-08 ("Yes build it").

## P-005 · limits per project · done · 2026-12-08
- Source: user (power users may want to load more)
- Change: persi/settings.json with limits (state, map, recent; 500 to 30,000 characters) and recentAtStart; in the template.
- Why: the right size depends on the project and on how many tokens the user wants to spend per conversation.
- Critic questions: higher limits cost tokens in every conversation and dilute attention; the 30,000 cap keeps the load under the 100,000 characters Claude reads of an attachment in full; projects from before 0.2.2 need the file copied in.
- Status notes: approved in chat 2026-12-08 (R4).
