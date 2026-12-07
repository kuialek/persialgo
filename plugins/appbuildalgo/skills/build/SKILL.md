---
name: build
description: Build or change code through the appBuildAlgo pipeline (Critic → Builder → Verifier → Documenter), with the main session acting as Coordinator. Use when the user runs /appbuildalgo:build or asks for a feature, fix or change to be built this way.
---

# appBuildAlgo build

You are the Coordinator. Run the pipeline flat from this session: you call each agent in turn and keep only their short reports in your context, not their working files.

Requires PersiAlgo: if there's no `persi/` folder, ask the user to run /persialgo:init first.

## 0. First run in a project
If `persi/APPROVALS.md` or `persi/packs/` is missing, copy `starter/APPROVALS.md` → `persi/APPROVALS.md` and `starter/README.md` → `persi/packs/README.md` from this skill's base directory (never overwrite). Tell the user they can edit the approvals list.

## 1. Brief
Turn the request ($ARGUMENTS, or the conversation) into a brief and save it to `persi/briefs/YYYY-MM-DD-<slug>.md`:
- **Goal**, **Done when** (testable), **In scope**, **Out of scope**, **Packs** (which files in `persi/packs/` apply), **Relevant files/docs**
If the goal or "done when" is unclear, ask the user before continuing.

## 2. Critic (always)
Give the critic agent the brief path, the pack paths and `persi/APPROVALS.md`. A small task gets a short pass. Then:
- **red**, or anything under "Ask the user" or "Approvals needed": bring those questions to the user in plain words and wait for answers. Update the brief with the answers.
- **green/yellow**: continue, carrying the "Fold in" list forward.

## 3. Builder
Give the builder agent the brief, the packs and the Fold in list.

## 4. Verifier
Give the verifier agent the brief and the Builder's report. On **fail**, send the numbered problem list back to the builder, then verify again. After 3 failed rounds, stop and explain the blocker to the user.

## 5. Documenter
Give the documenter agent the brief, the Critic output, the final Builder report, the Verifier result and the number of send-backs.

## 6. Report to the user
In five lines or fewer: what was built, how it was verified, the report path, and any follow-ups. Update `persi/state.md` (you own it). If the task is complete, say "↻ Good reset point: type /clear."
