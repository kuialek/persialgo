<a name="readme-top"></a>

<div align="center">

<img src="assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude forgets. PersiAlgo gives it a notebook.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)

<!-- LANGUAGES:START -->
🌐 **English** · [Español](i18n/README.es.md) · [日本語](i18n/README.ja.md) · [简体中文](i18n/README.zh-CN.md) · [हिन्दी](i18n/README.hi.md) · [العربية](i18n/README.ar.md) · [Français](i18n/README.fr.md) · [Deutsch](i18n/README.de.md) · [Português (Brasil)](i18n/README.pt-BR.md) · [Bahasa Indonesia](i18n/README.id.md) · [Italiano](i18n/README.it.md) · [Nederlands](i18n/README.nl.md) · [Polski](i18n/README.pl.md) · [Türkçe](i18n/README.tr.md) · [한국어](i18n/README.ko.md) · [Čeština](i18n/README.cs.md) · [Tiếng Việt](i18n/README.vi.md) · [Українська](i18n/README.uk.md) · [Magyar](i18n/README.hu.md) · [Русский](i18n/README.ru.md) · [فارسی](i18n/README.fa.md) · [Hausa](i18n/README.ha.md) · [Kiswahili](i18n/README.sw.md) · [తెలుగు](i18n/README.te.md) · [मराठी](i18n/README.mr.md) · [Naijá](i18n/README.pcm.md) · [اردو](i18n/README.ur.md) · [বাংলা](i18n/README.bn.md) · [Bahasa Melayu](i18n/README.ms.md)
<!-- LANGUAGES:END -->

</div>

Long conversations with Claude get slow and muddled, and a new conversation starts from zero. PersiAlgo keeps a short notebook for each project, in a folder on your computer: what you're working on, what you decided, what's next. Every new conversation starts by reading it. So you can start fresh as often as you like, and you never have to explain everything again.

Everything in PersiAlgo follows one rule: **lose nothing that matters, load nothing that doesn't.** Every word Claude reads costs time and tokens, and so does every minute you spend explaining things again. PersiAlgo keeps your work continuous from one conversation to the next, and in step when several are open at once, while Claude reads as little as it can. ([What it saves you](#what-it-saves-you))

It also notices what goes wrong and suggests ways to improve itself. Nothing changes without your yes.

> [!NOTE]
> Version 0.2, still being tested. Expect changes.

**Where do you want to start?**
- 👀 [Just curious: what is this?](#what-it-does)
- ⏱️ [I want to try it (about 5 minutes)](#try-it-in-5-minutes)
- 🗂️ [I'm using it on my projects](#everyday-use)
- 🍴 [I want my own version of PersiAlgo](#make-it-yours)
- 🛠️ [I'm a developer](#for-developers)

---

## What it does

<table>
<tr>
<th width="50%">Without PersiAlgo</th>
<th width="50%">With PersiAlgo</th>
</tr>
<tr>
<td valign="top">You work with Claude on something for an hour. The conversation gets long, Claude starts losing track, and every reply costs more because Claude rereads the whole conversation each time. You start a new conversation, and Claude has no idea what you were doing.</td>
<td valign="top">While you work, Claude keeps a one-page summary of where things stand, plus a diary of decisions. When a task is done, Claude says <b>"↻ Good reset point"</b>. You start a fresh conversation, and Claude picks up where you left off, because it starts from the notebook instead of the old conversation.</td>
</tr>
</table>

### How it works

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 You chat with Claude"] --> B["📓 Claude keeps the notebook<br/>up to date as you go"]
    B --> C{"Task done, or the<br/>conversation running long?"}
    C -- "not yet" --> A
    C -- "yes" --> D["↻ Good reset point:<br/>you type /clear"]
    D --> E["✨ A fresh conversation reads<br/>the notebook and your last<br/>three exchanges"]
    E --> A
```

### What it saves you
- **Explaining again.** A new conversation starts from the notebook, so you don't retell the project, and Claude doesn't spend its first replies working out where things stand.
- **Bloated conversations.** Claude rereads the whole conversation before every reply, so a long one costs more each time and gets muddled. PersiAlgo tells you when to start fresh, and nothing important is lost when you do.
- **What compacting throws away.** When a conversation fills up, Claude Code compacts it: it writes its own summary of what came before, and details you needed can go missing. With PersiAlgo you start fresh at a good moment instead, and what carries over was written down on purpose, where you can read it and fix it. If compacting happens anyway, Claude reads the notebook again with your next message.
- **Reading too much.** Claude starts from a few small files and opens anything else only when your question needs it. It searches the diary instead of reading it whole.
- **Conversations out of step.** Several conversations open on one project share one notebook, take turns updating it and see each other's latest work, so they all stay on the same page.

It weighs both sides: a few tokens are worth spending when they save you explaining something again, and nothing is loaded just in case.

### How is this different from Claude's own memory?

Claude already remembers some things. PersiAlgo does a different job, and it works alongside the others. You don't need to turn anything off.

| | Claude app memory (Chat) | Claude Code's own memory | PersiAlgo |
|---|---|---|---|
| **Made for** | Chatting in the Claude app | Claude Code, across all your projects | Claude Code, one project at a time |
| **What it keeps** | Topics about you: your role, your preferences, your ongoing work | Rules you write for Claude (CLAUDE.md), and notes Claude keeps about you and your projects | Where this project stands right now, the decisions and why, what went wrong, and a word-for-word diary of every exchange |
| **Where it's kept** | In your Claude account | CLAUDE.md sits in your project. Claude's own notes sit in a hidden folder in your home folder | A `persi` folder inside your project, next to your work |
| **A fresh conversation starts with** | What it remembers about you | Your rules and Claude's notes | The project's current state, plus your last three exchanges |
| **Tells you when to start fresh** | ❌ No | ❌ No | ✅ Yes |
| **Improves itself** | ❌ No | ❌ No | ✅ It suggests changes to itself, and you approve each one |

In short: Claude's memory is about **you**. PersiAlgo is about **the project**: where it stands today, what was decided and what comes next.

### And how is it different from other memory tools?

People have come up with many ways to give AI assistants a memory. Most fit one of four kinds.

<details>
<summary><b>Compare the four kinds</b></summary>

| Kind | Examples | How it works | Compared with PersiAlgo |
|---|---|---|---|
| **Rules files you write** | CLAUDE.md, AGENTS.md, Cursor rules | A text file of instructions the assistant reads at the start | Great for lasting rules like "always reply in British English". It doesn't keep track of where your work stands, unless you rewrite it yourself. PersiAlgo adds one line to CLAUDE.md and keeps the changing part in `persi` |
| **Notebook files you ask it to update** | Cline's Memory Bank | A handful of text files. You say "update memory bank" when you want them refreshed | PersiAlgo's closest relative: plain files you can read. The difference: PersiAlgo updates its notebook as you go without being asked, keeps the diary by itself, and tells you when to start fresh |
| **Notes the assistant keeps by itself** | Claude Code's auto memory | The assistant decides what to save, in a hidden folder outside your project | No upkeep at all, but out of sight. PersiAlgo's notebook sits in the project, where you can see it, edit it and take it with you |
| **Memory databases** | The claude-mem plugin. For developers building apps: Mem0, Zep, Letta | Captures what happens into a database and brings back the relevant pieces later | Powerful and automatic, but you can't just open it and fix a line, and some need extra software running in the background. PersiAlgo is plain text files and nothing else |

</details>

What sets PersiAlgo apart is the combination: a notebook you can read, kept up to date for you, that loads only what's relevant, tells you when to start fresh, and gets better with your approval.

**Can I use it with the others?** Rules files and Claude's own memory: yes, PersiAlgo is built to sit alongside them. It tells Claude to keep project notes in `persi` and facts about you in Claude's own memory, so nothing is saved twice. Another memory plugin is possible, but then two systems load notes at the start of every conversation, which means more reading for Claude and possibly the same note in two places. Try one at a time. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### Is it safe? What does it cost?
- 🔒 **Your notebook stays on your computer.** It's plain text files in your project folder. Open them, read them, edit them.
- 📵 **PersiAlgo never sends anything anywhere by itself.** The only thing that can leave your computer is an improvement idea you choose to share. You see the exact text first, and nothing goes without your yes.
- 🆓 **It's free and open source** (AGPL license). You need Claude Code, which comes with paid Claude plans (Pro and up). The free plan doesn't include it.
- 🪶 **It's light.** At the start of each conversation, Claude reads at most 10,000 characters of notebook, about three pages. Keeping the diary costs nothing, because PersiAlgo writes it without asking Claude to.
- ↩️ **It's easy to undo.** Delete the `persi` folder and the project is back to normal.

<p align="right"><a href="#readme-top">↑ Back to top</a></p>

---

## Try it in 5 minutes

### What you need
- The **Claude desktop app** for Mac or Windows ([download](https://claude.com/download)), signed in.
- A **paid Claude plan** (Pro or higher). Claude Code isn't part of the free plan.
- The **Code** tab in that app. That's Claude Code: the part of Claude that works with the files in a folder on your computer.

> [!NOTE]
> **Claude Code only.** PersiAlgo is a Claude Code plugin, so it works in the Code tab of the Claude desktop app and in Claude Code in a terminal. It doesn't work in the app's Chat or on claude.ai, which don't run Claude Code plugins.

### 1. Install it (once)
1. In the Code tab, click **+** next to the message box, then **Plugins**.
2. Choose **Add marketplace** and type `kuialek/persialgo`. (A marketplace is a list of plugins; this one holds PersiAlgo.)
3. Install the **persialgo** plugin.

> [!IMPORTANT]
> **Install it for yourself.** Press **Install** itself, or choose **Install for me** from its menu, so PersiAlgo is there in all your projects. The other two choices, **Install for project (shared)** and **Install for project (personal)**, put PersiAlgo in one folder only, and the Turn on bar never shows up anywhere else.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

You can skip the other plugin, **appbuildalgo**, for now ([what it is](#add-on-appbuildalgo)).

<details><summary>Using Claude Code in a terminal instead?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### 2. Make a practice project
A project is just a folder. Make an empty folder, for example `trip-planner` in your Documents. Then start a new session in the Code tab: click the project folder control, next to the environment selector, and pick your folder. (Pick it there in the app. Typing a folder's path into a terminal doesn't open it.) Pick `trip-planner` itself, not Documents: [why it matters](#open-the-projects-own-folder).

### 3. Turn PersiAlgo on
A bar above the message box says **PersiAlgo isn't on in this project**. Press **Turn on**.

> [!TIP]
> **If nothing happens:** type `/persialgo:init` and press Enter. (This happened in version 0.2.0 and is fixed in 0.2.1.)

Claude asks whether you want the **Lite** or **Obsidian** edition. Say Lite ([what's the difference?](#lite-or-obsidian)). Then it asks up to three short questions: what the project is, what you're doing now, and anything it should never do. One sentence each is plenty.

### 4. Watch it remember
1. Tell Claude something, for example: *"I'm planning four days in Lisbon in May. Budget €800. I don't like museums."* Chat about it for a bit.
2. Type `/clear` and press Enter. This starts a fresh conversation: the old one is gone from Claude's view.
3. Ask: *"Where were we?"*

Claude answers from the notebook: Lisbon, May, €800, no museums. That's PersiAlgo working. 🎉

### What you'll see

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| Where | What it says | What it means |
|---|---|---|
| Above the message box | **PersiAlgo isn't on in this project** with two buttons, **Turn on** and **Not in this project** | PersiAlgo is installed but not on in this folder yet |
| Above the message box, before your first message | **PersiAlgo · 2 recent conversations here. Load at start:** with **Standard**, **All recent** and **None** | You have other conversations in this project. Standard loads a short list of them (and, after `/clear`, the end of the one you cleared); All recent loads their newest exchanges; None loads nothing. Ignore it and Standard applies |
| Below the message box | **PersiAlgo on · 3 since reset · 18% full** | It's on. The first number counts your exchanges since you last started fresh; the second says how full this conversation is |
| At the end of a reply | **↻ Good reset point: type /clear.** | A good moment to start a fresh conversation |
| At the end of a reply | **PersiAlgo proposal: … Approve?** | Claude has an idea for improving PersiAlgo itself. Say yes or no |
| In your project folder | A new **persi** folder | The notebook ([what's inside](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ Back to top</a></p>

---

## Everyday use

### The rhythm
1. **Open your project's folder** in the Code tab and chat as usual.
2. **When Claude says ↻ Good reset point, type `/clear`.** Claude says it when a task is done, when you change topics, or when the conversation has run long (PersiAlgo reminds it after 12 exchanges, or once the conversation is half full). Nothing important is lost.
3. **Come back any time,** tomorrow or next month, and ask *"Where were we?"*

Keep one folder per project. Each one gets its own notebook.

### Open the project's own folder
PersiAlgo works in the folder your session was opened in, and keeps the notebook (`persi`) right inside it. So always open the project's own folder, for example `~/Documents/trip-planner`:

```
~/Documents/              ✗ not the folder above it
└── trip-planner/         ✓ open this one
    ├── persi/            ← the notebook lives here
    └── photos/           ✗ not a folder inside it
```

- **Not the folder above it** (`~/Documents`). PersiAlgo would keep one notebook for everything in Documents, mixing your projects, and it wouldn't see the notebook inside `trip-planner`.
- **Not a folder inside it** (`~/Documents/trip-planner/photos`). PersiAlgo looks for the notebook in `photos`, doesn't find it, and offers to turn on there, which would start a second notebook. If you see **PersiAlgo isn't on in this project** in a folder where you know it's on, you've probably opened the wrong folder.

You can have several conversations open in one project at once. Each keeps its own diary and count, and they share the notebook: they take turns changing `state.md`, and Claude is told when another conversation changed it.

### Commands
You don't have to memorize these. Apart from `/clear` and `/persialgo:scout`, you can also ask in plain words, like *"turn PersiAlgo on here"* or *"send that idea to the PersiAlgo project"*.

| Type this | What it does | When to use it | Who can start it |
|---|---|---|---|
| **Turn on** button, or `/persialgo:init` | Creates the `persi` notebook in this folder and asks a few questions to fill it in | Once per project | You, or Claude when you ask |
| **Not in this project** button | Hides the Turn on bar in this folder for good | For folders that don't need a notebook. You can still type `/persialgo:init` there later | You |
| `/clear` | Starts a fresh conversation. The notebook stays | When Claude says ↻ Good reset point, or when you switch to something new | **Only you** |
| `/persialgo:improve` | Turns what went wrong into suggestions for improving PersiAlgo, or carries out one you approved | After you say yes to a **PersiAlgo proposal**, or now and then to review what went wrong | You, or Claude when you say yes |
| `/persialgo:share` | Sends one improvement idea to the PersiAlgo project on GitHub, after a privacy check and your yes ([details](#2-share-ideas-back)) | When you'd like everyone's PersiAlgo to get better too | You, or Claude when you say yes |
| `/persialgo:scout` | Searches the web for what's new in AI tools and talks through how PersiAlgo could use it. It only suggests; it never changes anything | Now and then, say once a month | **Only you**: type it yourself |
| `/appbuildalgo:build` *what to build* | Builds a feature step by step, with checks along the way ([add-on](#add-on-appbuildalgo)) | Bigger building jobs, if you installed the add-on | You, or Claude when you ask |

### What's in the persi folder
| File | What it is | Can you edit it? |
|---|---|---|
| `state.md` | One page: what the project is, what's happening now, what's next, open questions, things to avoid. Claude updates it as work moves on | Yes. If something's wrong, fix it, or tell Claude |
| `CONTEXT-MAP.md` | Signposts for Claude: "when we talk about X, look at Y". Claude opens a file only when its signpost matches, so it doesn't read everything every time | Yes. Or say *"add a signpost: when we talk about the budget, look at budget.md"* |
| `decisions.md` | A diary of decisions and why they were made. Only ever added to | Add if you like; don't rewrite old lines |
| `friction-log.md` | Things that went wrong, such as Claude misunderstanding or redoing work. PersiAlgo learns from it | Add if you like |
| `thread.md` | The newest three exchanges across your conversations here, written automatically | Leave it: PersiAlgo writes it |
| `log/` | A word-for-word diary of every exchange, one file per conversation and day | Leave it: PersiAlgo writes it |
| `settings.json` | How much PersiAlgo loads at the start of each conversation (`limits`, in characters, 500 to 30,000), and what it loads of your other conversations (`recentAtStart`: `auto`, `all` or `none`). Higher limits cost more tokens in every conversation | Yes. Projects started before 0.2.2 don't have it: copy it from the template, or ask Claude |
| `PRIVATE.md` | Optional. If it exists, PersiAlgo never offers to share anything from this project | Create or delete it |
| `OBSIDIAN.md` | Optional. Switches on the Obsidian edition | Create or delete it |

### Lite or Obsidian?
- **Lite** (the default): plain text files. They open in any app, and GitHub shows them nicely.
- **Obsidian**: the same files, plus a mind map of your signposts (`persi/map.canvas`) for the [Obsidian](https://obsidian.md) note-taking app. PersiAlgo redraws it after every reply. To switch, add or delete `persi/OBSIDIAN.md`.

Both editions use the same notebook, so every improvement helps both.

### Private projects
- PersiAlgo itself never sends your notebook anywhere.
- If your project is in git and you push it somewhere, `state.md`, `decisions.md` and the other notebook pages go with it, because they're part of the project. The word-for-word diary (`log/`, `thread.md`) stays on your computer by default.
- Never want to be asked about sharing from a project? Answer **Never from this project** when asked, or create `persi/PRIVATE.md`.

### Add-on: appBuildAlgo
For building apps or code. You describe what you want, and four helpers take turns:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 Critic<br/>checks the plan,<br/>asks you anything unclear"] --> B["🔨 Builder<br/>builds it"]
    B --> V["🧪 Verifier<br/>tests it"]
    V -- "fails (up to 3 rounds)" --> B
    V -- "passes" --> D["📝 Documenter<br/>writes up what was done"]
```

Before risky steps it asks you, using a list you control in `persi/APPROVALS.md`. It needs PersiAlgo turned on in the project. Install **appbuildalgo** from the same marketplace, then type `/appbuildalgo:build` and say what you want built.

### Turning it off
- **In one project:** delete or rename the `persi` folder. PersiAlgo also added one line to `CLAUDE.md` pointing at the notebook; you can delete that line too.
- **Everywhere:** click **+** → **Plugins** → **Manage plugins**, find persialgo and remove it. The app asks **Remove plugin?** before it uninstalls anything. Removing the **persialgo** marketplace does the same in one step, because removing a marketplace also uninstalls its plugins. In a terminal: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### If something seems off
- **Turn on did nothing:** type `/persialgo:init` and press Enter. Updating PersiAlgo to 0.2.1 or later fixes the button.
- **No "PersiAlgo on" line under the message box:** it only shows in folders where PersiAlgo is on. Type `/clear` and look again after Claude's next reply.
- **PersiAlgo doesn't show up in my other projects:** it was probably installed for one project only. Remove it, then install it again with **Install** or **Install for me**.
- **Claude seems to have forgotten something:** ask *"What does persi/state.md say?"* If Claude answers without opening the file, PersiAlgo is working and the page is just out of date. Say *"update state.md with where we are"*.
- **Still stuck:** ask Claude *"Is PersiAlgo loaded in this conversation?"* It can see whether PersiAlgo's notebook arrived.

<p align="right"><a href="#readme-top">↑ Back to top</a></p>

---

## Make it yours

There are three steps, and you can stop at any of them.

### 1. Shape it as you go (no setup)
- **Answer proposals.** Every **PersiAlgo proposal: … Approve?** comes from something that went wrong for you. If you say yes, Claude runs `/persialgo:improve`. The installed PersiAlgo is replaced on every update, so it can't change itself. Instead, Claude offers to send the idea to the project (step 2). Once you have your own copy (step 3), a yes changes your copy directly.
- **Add signposts** to `CONTEXT-MAP.md` for the files you keep coming back to.
- **Run `/persialgo:scout`** now and then to hear what's new in AI tools that could help.

### 2. Share ideas back
When you approve a proposal, PersiAlgo can send it to the project as a public idea (a GitHub "issue") that anyone can read. That way every copy helps improve PersiAlgo.
- Claude asks first, and shows you the exact text before anything goes. Each yes covers one idea.
- The text describes the problem in general terms only. A built-in check catches file paths, project and people's names, email addresses, links and keys, and they're taken out before you're asked.
- You send it yourself: Claude gives you a link to a filled-in GitHub page, and nothing is sent until you press **Submit**. You need a free GitHub account. (If you use GitHub's command-line tool, Claude can send it for you after your yes.)

### 3. Get your own copy
Your own copy means a yes to a proposal changes your PersiAlgo right away, you decide what goes in, and you can share your version with others.

**Why a copy on your computer, not just on GitHub:** when you install a plugin, the app keeps its own copy and replaces it on every update, so PersiAlgo can't change that copy. To improve itself, PersiAlgo needs a copy that the app loads straight from a folder of yours. Your fork on GitHub is where that copy is backed up and shared.

> [!NOTE]
> **The license in plain words:** you may use PersiAlgo, change it and share it. If you share a changed version, share it under the same license (AGPL-3.0-or-later), with its source. If you run a changed version for other people over a network, for example inside an online service, offer them its source too.

**You'll need** a free GitHub account.

1. **Make your copy on GitHub.** Open [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) and press **Fork**. You now have `github.com/YOUR-NAME/persialgo`.
2. **Let Claude set it up.** Open the Code tab in any folder and say:
   > *I forked PersiAlgo to github.com/YOUR-NAME/persialgo. Download it to a folder called persialgo in my home folder, and set things up so the Claude app loads my copy instead of the installed one. Explain each step before you do it.*

   Claude will download your copy and link its plugin folder into `~/.claude/skills/`, where the app picks up personal plugins in every new session. It will also uninstall the installed PersiAlgo: while that one is installed, it takes priority and your copy is ignored. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **Check it worked.** Start a new conversation and ask *"Which copy of PersiAlgo is loaded?"* Claude can see the folder it's loaded from. Changes to your copy apply from your next new conversation.

**From then on:**
- When you say yes to a proposal, Claude changes your copy and saves it as a step you can undo. Your next conversation uses the new version.
- To keep your changes on GitHub, say *"push my PersiAlgo changes to my fork"*.
- To offer a change to the original project, say *"open a pull request for that change"*. The same privacy rules as sharing apply.
- To get the latest from the original, say *"bring in the latest changes from kuialek/persialgo and tell me what changed"*.

<details>
<summary><b>Sharing your version with others</b></summary>

They add `YOUR-NAME/persialgo` as a marketplace and install **persialgo** from it, just like in [Install](#1-install-it-once). In a terminal, that's one line: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

If they already have PersiAlgo, they first remove the **persialgo** marketplace, as in [Turning it off](#turning-it-off) (or `/plugin marketplace remove persialgo` in a terminal). Your marketplace has the same name as the original, and Claude Code won't add a second marketplace under a name that's already taken. Removing it uninstalls PersiAlgo, but their projects keep their `persi` folders, so their notes stay. To go back to the original later, they do the same with `kuialek/persialgo`.

Every change needs a new version number, or people who installed your version won't get it. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ Back to top</a></p>

---

## For developers

### Layout
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
How it works, and the north star every change is judged by: [ARCHITECTURE.md](plugins/persialgo/ARCHITECTURE.md). What Claude is told every turn: [PROTOCOL.md](plugins/persialgo/PROTOCOL.md). Rules self-improvement can never touch: [SAFETY.md](plugins/persialgo/SAFETY.md).

### Run from a clone
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` is a terminal flag for one session only. In the desktop app, link the plugin folder into `~/.claude/skills/` instead: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. It loads as `persialgo@skills-dir` in every new session, in the app and the terminal alike. Either way, uninstall the marketplace copy first: an installed plugin with the same name takes priority, and the other copy is skipped. In a clone, `/persialgo:improve` turns approved proposals into commits with a CHANGELOG entry and a patch version bump.

### Tests
```bash
claude plugin test plugins/persialgo
```

### Releasing
`plugin.json` sets a version, which pins installed copies to it: a change reaches users only when the version goes up. Third-party marketplaces don't auto-update by default, so users update it themselves (in the app's Plugins screen, or `claude plugin update persialgo@persialgo`), then run `/reload-plugins` or restart.

### Project memory layout
<details>
<summary>What each file in <code>persi/</code> does, and which are git-ignored</summary>

```
persi/
  state.md          where things stand (always loaded)
  CONTEXT-MAP.md    gates: if X → open Y (always loaded)
  thread.md         newest 3 exchanges across conversations (written by the mod, git-ignored)
  settings.json     limits for what loads at start, and recentAtStart (auto | all | none)
  decisions.md      append-only
  friction-log.md   append-only, fuel for improvement
  log/              full history, one file per conversation and day (written by the mod, git-ignored)
  .runtime/         one file per conversation (count, newest exchanges) and the state.md lock (git-ignored)
  OBSIDIAN.md       optional switch: Obsidian edition (map.canvas, git-ignored)
  PRIVATE.md        optional switch: never offer to share from this project
```
</details>

### Troubleshooting (technical)
- Since v0.2 PersiAlgo runs inside Claude Code as a mod and needs no Node.js, so a "node not found" error can't come from it.
- In a terminal session, `/context` after `/clear` shows how small the reloaded memory is, and `claude --debug` logs any PersiAlgo hook that failed.

### Translations
The English README is the reference. The translations in [`i18n/`](i18n) follow its sections one for one, and keep commands, file names and links exactly as they are here. They may lag behind it: when they disagree, the English is right. Spotted a mistake in your language? Open an issue or a pull request.

Where each translation stands, and how to check or update one: [i18n/README.md](i18n/README.md).

### Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md). Contributions come in under the same license, each pull request names the friction it fixes, new behaviour is judged by the north star (lose nothing that matters, load nothing that doesn't), and nothing may work against it, and issues are the public proposals list.

## License
AGPL-3.0-or-later (GNU Affero General Public License, version 3 or any later version). See [LICENSE](LICENSE). Versions up to 0.2.2 were released under GPL-3.0-or-later, and stay under it.

<p align="right"><a href="#readme-top">↑ Back to top</a></p>
