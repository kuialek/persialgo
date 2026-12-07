# PersiAlgo — Persistence Algorithm for Claude Code

Every reply starts from a small, curated memory instead of the whole conversation. You chat, reset whenever it makes sense, and nothing important is lost, because the memory lives in files rather than in the chat. The system also improves itself, with your approval.

> Status: v0.2, being tested. Expect changes.

## What's inside
| Plugin | What it does |
|---|---|
| `persialgo` (core) | Loads `persi/state.md`, a gated `CONTEXT-MAP.md` and the last few exchanges at every session start; records every exchange for free (no model tokens); nudges resets; `/persialgo:scout` and `/persialgo:improve` for self-improvement; `/persialgo:share` to send an improvement idea to this project |
| `appbuildalgo` (add-on) | A Critic → Builder → Verifier → Documenter pipeline for building code: `/appbuildalgo:build <task>` |

## Requirements
- Claude Code, signed in: the desktop app or the terminal. Nothing else to install.

## Install
**In the Claude desktop app** (no terminal needed):
1. Click **+** next to the prompt box, then **Plugins**.
2. Choose **Add marketplace** and enter `kuialek/persialgo`.
3. Add the **persialgo** plugin (and **appbuildalgo** if you want the build pipeline).

**In a terminal session:**
```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
/plugin install appbuildalgo@persialgo
```

## Use it
1. Open a project. A bar above the prompt box says PersiAlgo isn't on yet: press **Turn on** (or type `/persialgo:init`). Claude asks Lite or Obsidian and, for a new project, up to three short questions, then creates `persi/` in the project.
2. Chat normally. Each new conversation starts from `persi/`, not from the old chat.
3. When Claude says "↻ Good reset point", start a fresh conversation (`/clear` in a terminal). It should still know where you left off.

Not every project needs it: press **Not in this project** and the bar won't come back there. PersiAlgo starts empty in every project, and everything it remembers is in that project's `persi/` folder, which belongs to you.

## Developing PersiAlgo
Clone this repository and run Claude Code with the plugin folders, so edits take effect right away:
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
Run the tests with `claude plugin test plugins/persialgo`. In a clone, `/persialgo:improve` turns approved proposals into commits.

## Lite vs Obsidian
- **Lite** (default): plain markdown with standard links. Works anywhere, and GitHub renders it.
- **Obsidian**: add one file, `persi/OBSIDIAN.md` (or run init and pick Obsidian). After every reply, a script regenerates `persi/map.canvas`, a mind map of your gates, for zero tokens. Delete the file to switch back.
Both editions share the same core files, so every improvement to the core helps both.

## Self-improvement
- Claude logs friction to `persi/friction-log.md` as it works, and may end a reply with "PersiAlgo proposal: … Approve?"
- `/persialgo:improve` turns approved proposals or friction into engine changes: one git commit each, with a CHANGELOG entry, and fully revertible.
- `/persialgo:scout` checks what's new in AI and agent tooling since the last run and brainstorms with you.
- `SAFETY.md` is protected: self-improvement can never weaken it.

## Sharing improvements (optional)
An installed copy can't change itself, because it's replaced on every update. When Claude suggests a PersiAlgo improvement and you say yes, it offers to send the idea to this project as a public GitHub issue instead. Issues are the public proposals list, so every copy feeds the self-improvement loop.
- Claude asks first, and shows you the exact text before anything goes. Each yes covers one issue.
- The draft describes the friction in general terms only. A built-in check flags file paths, project and user names, email addresses, links and keys before you're asked to send.
- You send it yourself: Claude gives you a filled-in GitHub link, and nothing is sent until you press Submit there. If you prefer, and the GitHub CLI is signed in, Claude can use `gh issue create` after your yes.
- Private project? Answer "Never from this project", or add `persi/PRIVATE.md`, and PersiAlgo never offers to share from it.

Run `/persialgo:share` to send a proposal at any time.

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
  PRIVATE.md        optional switch: never offer to share anything from this project
```

See `plugins/persialgo/ARCHITECTURE.md` for how it works.

## Troubleshooting
- Since v0.2 PersiAlgo runs inside Claude Code and needs no Node.js, so a "node not found" error can't come from it. Older advice about checking three PersiAlgo hooks in `/hooks` no longer applies.
- To check it's loaded, start a new conversation in a project that has `persi/` and ask "What does persi/state.md say?" Claude should answer without opening the file. In a project without `persi/`, a "Turn on" bar sits above the prompt box.
- In a terminal session, `/context` after `/clear` shows how small the reloaded memory is, and `claude --debug` logs any PersiAlgo hook that failed.

## Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md). In short: contributions come in under the same license, each pull request names the friction it fixes, and issues are the public proposals list.

## License
GPL-3.0-or-later. See [LICENSE](LICENSE).
