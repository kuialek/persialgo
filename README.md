# PersiAlgo — Persistence Algorithm for Claude Code

Every reply starts from a small, curated memory instead of the whole conversation. You chat, reset whenever it makes sense, and nothing important is lost, because the memory lives in files rather than in the chat. The system also improves itself, with your approval.

> Status: v0.1, being tested. Expect changes.

## What's inside
| Plugin | What it does |
|---|---|
| `persialgo` (core) | Loads `persi/state.md`, a gated `CONTEXT-MAP.md` and the last few exchanges at every session start; records every exchange for free (no model tokens); nudges resets; `/persialgo:scout` and `/persialgo:improve` for self-improvement |
| `appbuildalgo` (add-on) | A Critic → Builder → Verifier → Documenter pipeline for building code: `/appbuildalgo:build <task>` |

## Requirements
- Claude Code, signed in
- Node.js on your PATH (`node -v` should print a version)

## Try it (no install needed)
```bash
# 1. Put this folder somewhere permanent, e.g. ~/persialgo, and keep it a git repo.
# 2. Open a terminal in a throwaway test project, then:
claude --plugin-dir ~/persialgo/plugins/persialgo --plugin-dir ~/persialgo/plugins/appbuildalgo
# 3. Inside Claude Code:
/persialgo:init
```
Chat normally. When Claude says "↻ Good reset point", type `/clear`. The next reply starts fresh from `persi/` and should still know where you left off.

## Install for everyday use
```
/plugin marketplace add ~/persialgo
/plugin install persialgo@persialgo
/plugin install appbuildalgo@persialgo
```
While you're still improving the engine, `--plugin-dir` (or the `CLAUDE_CODE_PLUGIN_DIRS` environment variable) is better, because edits to your clone take effect right away.

## Lite vs Obsidian
- **Lite** (default): plain markdown with standard links. Works anywhere, and GitHub renders it.
- **Obsidian**: add one file, `persi/OBSIDIAN.md` (or run init and pick Obsidian). After every reply, a script regenerates `persi/map.canvas`, a mind map of your gates, for zero tokens. Delete the file to switch back.
Both editions share the same core files, so every improvement to the core helps both.

## Self-improvement
- Claude logs friction to `persi/friction-log.md` as it works, and may end a reply with "PersiAlgo proposal: … Approve?"
- `/persialgo:improve` turns approved proposals or friction into engine changes: one git commit each, with a CHANGELOG entry, and fully revertible.
- `/persialgo:scout` checks what's new in AI and agent tooling since the last run and brainstorms with you.
- `SAFETY.md` is protected: self-improvement can never weaken it.

## Project memory layout
```
persi/
  state.md          where things stand (always loaded)
  CONTEXT-MAP.md    gates: if X → open Y (always loaded)
  thread.md         last 3 exchanges (auto, always loaded)
  decisions.md      append-only
  friction-log.md   append-only, fuel for improvement
  log/              full history by day (auto, git-ignored)
  OBSIDIAN.md       optional switch for the Obsidian edition
```

See `plugins/persialgo/ARCHITECTURE.md` for how it works.
