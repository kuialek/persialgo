# Proposals

Ideas for changing PersiAlgo. Status: proposed → approved → done (or declined). Only "approved" items may be applied, one at a time, by /persialgo:improve.

<!-- Format:
## P-001 · short title · proposed · YYYY-MM-DD
- Source: friction log / scout / user
- Change:
- Why:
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
