---
name: share
description: Offer to send one PersiAlgo improvement proposal to the PersiAlgo project on GitHub as a public issue, only after the user's yes and a privacy check. Use when the user runs /persialgo:share, or when /persialgo:improve or /persialgo:scout offers to share a proposal.
---

# Share a proposal with the PersiAlgo project

Public GitHub issues are PersiAlgo's shared PROPOSALS.md: they let every installed copy feed the self-improvement loop. Many people use PersiAlgo on private projects, so these rules come first:

- **Nothing is sent without a yes from the user, given in chat for this one proposal,** after they've seen the exact title and body. One yes covers one issue. Never batch.
- **The default is not to send.** If the user hesitates or says nothing clear, don't send.
- **Never from a private project.** If `persi/PRIVATE.md` exists, stop: say "This project is marked private, so PersiAlgo doesn't share from it," and do nothing else.
- **Describe the friction in general terms only.** Never include project, product or company names; file names or paths from the project; code; quotes from the conversation; anything from `persi/` (state, decisions, thread, logs); people's names; email addresses; links; keys or tokens.
- **The share check must pass** (`mcp__persialgo__share_check`) before the user is asked to send. It refuses in a private project and flags anything identifying. You don't get to override it. Only the user can, item by item.

## Steps

1. **Ask first, in plain words, before drafting anything:** "Do you want to send this improvement idea to the PersiAlgo project on GitHub? It would become a public issue that anyone can read. I'll show you exactly what would be sent before anything goes." Offer three answers: **Yes, show me the draft** / **Not this time** / **Never from this project**.
   - Not this time: keep it local (see the end) and stop.
   - Never from this project: create `persi/PRIVATE.md` containing one line: `This project is private: PersiAlgo never offers to share anything from it. Delete this file to allow sharing again.` Then keep it local and stop.
2. **Draft** the issue, short:
   - Title: `Proposal: <the change, in a few words>`
   - Body: **Change** (which PersiAlgo file or behaviour, and what changes), **Why** (the friction, in general terms, e.g. "Claude re-read the same large file every session"), **North star** (what it keeps, what it stops loading, what it gives up; for a fix or cleanup, that it doesn't work against it), **Critic questions** (what could break, token cost per turn, reversible?, works for both Lite and Obsidian?). No footer, because the check adds one.
3. **Check it:** call `mcp__persialgo__share_check` (load it with ToolSearch if it isn't listed) with `title` and `body`.
   - If it refuses, tell the user why and stop.
   - If it lists findings, rewrite the draft without them and check again. If the user says a specific flagged item may be public (e.g. a public docs link), pass that exact item in `keep`. Keys and tokens can never be kept.
   - If it says no repository is set, tell the user this copy doesn't know where to send proposals, and stop.
4. **Show the exact final title and body** the check returned (with its footer), and ask: "Send this as a public issue on <repo>?" Wait for a clear yes.
5. **Send it** one of two ways:
   - **Link (default, works for everyone):** give the check's link and say: "Open this link, read it once more on GitHub, and press Submit new issue. Nothing is sent until you do. You need a free GitHub account." Don't open it yourself.
   - **gh (only if the user asks for it, or prefers it after you offer):** if `gh auth status` shows them signed in, write exactly the checked body to a temporary file and run `gh issue create --repo <repo> --title "<title>" --body-file <file>`, then give them the issue's URL. If the check said the link was too long, this is the only way.
6. **Record it:** append one line to `persi/decisions.md`: `- YYYY-MM-DD — shared PersiAlgo proposal "<title>" upstream — user approved` (or, for the link, "link given; user submits").

**Keeping it local:** if the user declines at any point, append the proposal as one line to `persi/friction-log.md` (`- YYYY-MM-DD — PersiAlgo proposal kept local: <change>`) so it isn't lost, and stop.
