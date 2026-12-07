# PersiAlgo architecture (v0.1)

PersiAlgo (Persistence Algorithm) makes every Claude Code reply start from a small, curated memory instead of the whole conversation. The conversation becomes disposable; the files are the memory. The Scout and Improver read this file to know what PersiAlgo is right now, so keep it current.

## Two halves
- **Engine** (this plugin, same for every project): hooks, protocol, skills, safety rules.
- **Project memory** (`persi/` in each project): the files the engine loads and maintains.

## The loop
1. **Session start** (startup, `/clear`, compaction, resume): `scripts/load.mjs` prints PROTOCOL.md, `state.md`, `CONTEXT-MAP.md` and `thread.md` into context (capped under 10k characters).
2. **User message**: `scripts/prompt.mjs` stashes the prompt; after 12 exchanges since a reset it adds a one-line reset nudge.
3. **Claude answers**, opening only files whose gate in `CONTEXT-MAP.md` matches, then updates `state.md`/`decisions.md` if something durable changed.
4. **Stop**: `scripts/record.mjs` appends the exchange to `log/`, rewrites `thread.md` (last 3 exchanges) and bumps the counter. Zero model tokens.
5. **Dynamic reset**: Claude says when it's a good point to `/clear`; the user types it. Compaction is the safety net, since the hook reloads state after it too.

## Project memory files
| File | Written by | Rule |
|---|---|---|
| `state.md` | Claude | Rewritten; under ~60 lines; always loaded |
| `CONTEXT-MAP.md` | Claude + user | Gates: "if X → open Y"; always loaded |
| `thread.md` | hook | Last 3 exchanges, clipped; always loaded |
| `decisions.md` | Claude | Append-only; opened by gate |
| `friction-log.md` | Claude | Append-only; fuel for improvement |
| `log/YYYY-MM-DD.md` | hook | Full history; searched, never read whole |
| `.runtime/` | hooks | Counters and scratch; never committed |

## Editions
- **Lite** (default): plain markdown with standard relative links, which work in any editor and on GitHub.
- **Obsidian**: add `persi/OBSIDIAN.md` (or run init with `--obsidian`). `scripts/canvas.mjs` then regenerates `persi/map.canvas` (JSON Canvas) after each reply. It only reads core files, so every core improvement automatically benefits both editions. Claude never reads the canvas.

## Self-improvement
- **As it goes**: friction gets logged; Claude may end a reply with "PersiAlgo proposal: … Approve?"
- **/persialgo:improve**: turns friction or approved proposals into engine changes (git commit + CHANGELOG).
- **/persialgo:scout**: checks what's new in AI and agent tooling since the last scout run and brainstorms how PersiAlgo could use it.
- **Guardrails**: SAFETY.md is protected; every change needs an explicit yes and is reversible.

## Add-ons
- **appBuildAlgo** (`plugins/appbuildalgo`): a Critic → Builder → Verifier → Documenter pipeline for building code, run flat from the main session.

## Swappable slots (future)
- The bookkeeper (who updates `state.md`) could move from the main model to a cheaper or local model.
- The Coordinator and Improver as dedicated agents (v1).
