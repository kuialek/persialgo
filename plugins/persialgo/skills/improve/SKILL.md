---
name: improve
description: Apply an approved change to the PersiAlgo engine, or turn the project's friction log into proposed improvements. Use when the user runs /persialgo:improve or has just said yes to a "PersiAlgo proposal".
---

# PersiAlgo Improve

The engine folder is `${CLAUDE_PLUGIN_ROOT}`. If that placeholder wasn't filled in, use the engine path printed at session start. Read `<engine>/SAFETY.md` first. It's protected: never change it, and stop if a proposal would need to.

## A. Nothing specific approved yet: mine the friction log
1. Read `persi/friction-log.md` in this project (and `<engine>/PROPOSALS.md` to avoid duplicates).
2. Group repeated problems. Propose at most 3 changes, each with:
   - **Change:** which engine file and what changes
   - **Why:** which friction lines it fixes
   - **Critic questions:** what could break, the token cost per turn (more or less?), whether it's reversible, whether it works for both the Lite and Obsidian editions
3. Add them to PROPOSALS.md as `proposed` and ask the user about each one. Stop here until the user says yes.

## B. A change the user approved in chat
1. Check that the engine is an editable git working copy: `git -C "<engine>" rev-parse --is-inside-work-tree`. If it isn't (for example, it's an installed plugin cache), stop and ask the user for the path to their PersiAlgo clone.
2. Make the smallest edit that does the job. Prefer changing core files: the Obsidian edition only reads core files, so core improvements help both editions.
3. Bump the patch version in `.claude-plugin/plugin.json` (e.g. 0.1.0 → 0.1.1). Add a CHANGELOG.md entry. If the design changed, update ARCHITECTURE.md.
4. Mark the proposal `done` in PROPOSALS.md, then commit everything with `git -C "<engine>" commit -am "persialgo: <short change>"` (stage new files first).
5. Tell the user in two lines what changed and how to undo it (`git revert <hash>`), and that `/reload-plugins` or a restart picks it up.

One approval covers one change. Don't bundle in unapproved extras, and never give an agent more tools or permissions as a side effect.
