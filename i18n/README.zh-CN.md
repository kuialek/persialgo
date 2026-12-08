<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude 会忘记。PersiAlgo 给它一本笔记本。</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Needs a native check](https://img.shields.io/badge/translation-needs_native_check-e3a008)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · **简体中文** · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!NOTE]
> 🔍 **需要母语者审校。** 本译文尚未经过母语者审校。如果有读起来不对的地方，请开一个 issue 或 pull request。
>
> 本文由英文 README 在 AI 帮助下翻译而成。按钮和屏幕上的提示保留英文,与你实际看到的一致。以英文版为准,英文版可能更新。 按 PersiAlgo 0.2.3 翻译。

和 Claude 的长对话会变得又慢又乱,而新对话又得从零开始。PersiAlgo 为每个项目记一本简短的笔记,放在你电脑上的一个文件夹里:你在做什么、你决定了什么、下一步是什么。每个新对话都会先读它。所以你想重新开始多少次都行,再也不用把一切从头解释一遍。

PersiAlgo 的一切都遵循一条规则:**重要的一点不丢,无关的一点不读。** Claude 读的每个字都要花时间和 token,你重新解释的每一分钟也一样。PersiAlgo 让你的工作在对话之间保持连贯,同时开着几个对话时也能保持同步,而 Claude 读得越少越好。([它帮你省下什么](#what-it-saves-you))

它还会注意到哪里出了问题,并提出改进自己的建议。没有你的同意,什么都不会改变。

> [!NOTE]
> 版本 0.2,仍在测试中。之后还会有改动。

**你想从哪里开始?**
- 👀 [只是好奇:这是什么?](#what-it-does)
- ⏱️ [我想试试(大约 5 分钟)](#try-it-in-5-minutes)
- 🗂️ [我在自己的项目里用它](#everyday-use)
- 🍴 [我想要自己版本的 PersiAlgo](#make-it-yours)
- 🛠️ [我是开发者](#for-developers)

---

## <a name="what-it-does"></a>它能做什么

<table>
<tr>
<th width="50%">没有 PersiAlgo</th>
<th width="50%">有了 PersiAlgo</th>
</tr>
<tr>
<td valign="top">你和 Claude 一起做一件事,做了一个小时。对话越来越长,Claude 开始理不清头绪,每次回复都更贵,因为 Claude 每次都要把整个对话重读一遍。你开了个新对话,Claude 完全不知道你之前在做什么。</td>
<td valign="top">你工作的时候,Claude 会维护一页进展摘要,外加一本决策日记。一项任务完成时,Claude 会说 <b>"↻ Good reset point"</b>。你开一个新对话,Claude 就从你停下的地方接着来,因为它是从笔记本开始,而不是从旧对话开始。</td>
</tr>
</table>

### <a name="how-it-works"></a>工作原理

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 你和 Claude 聊天"] --> B["📓 Claude 随着进展<br/>不断更新笔记本"]
    B --> C{"任务完成了,或者<br/>对话太长了?"}
    C -- "还没有" --> A
    C -- "是" --> D["↻ Good reset point:<br/>你输入 /clear"]
    D --> E["✨ 新对话读取<br/>笔记本和你最近的<br/>三轮对话"]
    E --> A
```

### <a name="what-it-saves-you"></a>它帮你省下什么
- **重新解释。** 新对话从笔记本开始,所以你不用重讲项目,Claude 也不用把头几次回复花在弄清现状上。
- **臃肿的对话。** Claude 每次回复前都要重读整个对话,所以长对话每次都更贵,也会越来越乱。PersiAlgo 会告诉你什么时候该重新开始,而重新开始时不会丢掉任何重要的东西。
- **压缩时丢掉的东西。** 对话快满时,Claude Code 会压缩它:自己写一份之前内容的摘要,你需要的细节可能就丢了。用 PersiAlgo,你会在合适的时机重新开始,带过去的内容是有意写下来的,放在你能读到、能修改的地方。如果还是发生了压缩,Claude 会在你下一条消息时重新读笔记本。
- **读得太多。** Claude 从几个小文件开始,只在你的问题需要时才打开别的东西。它会搜索日记,而不是整本读完。
- **不同步的对话。** 在同一个项目里开着的几个对话共用一本笔记本,轮流更新它,也能看到彼此的最新工作,所以大家始终步调一致。

它会两头权衡:如果能省掉你重新解释,花几个 token 是值得的;而"以防万一"的东西一概不读。

### <a name="how-is-this-different-from-claudes-own-memory"></a>这和 Claude 自己的记忆有什么不同?

Claude 本来就会记住一些事。PersiAlgo 做的是另一份工作,而且能和其他记忆一起用。你不需要关掉任何东西。

|  | Claude 应用记忆(Chat) | Claude Code 自己的记忆 | PersiAlgo |
|---|---|---|---|
| **用于** | 在 Claude 应用里聊天 | Claude Code,跨你的所有项目 | Claude Code,一次一个项目 |
| **记住什么** | 关于你的话题:你的角色、你的偏好、你正在做的事 | 你为 Claude 写的规则(CLAUDE.md),以及 Claude 记下的关于你和你项目的笔记 | 这个项目此刻的进展、做了哪些决定及原因、哪里出了问题,以及每一轮对话的逐字日记 |
| **存放在哪里** | 你的 Claude 账户里 | CLAUDE.md 在你的项目里。Claude 自己的笔记在你主文件夹中的一个隐藏文件夹里 | 项目里的一个 `persi` 文件夹,就在你的工作旁边 |
| **新对话开始时带着** | 它记得的关于你的事 | 你的规则和 Claude 的笔记 | 项目的当前状态,加上你最近的三轮对话 |
| **提醒你何时重新开始** | ❌ 否 | ❌ 否 | ✅ 是 |
| **自我改进** | ❌ 否 | ❌ 否 | ✅ 它会提出对自身的修改,由你逐条批准 |

简单说:Claude 的记忆关于**你**。PersiAlgo 关于**项目**:它今天进展到哪、决定了什么、接下来是什么。

### <a name="and-how-is-it-different-from-other-memory-tools"></a>那它和其他记忆工具又有什么不同?

人们想出了很多办法给 AI 助手加上记忆。大多数属于以下四类之一。

<details>
<summary><b>比较这四类</b></summary>

| 类型 | 例子 | 工作原理 | 与 PersiAlgo 相比 |
|---|---|---|---|
| **你自己写的规则文件** | CLAUDE.md、AGENTS.md、Cursor 规则 | 一个写着指令的文本文件,助手在开始时读取 | 很适合长期规则,比如"always reply in British English"。但除非你自己改写,它不会跟踪你的工作进展。PersiAlgo 在 CLAUDE.md 里加一行,把变化的部分放在 `persi` 里 |
| **你让它更新的笔记文件** | Cline 的 Memory Bank | 几个文本文件。想刷新时,你说"update memory bank" | PersiAlgo 最近的亲戚:你能读的普通文件。区别在于:PersiAlgo 不用你开口就会随时更新笔记本,自己记日记,还会告诉你什么时候该重新开始 |
| **助手自己记的笔记** | Claude Code 的自动记忆 | 由助手决定保存什么,放在项目之外的隐藏文件夹里 | 完全不用维护,但看不见。PersiAlgo 的笔记本就在项目里,你能看到、能编辑、能随身带走 |
| **记忆数据库** | claude-mem 插件。面向构建应用的开发者:Mem0、Zep、Letta | 把发生的事记录到数据库,之后再取回相关片段 | 强大又自动,但你没法直接打开改一行,有些还需要在后台运行额外的软件。PersiAlgo 只是纯文本文件,别无其他 |

</details>

PersiAlgo 的独特之处在于这个组合:一本你能读的笔记本,有人替你保持最新,只加载相关内容,提醒你何时重新开始,并在你的批准下不断变好。

**能和其他工具一起用吗?** 规则文件和 Claude 自己的记忆:可以,PersiAlgo 就是为和它们并存而设计的。它让 Claude 把项目笔记放在 `persi` 里,把关于你的事实放在 Claude 自己的记忆里,所以不会重复保存。也可以再加一个记忆插件,但那样每次对话开始时会有两套系统加载笔记,Claude 要读得更多,同一条笔记也可能出现在两个地方。一次试一个吧。 <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>安全吗?要花多少钱?
- 🔒 **你的笔记本留在你的电脑上。** 它们是项目文件夹里的纯文本文件。打开、阅读、编辑都行。
- 📵 **PersiAlgo 从不擅自往任何地方发送任何东西。** 唯一可能离开你电脑的,是你选择分享的改进想法。你会先看到确切的文本,没有你的同意什么都不会发出。
- 🆓 **免费且开源**(AGPL 许可证)。你需要 Claude Code,它包含在 Claude 付费套餐里(Pro 及以上)。免费套餐不包含它。
- 🪶 **很轻量。** 每次对话开始时,Claude 最多读 10,000 个字符的笔记,大约三页。记日记不花任何成本,因为 PersiAlgo 不需要 Claude 动手就能写好。
- ↩️ **很容易撤销。** 删掉 `persi` 文件夹,项目就恢复原样。

<p align="right"><a href="#readme-top">↑ 回到顶部</a></p>

---

## <a name="try-it-in-5-minutes"></a>5 分钟上手

### <a name="what-you-need"></a>你需要
- 适用于 Mac 或 Windows 的 **Claude 桌面应用**([下载](https://claude.com/download)),并已登录。
- 一个 **Claude 付费套餐**(Pro 或更高)。Claude Code 不包含在免费套餐里。
- 该应用里的 **Code** 标签页。那就是 Claude Code:Claude 中负责处理你电脑上某个文件夹里文件的部分。

> [!NOTE]
> **仅限 Claude Code。** PersiAlgo 是一个 Claude Code 插件,所以它在 Claude 桌面应用的 Code 标签页和终端里的 Claude Code 中可用。它在应用的 Chat 或 claude.ai 上不可用,那里不运行 Claude Code 插件。

### <a name="1-install-it-once"></a>1. 安装(只需一次)
1. 在 Code 标签页里,点击消息框旁的 **+**,然后点 **Plugins**。
2. 选择 **Add marketplace**,输入 `kuialek/persialgo`。(marketplace 是一个插件列表;这个列表里有 PersiAlgo。)
3. 安装 **persialgo** 插件。

> [!IMPORTANT]
> **为你自己安装。** 直接按 **Install**,或者从它的菜单里选 **Install for me**,这样 PersiAlgo 会出现在你所有的项目里。另外两个选项,**Install for project (shared)** 和 **Install for project (personal)**,只会把 PersiAlgo 装在一个文件夹里,开启它的提示栏在别处都不会出现。

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

另一个插件 **appbuildalgo** 现在可以先跳过([它是什么](#add-on-appbuildalgo))。

<details><summary>在终端里用 Claude Code?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. 建一个练习项目
项目就是一个文件夹。新建一个空文件夹,比如在"文稿"里建 `trip-planner`。然后在 Code 标签页里开始一个新会话:点击环境选择器旁边的项目文件夹控件,选中你的文件夹。(要在应用里那里选。在终端里输入文件夹路径并不会打开它。)选 `trip-planner` 本身,不要选"文稿":[为什么这很重要](#open-the-projects-own-folder)。

### <a name="3-turn-persialgo-on"></a>3. 开启 PersiAlgo
消息框上方的提示栏写着 **PersiAlgo isn't on in this project**。按 **Turn on**。

> [!TIP]
> **如果没反应:** 输入 `/persialgo:init` 并按回车。(这个问题出现在 0.2.0 版本,已在 0.2.1 修复。)

Claude 会问你要 **Lite** 版还是 **Obsidian** 版。选 Lite([有什么区别?](#lite-or-obsidian))。然后它最多问三个简短的问题:项目是什么、你现在在做什么、有什么事它绝不能做。每个一句话就够了。

### <a name="4-watch-it-remember"></a>4. 看它记住
1. 告诉 Claude 一些事,比如:*"我计划五月去里斯本玩四天。预算 800 欧元。我不喜欢博物馆。"* 聊一会儿。
2. 输入 `/clear` 并按回车。这会开始一个新对话:旧对话从 Claude 的视野里消失了。
3. 问它:*"我们聊到哪了?"*

Claude 根据笔记本回答:里斯本、五月、800 欧元、不去博物馆。这就是 PersiAlgo 在工作。🎉

### <a name="what-youll-see"></a>你会看到什么

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| 位置 | 显示内容 | 含义 |
|---|---|---|
| 消息框上方 | **PersiAlgo isn't on in this project**,带两个按钮:**Turn on** 和 **Not in this project** | PersiAlgo 已安装,但在这个文件夹里还没开启 |
| 消息框上方,发第一条消息之前 | **PersiAlgo · 2 recent conversations here. Load at start:**,带 **Standard**、**All recent** 和 **None** | 这个项目里还有其他对话。Standard 加载它们的简短列表(在 `/clear` 之后,还会加载你清除的那个对话的结尾);All recent 加载它们最新的几轮对话;None 什么都不加载。不理它就按 Standard 处理 |
| 消息框下方 | **PersiAlgo on · 3 since reset · 18% full** | 已开启。第一个数字是你上次重新开始以来的对话轮数;第二个表示这个对话有多满 |
| 回复的末尾 | **↻ Good reset point: type /clear.** | 开始新对话的好时机 |
| 回复的末尾 | **PersiAlgo proposal: … Approve?** | Claude 有一个改进 PersiAlgo 本身的想法。回答是或否 |
| 你的项目文件夹里 | 一个新的 **persi** 文件夹 | 就是笔记本([里面有什么](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ 回到顶部</a></p>

---

## <a name="everyday-use"></a>日常使用

### <a name="the-rhythm"></a>节奏
1. 在 Code 标签页里**打开你的项目文件夹**,照常聊天。
2. **当 Claude 说 ↻ Good reset point 时,输入 `/clear`。** Claude 会在任务完成、你换话题,或对话太长时这么说(PersiAlgo 会在 12 轮对话之后,或对话用掉一半时提醒它)。不会丢失任何重要的东西。
3. **随时回来,** 明天或下个月都行,问一句 *"我们聊到哪了?"*

一个项目一个文件夹。每个文件夹都有自己的笔记本。

### <a name="open-the-projects-own-folder"></a>打开项目自己的文件夹
PersiAlgo 在你打开会话的那个文件夹里工作,并把笔记本(`persi`)放在它里面。所以一定要打开项目自己的文件夹,比如 `~/Documents/trip-planner`:

```
~/Documents/              ✗ 不是上一层的文件夹
└── trip-planner/         ✓ 打开这个
    ├── persi/            ← 笔记本就在这里
    └── photos/           ✗ 也不是里面的文件夹
```

- **不是上一层的文件夹**(`~/Documents`)。PersiAlgo 会为"文稿"里的所有东西只记一本笔记,把你的项目混在一起,而且看不到 `trip-planner` 里的那本笔记。
- **也不是里面的文件夹**(`~/Documents/trip-planner/photos`)。PersiAlgo 会在 `photos` 里找笔记本,找不到,就提议在那里开启,这会开出第二本笔记本。如果在你确定已开启的文件夹里看到 **PersiAlgo isn't on in this project**,你多半是打开错文件夹了。

你可以在同一个项目里同时开几个对话。每个对话都有自己的日记和计数,它们共用笔记本:轮流修改 `state.md`,而当另一个对话改了它时,Claude 会收到通知。

### <a name="commands"></a>命令
不用背。除了 `/clear` 和 `/persialgo:scout`,你也可以直接用大白话说,比如 *"在这里开启 PersiAlgo"* 或 *"把这个想法发给 PersiAlgo 项目"*。

| 输入这个 | 它能做什么 | 何时使用 | 谁能发起 |
|---|---|---|---|
| **Turn on** 按钮,或 `/persialgo:init` | 在这个文件夹里建立 `persi` 笔记本,并问几个问题来填写它 | 每个项目一次 | 你,或在你要求时由 Claude 发起 |
| **Not in this project** 按钮 | 在这个文件夹里永久隐藏开启提示栏 | 用于不需要笔记本的文件夹。以后你仍可在那里输入 `/persialgo:init` | 你 |
| `/clear` | 开始一个新对话。笔记本保留 | 当 Claude 说 ↻ Good reset point,或你转去做别的事时 | **只有你** |
| `/persialgo:improve` | 把出过的问题变成改进 PersiAlgo 的建议,或执行你批准的某条建议 | 在你同意一条 **PersiAlgo proposal** 之后,或时不时回顾一下出过的问题 | 你,或在你同意后由 Claude 发起 |
| `/persialgo:share` | 经过隐私检查和你的同意后,把一条改进想法发送到 GitHub 上的 PersiAlgo 项目([详情](#2-share-ideas-back)) | 当你希望大家的 PersiAlgo 也变得更好时 | 你,或在你同意后由 Claude 发起 |
| `/persialgo:scout` | 在网上搜索 AI 工具的新动向,并和你讨论 PersiAlgo 可以怎么用上它们。它只提建议,从不修改任何东西 | 时不时用一下,比如每月一次 | **只有你**:得你自己输入 |
| `/appbuildalgo:build` *要构建的东西* | 一步步构建一个功能,沿途做检查([附加组件](#add-on-appbuildalgo)) | 较大的构建任务,前提是你装了附加组件 | 你,或在你要求时由 Claude 发起 |

### <a name="whats-in-the-persi-folder"></a>persi 文件夹里有什么
| 文件 | 它是什么 | 你能编辑吗? |
|---|---|---|
| `state.md` | 一页纸:项目是什么、现在在发生什么、下一步是什么、悬而未决的问题、要避免的事。Claude 会随着工作推进更新它 | 能。如果有错,改掉它,或者告诉 Claude |
| `CONTEXT-MAP.md` | 给 Claude 的路标:"聊到 X 时,看 Y"。只有路标匹配时 Claude 才会打开对应文件,所以不会每次都把所有东西读一遍 | 能。或者说 *"加一个路标:聊到预算时,看 budget.md"* |
| `decisions.md` | 记录决定及其原因的日记。只增不改 | 想加就加;不要改写旧的行 |
| `friction-log.md` | 出过的问题,比如 Claude 理解错了或返工。PersiAlgo 会从中学习 | 想加就加 |
| `thread.md` | 你在这里所有对话中最新的三轮对话,自动写入 | 别动它:由 PersiAlgo 写入 |
| `log/` | 每一轮对话的逐字日记,每个对话每天一个文件 | 别动它:由 PersiAlgo 写入 |
| `settings.json` | 每次对话开始时 PersiAlgo 加载多少(`limits`,按字符计,500 到 30,000),以及从你的其他对话里加载什么(`recentAtStart`:`auto`、`all` 或 `none`)。上限越高,每次对话花的 token 越多 | 能。0.2.2 之前开始的项目没有这个文件:从模板复制一份,或者让 Claude 来做 |
| `PRIVATE.md` | 可选。如果存在,PersiAlgo 永远不会提议分享这个项目里的任何东西 | 创建或删除它 |
| `OBSIDIAN.md` | 可选。开启 Obsidian 版 | 创建或删除它 |

### <a name="lite-or-obsidian"></a>Lite 还是 Obsidian?
- **Lite**(默认):纯文本文件。任何应用都能打开,GitHub 也能显示得很好看。
- **Obsidian**:同样的文件,外加一张路标思维导图(`persi/map.canvas`),供笔记应用 [Obsidian](https://obsidian.md) 使用。PersiAlgo 会在每次回复后重画它。要切换,添加或删除 `persi/OBSIDIAN.md`。

两个版本用的是同一本笔记本,所以每项改进对两者都有用。

### <a name="private-projects"></a>私密项目
- PersiAlgo 本身从不把你的笔记本发到任何地方。
- 如果你的项目在 git 里,而你把它推送到了某处,`state.md`、`decisions.md` 和笔记本的其他页面也会一起过去,因为它们是项目的一部分。逐字日记(`log/`、`thread.md`)默认留在你的电脑上。
- 永远不想被问到是否分享某个项目的内容?被问时回答 **Never from this project**,或者创建 `persi/PRIVATE.md`。

### <a name="add-on-appbuildalgo"></a>附加组件:appBuildAlgo
用于构建应用或代码。你描述你想要什么,四个助手轮流上场:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 评审员<br/>检查计划,<br/>有不清楚的就问你"] --> B["🔨 构建者<br/>把它做出来"]
    B --> V["🧪 验证员<br/>测试它"]
    V -- "未通过(最多 3 轮)" --> B
    V -- "通过" --> D["📝 记录员<br/>写下做了什么"]
```

在有风险的步骤之前,它会根据你在 `persi/APPROVALS.md` 里掌控的清单来征求你的同意。它需要项目里已开启 PersiAlgo。从同一个 marketplace 安装 **appbuildalgo**,然后输入 `/appbuildalgo:build`,说出你想构建什么。

### <a name="turning-it-off"></a>关闭它
- **在单个项目里:** 删除或重命名 `persi` 文件夹。PersiAlgo 还在 `CLAUDE.md` 里加了一行指向笔记本;那一行你也可以删掉。
- **在所有地方:** 点击 **+** → **Plugins** → **Manage plugins**,找到 persialgo 并移除它。应用在卸载任何东西之前会问 **Remove plugin?**。移除 **persialgo** marketplace 可以一步做到同样的事,因为移除 marketplace 也会卸载它的插件。在终端里:`claude plugin uninstall persialgo@persialgo`。 <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>如果感觉哪里不对
- **按了 Turn on 没反应:** 输入 `/persialgo:init` 并按回车。把 PersiAlgo 更新到 0.2.1 或更高版本即可修好这个按钮。
- **消息框下方没有 "PersiAlgo on" 这一行:** 它只在开启了 PersiAlgo 的文件夹里显示。输入 `/clear`,等 Claude 下一次回复后再看。
- **PersiAlgo 没出现在我的其他项目里:** 它很可能只装在了一个项目里。移除它,然后用 **Install** 或 **Install for me** 重新安装。
- **Claude 好像忘了什么:** 问它 *"persi/state.md 里写了什么?"* 如果 Claude 没打开文件就回答了,说明 PersiAlgo 在工作,只是那一页过时了。说 *"用我们现在的进展更新 state.md"*。
- **还是不行:** 问 Claude *"这个对话里加载了 PersiAlgo 吗?"* 它能看到 PersiAlgo 的笔记本有没有送到。

<p align="right"><a href="#readme-top">↑ 回到顶部</a></p>

---

## <a name="make-it-yours"></a>打造你自己的版本

一共三步,你可以在任意一步停下。

### <a name="1-shape-it-as-you-go-no-setup"></a>1. 边用边塑造(无需设置)
- **回应建议。** 每条 **PersiAlgo proposal: … Approve?** 都源于你遇到的某个问题。如果你同意,Claude 会运行 `/persialgo:improve`。已安装的 PersiAlgo 每次更新都会被替换,所以它没法修改自己。于是 Claude 会提议把这个想法发给项目(第 2 步)。等你有了自己的副本(第 3 步),一句同意就会直接修改你的副本。
- 为你经常回头看的文件,往 `CONTEXT-MAP.md` 里**加路标**。
- 时不时**运行 `/persialgo:scout`**,听听 AI 工具里有哪些可能有用的新东西。

### <a name="2-share-ideas-back"></a>2. 把想法分享回来
当你批准一条建议时,PersiAlgo 可以把它作为一个公开的想法(GitHub 上的 "issue")发给项目,任何人都能看到。这样每一份副本都在帮助改进 PersiAlgo。
- Claude 会先问你,并在发出任何东西之前给你看确切的文本。每次同意只针对一个想法。
- 文本只用笼统的说法描述问题。内置的检查会找出文件路径、项目名和人名、电子邮件地址、链接和密钥,并在问你之前把它们去掉。
- 由你自己发送:Claude 给你一个已填好的 GitHub 页面链接,在你按下 **Submit** 之前什么都不会发出。你需要一个免费的 GitHub 账户。(如果你用 GitHub 的命令行工具,Claude 可以在你同意后替你发送。)

### <a name="3-get-your-own-copy"></a>3. 拥有你自己的副本
有了自己的副本,同意一条建议就会立刻修改你的 PersiAlgo,由你决定加入什么,还能把你的版本分享给别人。

**为什么要在你电脑上有副本,而不只是在 GitHub 上:** 安装插件时,应用会保留自己的一份副本,并在每次更新时替换它,所以 PersiAlgo 改不了那份副本。要改进自己,PersiAlgo 需要一份由应用直接从你的文件夹加载的副本。你在 GitHub 上的 fork 是这份副本备份和分享的地方。

> [!NOTE]
> **用大白话说许可证:** 你可以使用、修改和分享 PersiAlgo。如果你分享修改过的版本,请用同样的许可证(AGPL-3.0-or-later)并附上源代码。如果你通过网络为别人运行修改过的版本,比如放在某个在线服务里,也要向他们提供源代码。

**你需要**一个免费的 GitHub 账户。

1. **在 GitHub 上建你的副本。** 打开 [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo),按 **Fork**。现在你就有了 `github.com/YOUR-NAME/persialgo`。
2. **让 Claude 来设置。** 在任意文件夹里打开 Code 标签页,然后说:
   > *我把 PersiAlgo fork 到了 github.com/YOUR-NAME/persialgo。把它下载到我主文件夹里一个叫 persialgo 的文件夹,并设置好,让 Claude 应用加载我的副本,而不是已安装的那个。每一步之前先给我解释。*

   Claude 会下载你的副本,并把它的插件文件夹链接到 `~/.claude/skills/`,应用在每次新会话时都会从那里载入个人插件。它还会卸载已安装的 PersiAlgo:只要那一份还装着,它就优先,你的副本会被忽略。 <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **检查是否成功。** 开一个新对话,问 *"加载的是哪一份 PersiAlgo?"* Claude 能看到它是从哪个文件夹加载的。对你副本的修改从你下一次新对话开始生效。

**从那以后:**
- 当你同意一条建议时,Claude 会修改你的副本,并把它保存为一个可以撤销的步骤。你的下一次对话就会用上新版本。
- 要把你的修改保存到 GitHub,说 *"把我的 PersiAlgo 修改推送到我的 fork"*。
- 要向原项目提交修改,说 *"为这个修改开一个 pull request"*。适用与分享相同的隐私规则。
- 要获取原项目的最新内容,说 *"把 kuialek/persialgo 的最新修改拉进来,并告诉我改了什么"*。

<details>
<summary><b>把你的版本分享给别人</b></summary>

他们把 `YOUR-NAME/persialgo` 添加为 marketplace,并从中安装 **persialgo**,就像[安装](#1-install-it-once)那样。在终端里只需一行:`/plugin install persialgo --marketplace YOUR-NAME/persialgo`。

如果他们已经装了 PersiAlgo,要先移除 **persialgo** marketplace,就像[关闭它](#turning-it-off)里那样(或在终端里用 `/plugin marketplace remove persialgo`)。你的 marketplace 和原版同名,而 Claude Code 不会用一个已被占用的名字再添加第二个 marketplace。移除它会卸载 PersiAlgo,但他们的项目会保留各自的 `persi` 文件夹,所以笔记还在。以后想换回原版,用 `kuialek/persialgo` 做同样的操作即可。

每次修改都需要一个新的版本号,否则装了你版本的人收不到。 <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ 回到顶部</a></p>

---

## <a name="for-developers"></a>给开发者

### <a name="layout"></a>目录结构
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
工作原理,以及评判每个改动的北极星:[ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md)。每一轮告诉 Claude 的内容:[PROTOCOL.md](../plugins/persialgo/PROTOCOL.md)。自我改进永远碰不得的规则:[SAFETY.md](../plugins/persialgo/SAFETY.md)。

### <a name="run-from-a-clone"></a>从克隆运行
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` 是只对一次会话有效的终端参数。在桌面应用里,改为把插件文件夹链接到 `~/.claude/skills/`:`ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`。它会在每次新会话中以 `persialgo@skills-dir` 的身份加载,应用和终端都一样。无论哪种方式,都先卸载 marketplace 里的副本:同名的已安装插件优先,另一份会被跳过。在克隆里,`/persialgo:improve` 会把批准的建议变成提交,并附上 CHANGELOG 条目和补丁版本号的提升。

### <a name="tests"></a>测试
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>发布
`plugin.json` 设定一个版本号,把已安装的副本固定在这个版本:只有版本号上升,改动才会到达用户。第三方 marketplace 默认不自动更新,所以用户需要自己更新(在应用的 Plugins 界面,或用 `claude plugin update persialgo@persialgo`),然后运行 `/reload-plugins` 或重启。

### <a name="project-memory-layout"></a>项目记忆的结构
<details>
<summary><code>persi/</code> 里每个文件的作用,以及哪些被 git 忽略</summary>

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

### <a name="troubleshooting-technical"></a>故障排除(技术)
- 从 v0.2 起,PersiAlgo 作为 mod 运行在 Claude Code 内部,不需要 Node.js,所以 "node not found" 错误不可能来自它。
- 在终端会话里,在 `/clear` 之后运行 `/context` 可以看到重新加载的记忆有多小,而 `claude --debug` 会记录任何运行失败的 PersiAlgo hook。

### <a name="translations"></a>翻译
英文 README 是基准。[`i18n/`](./) 里的翻译逐节对应英文版,命令、文件名和链接与英文版完全一致。翻译可能会落后:两者不一致时,以英文版为准。发现你的语言版本有错?请开一个 issue 或 pull request。

各语言译文的状态，以及如何审校或更新：[i18n/README.md](README.md)。

### <a name="contributing"></a>贡献
参见 [CONTRIBUTING.md](../CONTRIBUTING.md)。贡献按同样的许可证接收,每个 pull request 都要写明它解决了哪个摩擦,新行为要用北极星(重要的一点不丢,无关的一点不读)来评判,任何东西都不能与之相悖,而 issue 就是公开的建议列表。

## <a name="license"></a>许可证
AGPL-3.0-or-later(GNU Affero 通用公共许可证,第 3 版或任何更高版本)。参见 [LICENSE](../LICENSE)。0.2.2 及之前的版本以 GPL-3.0-or-later 发布,并继续适用该许可证。

<p align="right"><a href="#readme-top">↑ 回到顶部</a></p>
