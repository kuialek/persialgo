# Contributing

**License.** PersiAlgo is licensed under AGPL-3.0-or-later (see [LICENSE](LICENSE)); versions up to 0.2.2 were released under GPL-3.0-or-later. Anything you contribute (code, docs, a proposal you write) comes in under that same license.

**The north star.** PersiAlgo has one aim: **lose nothing that matters, load nothing that doesn't**, so the work stays continuous and every conversation is on the same page. A change to what PersiAlgo does is judged by the test in the "North star" section of [ARCHITECTURE.md](plugins/persialgo/ARCHITECTURE.md): what it keeps, what it stops loading, and what it gives up. Bug fixes, speed, compatibility, code quality, tests and docs are just as welcome: they only must not work against it. Ideas to grow the architecture, or to challenge the north star itself, are welcome too.

**Name the friction.** Every pull request says which friction it fixes: what went wrong for a user, in plain words, such as having to re-explain something, Claude opening the wrong file, redone work or wasted tokens. Link the issue it comes from. A change with no friction behind it starts as an issue.

**Issues are the public PROPOSALS.md.** [PROPOSALS.md](plugins/persialgo/PROPOSALS.md) holds proposals from the maintainer's own copy. Everyone else proposes through issues, one proposal per issue, in the same shape: Change, Why (the friction), Critic questions. When Claude suggests a PersiAlgo improvement in an installed copy, `/persialgo:share` can draft that issue for you. Nothing is sent without your yes, and you see the exact text first.

**Keep private things out.** Issues and pull requests are public. Describe friction in general terms. Leave out project or company names, file paths, code, conversation text, logs, anything from `persi/`, people's names, email addresses and keys. Mark a project private by adding `persi/PRIVATE.md`, and PersiAlgo won't offer to share anything from it.

**Safety rules.** [SAFETY.md](plugins/persialgo/SAFETY.md) is changed only by the maintainer, by hand. Proposals that would weaken it are closed.
