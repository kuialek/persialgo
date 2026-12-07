---
name: init
description: Enable PersiAlgo persistent context in the current project by creating the persi/ folder and seeding it. Use when the user runs /persialgo:init or agrees to turn PersiAlgo on for this project.
---

# Enable PersiAlgo in this project

The engine folder is `${CLAUDE_PLUGIN_ROOT}`. If that placeholder wasn't filled in, use the engine path printed at session start ("PersiAlgo … engine: …").

1. Ask one question first: "Lite or Obsidian edition?" (Lite is the default. Obsidian only adds a mind-map file and can be switched later by adding or deleting `persi/OBSIDIAN.md`.)
2. Run: `node "<engine>/scripts/init.mjs" "<project root>"`, adding `--obsidian` if they chose it. The script never overwrites existing files. Report what it created in one or two lines.
3. Seed `persi/state.md`:
   - If the project already has a README or docs, skim only the README and the list of doc files (not their contents) and draft the Project/Now/Next lines from that.
   - Otherwise ask at most three short questions: what is this project, what are we doing now, and anything to never do.
4. Add project gates to `persi/CONTEXT-MAP.md` that point at existing docs where they already live (relative links like `../docs/x.md`). Don't copy doc contents into persi/.
5. Tell the user it's on, and that from the next session (or after `/clear`) every reply will start from these files. Mention that `persi/log/` and `thread.md` stay out of git by default.
