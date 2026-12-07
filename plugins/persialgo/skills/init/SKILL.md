---
name: init
description: Enable PersiAlgo persistent context in the current project by creating the persi/ folder and seeding it. Use when the user runs /persialgo:init, presses PersiAlgo's "Turn on" button, or agrees to turn PersiAlgo on for this project.
---

# Enable PersiAlgo in this project

The engine folder is `${CLAUDE_PLUGIN_ROOT}`. If that placeholder wasn't filled in, use the engine path given in the PersiAlgo context line ("PersiAlgo … engine: …").

1. Ask one question first: "Lite or Obsidian edition?" (Lite is the default. Obsidian only adds a mind-map file and can be switched later by adding or deleting `persi/OBSIDIAN.md`.)
2. Call the `mcp__persialgo__setup` tool (load it with ToolSearch if it isn't listed), with `obsidian: true` if they chose Obsidian. It creates `persi/` from the template, never overwrites an existing file, and adds one pointer line to CLAUDE.md. Report what it created in one or two lines. If the tool isn't available, stop and tell the user the PersiAlgo plugin isn't loaded in this session.
3. Seed `persi/state.md`:
   - If the project already has a README or docs, skim only the README and the list of doc files (not their contents) and draft the Project/Now/Next lines from that.
   - Otherwise ask at most three short questions: what is this project, what are we doing now, and anything to never do.
4. Add project gates to `persi/CONTEXT-MAP.md` that point at existing docs where they already live (relative links like `../docs/x.md`). Don't copy doc contents into persi/.
5. Tell the user it's on, and that from their next message every reply starts from these files. Mention that `persi/log/` and `thread.md` stay out of git by default.
