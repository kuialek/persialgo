<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude dey forget. PersiAlgo dey give am notebook.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Low confidence, needs a native check](https://img.shields.io/badge/translation-low_confidence-c0392b)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · **Naijá** · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!WARNING]
> ⚠️ **We no too sure: person wey sabi Naijá well need check am.** Di AI no too sure for dis language like for di oda ones, so expect more mistake. For anything wey important, use di English version until person wey sabi Naijá well don check am.
>
> We translate dis one from di English README with AI help. Di buttons and di messages wey you go see for screen still dey for English, as dem go show you. Di English version na di main one, and e fit dey newer pass dis one. Dem translate am for PersiAlgo 0.2.3.

Long conversation with Claude dey slow and e dey scatter, and new conversation go start from zero. PersiAlgo dey keep small notebook for every project, inside one folder for your computer: wetin you dey work on, wetin you don decide, wetin go happen next. Every new conversation go first read am. So you fit start fresh as many times as you want, and you no go ever need explain everything again.

Everything for PersiAlgo dey follow one rule: **no lose anything wey matter, no load anything wey no matter.** Every word wey Claude read dey cost time and tokens, and so so every minute wey you spend to dey explain things again. PersiAlgo dey make your work continue from one conversation reach di next one, and e dey keep dem together when plenty dey open at di same time, while Claude dey read as small as e fit. ([Wetin e dey save you](#what-it-saves-you))

E still dey notice wetin go wrong, and e dey suggest how e fit take improve imsef. Nothing go change if you no talk yes.

> [!NOTE]
> Version 0.2, we still dey test am. Expect changes.

**Where you wan start from?**
- 👀 [I just dey curious: wetin be dis?](#what-it-does)
- ⏱️ [I wan try am (like 5 minutes)](#try-it-in-5-minutes)
- 🗂️ [I dey use am for my projects](#everyday-use)
- 🍴 [I want my own version of PersiAlgo](#make-it-yours)
- 🛠️ [I be developer](#for-developers)

---

## <a name="what-it-does"></a>Wetin e dey do

<table>
<tr>
<th width="50%">Without PersiAlgo</th>
<th width="50%">With PersiAlgo</th>
</tr>
<tr>
<td valign="top">You work with Claude on one tin for one hour. Di conversation come long, Claude begin lose track, and every reply dey cost more because Claude dey read di whole conversation again every time. You start new conversation, and Claude no know wetin you dey do at all.</td>
<td valign="top">As you dey work, Claude dey keep one-page summary of where things dey, plus diary of decisions. When one work finish, Claude go talk <b>"↻ Good reset point"</b>. You start new conversation, and Claude go continue from where you stop, because e dey start from di notebook, no be from di old conversation.</td>
</tr>
</table>

### <a name="how-it-works"></a>How e dey work

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 You dey chat with Claude"] --> B["📓 Claude dey update di notebook<br/>as una dey go"]
    B --> C{"Di work don finish, or<br/>di conversation don too long?"}
    C -- "never" --> A
    C -- "yes" --> D["↻ Good reset point:<br/>you type /clear"]
    D --> E["✨ New conversation go read<br/>di notebook and your last<br/>three exchanges"]
    E --> A
```

### <a name="what-it-saves-you"></a>Wetin e dey save you
- **Explaining again.** New conversation dey start from di notebook, so you no go tell di project story again, and Claude no go waste im first replies to dey find out where things dey.
- **Conversation wey don swell.** Claude dey read di whole conversation again before every reply, so long one dey cost more every time and e dey scatter. PersiAlgo go tell you when to start fresh, and nothing important go loss when you do am.
- **Wetin compacting dey throw away.** When conversation full, Claude Code go compact am: e go write im own summary of wetin don happen before, and details wey you need fit loss. With PersiAlgo, you go start fresh for correct time instead, and wetin carry over na wetin dem write down on purpose, where you fit read am and fix am. If compacting still happen, Claude go read di notebook again with your next message.
- **Reading too much.** Claude dey start from few small files and e go open any other tin only when your question need am. E dey search di diary instead to read all of am.
- **Conversations wey no dey together.** Plenty conversations wey dey open for one project dey share one notebook, dem dey take turn update am and dem dey see each other latest work, so all of dem dey on di same page.

E dey weigh both sides: e worth am to spend small tokens if dem go save you from explaining something again, and nothing dey load "just in case".

### <a name="how-is-this-different-from-claudes-own-memory"></a>How dis one take different from Claude own memory?

Claude don already dey remember some things. PersiAlgo dey do different work, and e dey work side by side with di others. You no need to off anything.

|  | Claude app memory (Chat) | Claude Code own memory | PersiAlgo |
|---|---|---|---|
| **Dem make am for** | To chat for di Claude app | Claude Code, for all your projects | Claude Code, one project at a time |
| **Wetin e dey keep** | Topics about you: your role, wetin you like, di work wey you dey do now | Rules wey you write for Claude (CLAUDE.md), and notes wey Claude dey keep about you and your projects | Where dis project dey right now, di decisions and why, wetin go wrong, and word-for-word diary of every exchange |
| **Where dem dey keep am** | For your Claude account | CLAUDE.md dey inside your project. Claude own notes dey inside one hidden folder for your home folder | One `persi` folder inside your project, near your work |
| **New conversation dey start with** | Wetin e remember about you | Your rules and Claude notes | Where di project dey now, plus your last three exchanges |
| **E dey tell you when to start fresh** | ❌ No | ❌ No | ✅ Yes |
| **E dey improve imsef** | ❌ No | ❌ No | ✅ E dey suggest changes to imsef, and you go approve each one |

For short: Claude memory na about **you**. PersiAlgo na about **di project**: where e dey today, wetin dem don decide and wetin dey come next.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>And how e take different from other memory tools?

People don find plenty ways to give AI assistants memory. Most of dem dey inside one of four kinds.

<details>
<summary><b>Compare di four kinds</b></summary>

| Kind | Examples | How e dey work | Compare am with PersiAlgo |
|---|---|---|---|
| **Rules files wey you write** | CLAUDE.md, AGENTS.md, Cursor rules | One text file of instructions wey di assistant dey read for di start | E good well well for rules wey go last, like "always reply in British English". E no dey track where your work reach, unless you rewrite am yoursef. PersiAlgo dey add one line to CLAUDE.md and e dey keep di part wey dey change inside `persi` |
| **Notebook files wey you go ask am to update** | Cline Memory Bank | Small text files. You go talk "update memory bank" when you want make dem refresh | PersiAlgo closest relative: plain files wey you fit read. Di difference: PersiAlgo dey update im notebook as you dey go without anybody ask am, e dey keep di diary by imsef, and e dey tell you when to start fresh |
| **Notes wey di assistant dey keep by imsef** | Claude Code auto memory | Di assistant go decide wetin to save, inside one hidden folder outside your project | E no need any maintenance, but you no go see am. PersiAlgo notebook dey inside di project, where you fit see am, edit am and carry am go |
| **Memory databases** | Di claude-mem plugin. For developers wey dey build apps: Mem0, Zep, Letta | E dey capture wetin happen inside database and e go bring back di parts wey matter later | E get power and e dey work by imsef, but you no fit just open am and fix one line, and some of dem need extra software wey go dey run for background. PersiAlgo na plain text files and nothing else |

</details>

Wetin make PersiAlgo different na di combination: notebook wey you fit read, wey dem dey keep up to date for you, wey dey load only wetin matter, wey dey tell you when to start fresh, and wey dey better with your approval.

**I fit use am with di others?** Rules files and Claude own memory: yes, dem build PersiAlgo to dey work side by side with dem. E dey tell Claude to keep project notes inside `persi` and facts about you inside Claude own memory, so nothing go save two times. Another memory plugin fit work, but den two systems go dey load notes for di start of every conversation, wey mean more reading for Claude and maybe di same note for two places. Try one at a time. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>E safe? How much e cost?
- 🔒 **Your notebook dey stay for your computer.** Na plain text files inside your project folder. Open dem, read dem, edit dem.
- 📵 **PersiAlgo no dey ever send anything anywhere by imsef.** Di only tin wey fit comot from your computer na improvement idea wey you choose to share. You go first see di exact text, and nothing go comot if you no talk yes.
- 🆓 **E free and na open source** (AGPL license). You need Claude Code, wey dey come with di paid Claude plans (Pro and above). Di free plan no get am.
- 🪶 **E light.** For di start of every conversation, Claude dey read 10,000 characters of notebook at most, like three pages. To keep di diary no cost anything, because PersiAlgo dey write am without asking Claude.
- ↩️ **E easy to undo.** Delete di `persi` folder and di project go go back to normal.

<p align="right"><a href="#readme-top">↑ Go back up</a></p>

---

## <a name="try-it-in-5-minutes"></a>Try am for 5 minutes

### <a name="what-you-need"></a>Wetin you need
- Di **Claude desktop app** for Mac or Windows ([download](https://claude.com/download)), with you don sign in.
- One **paid Claude plan** (Pro or higher). Claude Code no dey inside di free plan.
- Di **Code** tab for dat app. Na im be Claude Code: di part of Claude wey dey work with di files inside one folder for your computer.

> [!NOTE]
> **Na only Claude Code.** PersiAlgo na Claude Code plugin, so e dey work for di Code tab of di Claude desktop app and for Claude Code inside terminal. E no dey work for di app Chat or for claude.ai, because dem no dey run Claude Code plugins.

### <a name="1-install-it-once"></a>1. Install am (one time)
1. For di Code tab, click **+** near di message box, den **Plugins**.
2. Choose **Add marketplace** and type `kuialek/persialgo`. (Marketplace na list of plugins; dis one get PersiAlgo.)
3. Install di **persialgo** plugin.

> [!IMPORTANT]
> **Install am for yoursef.** Press **Install** straight, or choose **Install for me** from im menu, so PersiAlgo go dey all your projects. Di other two choices, **Install for project (shared)** and **Install for project (personal)**, dey put PersiAlgo for only one folder, and di Turn on bar no go show anywhere else.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

You fit skip di other plugin, **appbuildalgo**, for now ([wetin e be](#add-on-appbuildalgo)).

<details><summary>You dey use Claude Code for terminal instead?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. Make one practice project
Project na just folder. Make one empty folder, like `trip-planner` inside your Documents. Den start new session for di Code tab: click di project folder control, near di environment selector, and pick your folder. (Pick am there for di app. If you type folder path inside terminal, e no go open am.) Pick `trip-planner` itsef, no be Documents: [why e matter](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>3. On PersiAlgo
One bar wey dey above di message box go talk **PersiAlgo isn't on in this project**. Press **Turn on**.

> [!TIP]
> **If nothing happen:** type `/persialgo:init` and press Enter. (Dis one happen for version 0.2.0 and dem don fix am for 0.2.1.)

Claude go ask whether you want di **Lite** or **Obsidian** edition. Talk Lite ([wetin be di difference?](#lite-or-obsidian)). Den e go ask up to three short questions: wetin di project be, wetin you dey do now, and anything wey e no suppose ever do. One sentence for each one dey enough.

### <a name="4-watch-it-remember"></a>4. Watch am remember
1. Tell Claude something, like: *"I dey plan four days for Lisbon for May. Budget na €800. I no like museums."* Chat about am small.
2. Type `/clear` and press Enter. Dis one go start new conversation: di old one don comot from Claude eye.
3. Ask: *"Where we reach?"*

Claude go answer from di notebook: Lisbon, May, €800, no museums. Na PersiAlgo dey work be dat. 🎉

### <a name="what-youll-see"></a>Wetin you go see

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| Where | Wetin e talk | Wetin e mean |
|---|---|---|
| Above di message box | **PersiAlgo isn't on in this project** with two buttons, **Turn on** and **Not in this project** | PersiAlgo don install but e never on for dis folder |
| Above di message box, before your first message | **PersiAlgo · 2 recent conversations here. Load at start:** with **Standard**, **All recent** and **None** | You get other conversations for dis project. Standard dey load short list of dem (and, after `/clear`, di end of di one wey you clear); All recent dey load dia newest exchanges; None no dey load anything. If you ignore am, Standard go apply |
| Below di message box | **PersiAlgo on · 3 since reset · 18% full** | E don on. Di first number dey count your exchanges since di last time wey you start fresh; di second one dey show how full dis conversation don full |
| For di end of one reply | **↻ Good reset point: type /clear.** | Good time to start new conversation |
| For di end of one reply | **PersiAlgo proposal: … Approve?** | Claude get idea to improve PersiAlgo itsef. Talk yes or no |
| Inside your project folder | New **persi** folder | Di notebook ([wetin dey inside](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ Go back up</a></p>

---

## <a name="everyday-use"></a>Everyday use

### <a name="the-rhythm"></a>Di rhythm
1. **Open your project folder** for di Code tab and chat as you dey do before.
2. **When Claude talk ↻ Good reset point, type `/clear`.** Claude dey talk am when one work finish, when you change topic, or when di conversation don long (PersiAlgo dey remind am after 12 exchanges, or once di conversation don full reach half). Nothing important go loss.
3. **Come back anytime,** tomorrow or next month, and ask *"Where we reach?"*

Keep one folder for each project. Each one go get im own notebook.

### <a name="open-the-projects-own-folder"></a>Open di project own folder
PersiAlgo dey work for di folder wey your session open with, and e dey keep di notebook (`persi`) right inside am. So always open di project own folder, like `~/Documents/trip-planner`:

```
~/Documents/              ✗ no be di folder wey dey above
└── trip-planner/         ✓ open dis one
    ├── persi/            ← di notebook dey here
    └── photos/           ✗ no be folder wey dey inside
```

- **No be di folder wey dey above** (`~/Documents`). PersiAlgo go keep one notebook for everything wey dey Documents, e go mix your projects together, and e no go see di notebook wey dey inside `trip-planner`.
- **No be folder wey dey inside** (`~/Documents/trip-planner/photos`). PersiAlgo go look for di notebook inside `photos`, e no go see am, and e go offer to on for there, wey go start second notebook. If you see **PersiAlgo isn't on in this project** for folder wey you know say e don on, e be like say you open di wrong folder.

You fit get plenty conversations open for one project at di same time. Each one dey keep im own diary and count, and dem dey share di notebook: dem dey take turn change `state.md`, and dem go tell Claude when another conversation change am.

### <a name="commands"></a>Commands
You no need to memorize dem. Apart from `/clear` and `/persialgo:scout`, you fit also ask with plain words, like *"on PersiAlgo for here"* or *"send dat idea go di PersiAlgo project"*.

| Type dis | Wetin e dey do | When to use am | Who fit start am |
|---|---|---|---|
| **Turn on** button, or `/persialgo:init` | E dey create di `persi` notebook for dis folder and e dey ask few questions to fill am | One time for each project | You, or Claude when you ask |
| **Not in this project** button | E dey hide di Turn on bar for dis folder forever | For folders wey no need notebook. You fit still type `/persialgo:init` there later | You |
| `/clear` | E dey start new conversation. Di notebook dey remain | When Claude talk ↻ Good reset point, or when you switch go another tin | **Na only you** |
| `/persialgo:improve` | E dey turn wetin go wrong into suggestions to improve PersiAlgo, or e go carry out di one wey you approve | After you talk yes to **PersiAlgo proposal**, or once in a while to check wetin go wrong | You, or Claude when you talk yes |
| `/persialgo:share` | E dey send one improvement idea go di PersiAlgo project for GitHub, after privacy check and your yes ([details](#2-share-ideas-back)) | When you want make everybody PersiAlgo better too | You, or Claude when you talk yes |
| `/persialgo:scout` | E dey search di web for wetin new for AI tools and e go talk with you about how PersiAlgo fit use am. E dey only suggest; e no dey ever change anything | Once in a while, like once every month | **Na only you**: type am yoursef |
| `/appbuildalgo:build` *wetin to build* | E dey build one feature step by step, with checks along di way ([add-on](#add-on-appbuildalgo)) | Bigger building work, if you don install di add-on | You, or Claude when you ask |

### <a name="whats-in-the-persi-folder"></a>Wetin dey inside di persi folder
| File | Wetin e be | You fit edit am? |
|---|---|---|
| `state.md` | One page: wetin di project be, wetin dey happen now, wetin go happen next, open questions, things to avoid. Claude dey update am as di work dey move | Yes. If something no correct, fix am, or tell Claude |
| `CONTEXT-MAP.md` | Signposts for Claude: "when we talk about X, look Y". Claude dey open file only when im signpost match, so e no dey read everything every time | Yes. Or talk *"add signpost: when we talk about di budget, look budget.md"* |
| `decisions.md` | Diary of decisions and why dem make dem. Na only add dem dey add to am | Add if you like; no rewrite old lines |
| `friction-log.md` | Things wey go wrong, like when Claude no understand well or e redo work. PersiAlgo dey learn from am | Add if you like |
| `thread.md` | Di newest three exchanges across your conversations for here, dem dey write am automatically | Leave am: na PersiAlgo dey write am |
| `log/` | Word-for-word diary of every exchange, one file for each conversation and day | Leave am: na PersiAlgo dey write am |
| `settings.json` | How much PersiAlgo dey load for di start of every conversation (`limits`, for characters, 500 reach 30,000), and wetin e dey load from your other conversations (`recentAtStart`: `auto`, `all` or `none`). Higher limits dey cost more tokens for every conversation | Yes. Projects wey start before 0.2.2 no get am: copy am from di template, or ask Claude |
| `PRIVATE.md` | Optional. If e dey, PersiAlgo no go ever offer to share anything from dis project | Create am or delete am |
| `OBSIDIAN.md` | Optional. E dey on di Obsidian edition | Create am or delete am |

### <a name="lite-or-obsidian"></a>Lite or Obsidian?
- **Lite** (di default): plain text files. Dem dey open for any app, and GitHub dey show dem fine.
- **Obsidian**: di same files, plus mind map of your signposts (`persi/map.canvas`) for di [Obsidian](https://obsidian.md) note-taking app. PersiAlgo dey draw am again after every reply. To switch, add or delete `persi/OBSIDIAN.md`.

Both editions dey use di same notebook, so every improvement dey help both.

### <a name="private-projects"></a>Private projects
- PersiAlgo itsef no dey ever send your notebook anywhere.
- If your project dey for git and you push am somewhere, `state.md`, `decisions.md` and di other notebook pages go follow am, because dem be part of di project. Di word-for-word diary (`log/`, `thread.md`) dey stay for your computer by default.
- You no want make dem ever ask you about sharing from one project? Answer **Never from this project** when dem ask, or create `persi/PRIVATE.md`.

### <a name="add-on-appbuildalgo"></a>Add-on: appBuildAlgo
For building apps or code. You go describe wetin you want, and four helpers go take turn:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 Critic<br/>e dey check di plan,<br/>e dey ask you anything wey no clear"] --> B["🔨 Builder<br/>e dey build am"]
    B --> V["🧪 Verifier<br/>e dey test am"]
    V -- "e fail (up to 3 rounds)" --> B
    V -- "e pass" --> D["📝 Documenter<br/>e dey write wetin dem do"]
```

Before risky steps e go ask you, using one list wey you dey control for `persi/APPROVALS.md`. E need PersiAlgo to dey on for di project. Install **appbuildalgo** from di same marketplace, den type `/appbuildalgo:build` and talk wetin you want make dem build.

### <a name="turning-it-off"></a>How to off am
- **For one project:** delete or rename di `persi` folder. PersiAlgo also add one line to `CLAUDE.md` wey dey point to di notebook; you fit delete dat line too.
- **For everywhere:** click **+** → **Plugins** → **Manage plugins**, find persialgo and remove am. Di app go ask **Remove plugin?** before e uninstall anything. To remove di **persialgo** marketplace go do di same tin for one step, because to remove marketplace dey also uninstall im plugins. For terminal: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>If something no dey right
- **Turn on no do anything:** type `/persialgo:init` and press Enter. To update PersiAlgo to 0.2.1 or later dey fix di button.
- **No "PersiAlgo on" line under di message box:** e dey show only for folders where PersiAlgo don on. Type `/clear` and look again after Claude next reply.
- **PersiAlgo no dey show for my other projects:** dem probably install am for only one project. Remove am, den install am again with **Install** or **Install for me**.
- **E be like say Claude forget something:** ask *"Wetin persi/state.md talk?"* If Claude answer without opening di file, PersiAlgo dey work and di page just old. Talk *"update state.md with where we dey"*.
- **You still hook?** Ask Claude *"PersiAlgo dey loaded for dis conversation?"* E fit see whether PersiAlgo notebook don arrive.

<p align="right"><a href="#readme-top">↑ Go back up</a></p>

---

## <a name="make-it-yours"></a>Make am your own

Three steps dey, and you fit stop for any of dem.

### <a name="1-shape-it-as-you-go-no-setup"></a>1. Shape am as you dey go (no setup)
- **Answer proposals.** Every **PersiAlgo proposal: … Approve?** dey come from something wey go wrong for you. If you talk yes, Claude go run `/persialgo:improve`. Dem dey replace di installed PersiAlgo for every update, so e no fit change imsef. Instead, Claude go offer to send di idea go di project (step 2). Once you get your own copy (step 3), one yes go change your copy direct.
- **Add signposts** to `CONTEXT-MAP.md` for di files wey you dey always go back to.
- **Run `/persialgo:scout`** once in a while to hear wetin new for AI tools wey fit help.

### <a name="2-share-ideas-back"></a>2. Share ideas back
When you approve one proposal, PersiAlgo fit send am go di project as public idea (GitHub "issue") wey anybody fit read. Na so every copy dey help improve PersiAlgo.
- Claude go first ask, and e go show you di exact text before anything comot. Each yes na for one idea.
- Di text dey describe di problem only for general terms. One check wey dey inside dey catch file paths, project and people names, email addresses, links and keys, and dem go remove dem before dem ask you.
- Na you go send am yoursef: Claude go give you link to GitHub page wey dem don fill, and nothing go send until you press **Submit**. You need free GitHub account. (If you dey use GitHub command-line tool, Claude fit send am for you after your yes.)

### <a name="3-get-your-own-copy"></a>3. Get your own copy
Your own copy mean say yes to one proposal go change your PersiAlgo sharp sharp, na you go decide wetin enter, and you fit share your version with other people.

**Why copy for your computer, no be only for GitHub:** when you install plugin, di app dey keep im own copy and e dey replace am for every update, so PersiAlgo no fit change dat copy. To improve imsef, PersiAlgo need copy wey di app dey load straight from one folder wey be your own. Your fork for GitHub na where dem dey back up dat copy and share am.

> [!NOTE]
> **Di license for plain words:** you fit use PersiAlgo, change am and share am. If you share version wey you don change, share am under di same license (AGPL-3.0-or-later), with im source. If you run version wey you don change for other people over network, like inside online service, offer dem im source too.

**You go need** free GitHub account.

1. **Make your copy for GitHub.** Open [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) and press **Fork**. Now you get `github.com/YOUR-NAME/persialgo`.
2. **Make Claude set am up.** Open di Code tab for any folder and talk:
   > *I don fork PersiAlgo go github.com/YOUR-NAME/persialgo. Download am go one folder wey dem call persialgo for my home folder, and set things up so di Claude app go load my copy instead of di one wey dem install. Explain each step before you do am.*

   Claude go download your copy and link im plugin folder inside `~/.claude/skills/`, where di app dey pick personal plugins for every new session. E go also uninstall di installed PersiAlgo: as long as dat one dey installed, na im get priority and dem go ignore your copy. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **Check say e work.** Start new conversation and ask *"Which copy of PersiAlgo dey loaded?"* Claude fit see di folder where e load from. Changes to your copy go start from your next new conversation.

**From den go:**
- When you talk yes to one proposal, Claude go change your copy and save am as step wey you fit undo. Your next conversation go use di new version.
- To keep your changes for GitHub, talk *"push my PersiAlgo changes go my fork"*.
- To offer change to di original project, talk *"open pull request for dat change"*. Di same privacy rules as sharing dey apply.
- To get di latest from di original, talk *"bring di latest changes from kuialek/persialgo come and tell me wetin change"*.

<details>
<summary><b>To share your version with other people</b></summary>

Dem go add `YOUR-NAME/persialgo` as marketplace and install **persialgo** from am, just like for [Install am](#1-install-it-once). For terminal, na one line: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

If dem don already get PersiAlgo, dem go first remove di **persialgo** marketplace, as e dey for [How to off am](#turning-it-off) (or `/plugin marketplace remove persialgo` for terminal). Your marketplace get di same name as di original, and Claude Code no go add second marketplace with name wey somebody don already take. To remove am go uninstall PersiAlgo, but dia projects go keep dia `persi` folders, so dia notes go still dey. To go back to di original later, dem go do di same tin with `kuialek/persialgo`.

Every change need new version number, if not, people wey install your version no go get am. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ Go back up</a></p>

---

## <a name="for-developers"></a>For developers

### <a name="layout"></a>Layout
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
How e dey work, and di north star wey dem dey use judge every change: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). Wetin dem dey tell Claude every turn: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). Rules wey self-improvement no fit ever touch: [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>Run am from clone
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` na terminal flag for only one session. For di desktop app, link di plugin folder inside `~/.claude/skills/` instead: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. E dey load as `persialgo@skills-dir` for every new session, for di app and di terminal. Anyhow you do am, first uninstall di marketplace copy: installed plugin wey get di same name get priority, and dem go skip di other copy. Inside clone, `/persialgo:improve` dey turn approved proposals into commits with CHANGELOG entry and patch version bump.

### <a name="tests"></a>Tests
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>Releasing
`plugin.json` dey set version, wey dey pin installed copies to am: change go reach users only when di version go up. Third-party marketplaces no dey auto-update by default, so users go update am demsef (for di app Plugins screen, or `claude plugin update persialgo@persialgo`), den run `/reload-plugins` or restart.

### <a name="project-memory-layout"></a>Project memory layout
<details>
<summary>Wetin each file for <code>persi/</code> dey do, and which ones git dey ignore</summary>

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

### <a name="troubleshooting-technical"></a>Troubleshooting (technical)
- Since v0.2, PersiAlgo dey run inside Claude Code as mod and e no need Node.js, so "node not found" error no fit come from am.
- For terminal session, `/context` after `/clear` dey show how small di reloaded memory be, and `claude --debug` dey log any PersiAlgo hook wey fail.

### <a name="translations"></a>Translations
Di English README na di main one. Di translations for [`i18n/`](./) dey follow im sections one by one, and dem dey keep commands, file names and links exactly as dem dey for there. Dem fit dey behind: when dem no agree, na di English correct. You see mistake for your language? Open issue or pull request.

How each translation dey, and how to check or update am: [i18n/README.md](README.md).

### <a name="contributing"></a>Contributing
Check [CONTRIBUTING.md](../CONTRIBUTING.md). Contributions dey enter under di same license, every pull request dey name di wahala wey e fix, dem dey judge new behaviour by di north star (no lose anything wey matter, no load anything wey no matter), and nothing fit work against am, and issues na di public list of proposals.

## <a name="license"></a>License
AGPL-3.0-or-later (GNU Affero General Public License, version 3 or any later version). Check [LICENSE](../LICENSE). Versions up to 0.2.2 come out under GPL-3.0-or-later, and dem still dey under am.

<p align="right"><a href="#readme-top">↑ Go back up</a></p>
