---
name: improve
description: Apply an approved change to the PersiAlgo engine (or, in an installed copy, offer to send it to the PersiAlgo project), or turn the project's friction log into proposed improvements. Use when the user runs /persialgo:improve or has just said yes to a "PersiAlgo proposal".
---

# PersiAlgo Improve

The engine folder is `${CLAUDE_PLUGIN_ROOT}`. If that placeholder wasn't filled in, use the engine path given in the PersiAlgo context line.

First find out which kind of copy this is: `git -C "<engine>" rev-parse --is-inside-work-tree`. A **clone** (it prints true) can be edited. An **installed copy** (anything else) is replaced on every update, so never edit its files: proposals from it go to the PersiAlgo project through the share skill instead. Read `<engine>/SAFETY.md` first. It's protected: never change it, and stop if a proposal would need to.

PersiAlgo's north star is in the "North star" section of `<engine>/ARCHITECTURE.md`: **lose nothing that matters, load nothing that doesn't.** Read that section before proposing or building. New behaviour is judged by its test; a fix, a speed-up, compatibility work or a cleanup only must not work against it; growing the architecture is judged by where it leads; and a proposal may challenge the north star itself.

## A. Nothing specific approved yet: mine the friction log
1. Read `persi/friction-log.md` in this project (and `<engine>/PROPOSALS.md` to avoid duplicates).
2. Group repeated problems. Propose at most 3 changes, each with:
   - **Change:** which engine file and what changes
   - **Why:** which friction lines it fixes
   - **North star:** what it keeps of what matters, what it stops loading, whether it keeps conversations more in step, and what it gives up. Count tokens (at each conversation start and each turn) against the re-explaining, rereading or redone work it saves or causes. For a fix or a cleanup, saying it doesn't work against the north star is enough. A change in behaviour that gives up more than it gains isn't proposed.
   - **Critic questions:** what could break, the token cost per turn (more or less?), whether it's reversible, whether it works for both the Lite and Obsidian editions
3. In a clone, add them to PROPOSALS.md as `proposed`. In an installed copy, just list them in your reply. Ask the user about each one, and stop here until the user says yes.

## B. A change the user approved in chat
1. **Installed copy:** don't edit anything. Follow the share skill (`/persialgo:share`) for this one proposal, which asks the user first whether to send it to the PersiAlgo project. If the user has their own clone of PersiAlgo, they can give its path instead, and you continue below in that clone.
2. Make the smallest edit that does the job. Prefer changing core files: the Obsidian edition only reads core files, so core improvements help both editions. If building it shows the change would give up more than it gains (the north star's test), stop and tell the user before going on.
3. Bump the patch version in `.claude-plugin/plugin.json` (e.g. 0.1.0 → 0.1.1). Add a CHANGELOG.md entry. If the design changed, update ARCHITECTURE.md.
4. Mark the proposal `done` in PROPOSALS.md, then commit everything with `git -C "<engine>" commit -am "persialgo: <short change>"` (stage new files first).
5. Tell the user in two lines what changed and how to undo it (`git revert <hash>`), and that `/reload-plugins` or a restart picks it up.
6. If this clone *is* the PersiAlgo project's own repository (its `origin` is the repository named in `.claude-plugin/plugin.json`), skip this step: pushing is how it goes upstream. Otherwise, unless `persi/PRIVATE.md` exists, offer once to send the change upstream, through the share skill. If the clone has a fork the user can push to and `gh` is signed in, a pull request is the other way: push the commit to a new branch on their fork and run `gh pr create`, with a body that names the friction it fixes in general terms (CONTRIBUTING.md). The share skill's rules apply to the PR body too, including its yes, its privacy rules and the share check.

One approval covers one change. Don't bundle in unapproved extras, and never give an agent more tools or permissions as a side effect.
