<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude は忘れる。PersiAlgo はノートを渡す。</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Needs a native check](https://img.shields.io/badge/translation-needs_native_check-e3a008)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · **日本語** · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!NOTE]
> 🔍 **ネイティブによる確認が必要です。** この翻訳はまだネイティブスピーカーの確認を受けていません。おかしなところがあれば、issue か pull request を開いてください。
>
> 英語版 README から AI の助けを借りて翻訳しました。ボタンや画面上のメッセージは、実際に表示されるとおり英語のままにしています。基準は英語版で、英語版のほうが新しい場合があります。 PersiAlgo 0.2.3 向けの翻訳です。

Claude との長い会話は、だんだん遅く、ごちゃごちゃになります。そして新しい会話はゼロから始まります。PersiAlgo はプロジェクトごとに短いノートを、あなたのパソコンのフォルダーにつけておきます。いま何に取り組んでいるか、何を決めたか、次は何か。新しい会話は、まずそれを読むところから始まります。だから好きなだけ何度でも新しく始められて、すべてを説明し直す必要はもうありません。

PersiAlgo のすべては、ひとつのルールに従っています。**大事なものは何も失わず、要らないものは何も読み込まない。** Claude が読む言葉はすべて時間とトークンを使います。あなたが説明し直す 1 分 1 分も同じです。PersiAlgo は、ある会話から次の会話へ作業をつなぎ、複数の会話を同時に開いているときも足並みをそろえます。その間、Claude が読む量はできるだけ少なく抑えます。([節約できること](#what-it-saves-you))

うまくいかなかったことにも気づき、自分自身の改善案を出します。あなたが「はい」と言わない限り、何も変わりません。

> [!NOTE]
> バージョン 0.2、まだテスト中です。変更があるものと思ってください。

**どこから始めますか?**
- 👀 [ちょっと気になる:これは何?](#what-it-does)
- ⏱️ [試してみたい(約 5 分)](#try-it-in-5-minutes)
- 🗂️ [自分のプロジェクトで使っている](#everyday-use)
- 🍴 [自分だけの PersiAlgo がほしい](#make-it-yours)
- 🛠️ [開発者です](#for-developers)

---

## <a name="what-it-does"></a>何をするのか

<table>
<tr>
<th width="50%">PersiAlgo なし</th>
<th width="50%">PersiAlgo あり</th>
</tr>
<tr>
<td valign="top">Claude と何かに 1 時間取り組みます。会話が長くなり、Claude は流れを見失いはじめ、返事のたびにコストが増えていきます。Claude は毎回、会話全体を読み直すからです。新しい会話を始めると、Claude はあなたが何をしていたのかまったくわかりません。</td>
<td valign="top">作業している間、Claude は現状を 1 ページにまとめた要約と、決めたことの日記をつけます。タスクが終わると、Claude は <b>"↻ Good reset point"</b> と言います。新しい会話を始めると、Claude は続きから再開します。古い会話ではなく、ノートから始めるからです。</td>
</tr>
</table>

### <a name="how-it-works"></a>しくみ

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 Claude と話す"] --> B["📓 作業に合わせて Claude が<br/>ノートを最新に保つ"]
    B --> C{"タスクが終わった?<br/>それとも会話が長くなった?"}
    C -- "まだ" --> A
    C -- "はい" --> D["↻ Good reset point:<br/>あなたが /clear と入力"]
    D --> E["✨ 新しい会話が<br/>ノートと直近の<br/>3 つのやり取りを読む"]
    E --> A
```

### <a name="what-it-saves-you"></a>節約できること
- **説明し直すこと。** 新しい会話はノートから始まるので、プロジェクトの話を繰り返さずに済みます。Claude も最初の返事を、状況の把握に費やさずに済みます。
- **ふくれ上がった会話。** Claude は返事のたびに会話全体を読み直すので、長い会話は毎回コストが増え、混乱していきます。PersiAlgo は新しく始めるタイミングを教えてくれて、そのとき大事なものは何も失われません。
- **圧縮で捨てられるもの。** 会話がいっぱいになると、Claude Code はそれを圧縮します。それまでの内容を自分で要約するので、必要だった細部が抜け落ちることがあります。PersiAlgo なら、いいタイミングで新しく始められます。引き継がれる内容は意図して書き留められたもので、あなたが読んで直せる場所にあります。それでも圧縮が起きた場合は、次のメッセージで Claude がノートを読み直します。
- **読みすぎ。** Claude は少数の小さなファイルから始め、それ以外はあなたの質問が必要とするときだけ開きます。日記は丸ごと読むのではなく、検索します。
- **ずれていく会話。** ひとつのプロジェクトで開いている複数の会話は、ひとつのノートを共有し、順番に更新して、互いの最新の作業を見ます。だから全員が同じ認識でいられます。

両方をはかりにかけます。何かを説明し直さずに済むなら少しのトークンは使う価値があり、「念のため」に読み込むものは何もありません。

### <a name="how-is-this-different-from-claudes-own-memory"></a>Claude 自身のメモリーとは何が違うの?

Claude はすでにいくつかのことを覚えています。PersiAlgo は別の仕事をしていて、ほかのものと並んで動きます。何かをオフにする必要はありません。

|  | Claude アプリのメモリー(Chat) | Claude Code 自身のメモリー | PersiAlgo |
|---|---|---|---|
| **用途** | Claude アプリでのチャット | Claude Code、すべてのプロジェクト共通 | Claude Code、プロジェクトごと |
| **保存するもの** | あなたについての話題:役割、好み、進行中の仕事 | あなたが Claude のために書くルール(CLAUDE.md)と、Claude があなたやプロジェクトについて残すメモ | このプロジェクトのいまの状況、決めたこととその理由、うまくいかなかったこと、そしてすべてのやり取りを一語一句記録した日記 |
| **保存場所** | あなたの Claude アカウント | CLAUDE.md はプロジェクト内に。Claude 自身のメモはホームフォルダーの隠しフォルダーに | プロジェクト内の `persi` フォルダー、作業のすぐそば |
| **新しい会話の始まりに読むもの** | あなたについて覚えていること | あなたのルールと Claude のメモ | プロジェクトの現状と、直近の 3 つのやり取り |
| **新しく始めるタイミングを教えてくれる** | ❌ いいえ | ❌ いいえ | ✅ はい |
| **自分自身を改善する** | ❌ いいえ | ❌ いいえ | ✅ 自分への変更を提案し、あなたがひとつずつ承認する |

要するに、Claude のメモリーは**あなた**についてのものです。PersiAlgo は**プロジェクト**についてのもの。今日どこまで来ているか、何が決まったか、次に何が来るか。

### <a name="and-how-is-it-different-from-other-memory-tools"></a>では、ほかのメモリーツールとは何が違うの?

AI アシスタントにメモリーを持たせる方法は、たくさん考え出されてきました。ほとんどは 4 種類のどれかに当てはまります。

<details>
<summary><b>4 種類を比べる</b></summary>

| 種類 | 例 | しくみ | PersiAlgo との比較 |
|---|---|---|---|
| **自分で書くルールファイル** | CLAUDE.md、AGENTS.md、Cursor のルール | アシスタントが最初に読む、指示を書いたテキストファイル | "always reply in British English" のような長く使うルールには最適です。ただし、自分で書き直さない限り、作業の進み具合は追いかけません。PersiAlgo は CLAUDE.md に 1 行を足し、変わっていく部分は `persi` に置きます |
| **頼んで更新してもらうノートファイル** | Cline の Memory Bank | 数個のテキストファイル。更新したいときに "update memory bank" と言います | PersiAlgo のいちばん近い親戚で、読めるプレーンなファイルです。違いは、PersiAlgo は頼まれなくても作業に合わせてノートを更新し、日記を自分でつけ、新しく始めるタイミングを教えてくれることです |
| **アシスタントが自分でつけるメモ** | Claude Code の自動メモリー | 何を保存するかはアシスタントが決め、プロジェクトの外の隠しフォルダーに置きます | 手間はまったくかかりませんが、目に見えません。PersiAlgo のノートはプロジェクトの中にあり、見たり、編集したり、持ち運んだりできます |
| **メモリーデータベース** | claude-mem プラグイン。アプリを作る開発者向けには Mem0、Zep、Letta | 起きたことをデータベースに取り込み、あとで関連する部分を呼び戻します | 強力で自動的ですが、開いて 1 行直す、ということは簡単にはできません。バックグラウンドで追加のソフトウェアを動かす必要があるものもあります。PersiAlgo はプレーンテキストのファイルだけです |

</details>

PersiAlgo を際立たせているのはその組み合わせです。読めるノートで、あなたの代わりに最新に保たれ、関係のあるものだけを読み込み、新しく始めるタイミングを教え、あなたの承認とともに良くなっていきます。

**ほかのものと一緒に使える?** ルールファイルと Claude 自身のメモリーとは、はい。PersiAlgo はそれらと並んで使うように作られています。プロジェクトのメモは `persi` に、あなたについての事実は Claude 自身のメモリーに保存するよう Claude に伝えるので、同じものが二重に保存されることはありません。別のメモリープラグインとの併用もできますが、その場合は 2 つのしくみが会話のたびに最初にメモを読み込みます。Claude が読む量が増え、同じメモが 2 か所にできるかもしれません。ひとつずつ試してください。 <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>安全? 費用は?
- 🔒 **ノートはあなたのパソコンから出ません。** プロジェクトフォルダーにあるプレーンテキストのファイルです。開いて、読んで、編集できます。
- 📵 **PersiAlgo が勝手にどこかへ何かを送ることはありません。** パソコンの外に出る可能性があるのは、あなたが共有すると決めた改善アイデアだけです。まず正確な文面を確認でき、あなたの「はい」なしには何も送られません。
- 🆓 **無料のオープンソースです**(AGPL ライセンス)。Claude Code が必要で、これは Claude の有料プラン(Pro 以上)に含まれます。無料プランには含まれません。
- 🪶 **軽いです。** 各会話の始めに Claude が読むノートは最大 10,000 文字、およそ 3 ページです。日記をつけるのにコストはかかりません。PersiAlgo が Claude に頼まずに書くからです。
- ↩️ **元に戻すのも簡単です。** `persi` フォルダーを削除すれば、プロジェクトは元どおりです。

<p align="right"><a href="#readme-top">↑ トップへ戻る</a></p>

---

## <a name="try-it-in-5-minutes"></a>5 分で試す

### <a name="what-you-need"></a>必要なもの
- Mac または Windows 用の **Claude デスクトップアプリ**([ダウンロード](https://claude.com/download))に、サインインした状態。
- **Claude の有料プラン**(Pro 以上)。Claude Code は無料プランに含まれません。
- そのアプリの **Code** タブ。これが Claude Code です。パソコンのフォルダーにあるファイルを扱う、Claude の一部です。

> [!NOTE]
> **Claude Code 専用です。** PersiAlgo は Claude Code のプラグインなので、Claude デスクトップアプリの Code タブと、ターミナルの Claude Code で動きます。アプリの Chat や claude.ai では動きません。そこでは Claude Code のプラグインが実行されないからです。

### <a name="1-install-it-once"></a>1. インストールする(1 回だけ)
1. Code タブで、メッセージ欄の横の **+** をクリックし、**Plugins** を選びます。
2. **Add marketplace** を選んで `kuialek/persialgo` と入力します。(marketplace はプラグインの一覧で、これには PersiAlgo が入っています。)
3. **persialgo** プラグインをインストールします。

> [!IMPORTANT]
> **自分用にインストールしてください。** **Install** をそのまま押すか、メニューから **Install for me** を選ぶと、PersiAlgo がすべてのプロジェクトで使えます。ほかの 2 つ、**Install for project (shared)** と **Install for project (personal)** は PersiAlgo をひとつのフォルダーにだけ入れるので、オンにするためのバーはほかのどこにも表示されません。

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

もうひとつのプラグイン **appbuildalgo** は、いまは飛ばしてかまいません([これは何?](#add-on-appbuildalgo))。

<details><summary>ターミナルで Claude Code を使っている場合</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. 練習用のプロジェクトを作る
プロジェクトはただのフォルダーです。空のフォルダーを作ります。たとえば書類フォルダーに `trip-planner` を。次に Code タブで新しいセッションを始めます。環境セレクターの横にあるプロジェクトフォルダーの選択ボタンをクリックし、そのフォルダーを選びます。(選ぶのはアプリのそこです。ターミナルにフォルダーのパスを入力しても開きません。)書類フォルダーではなく、`trip-planner` そのものを選んでください。[なぜ大事なのか](#open-the-projects-own-folder)。

### <a name="3-turn-persialgo-on"></a>3. PersiAlgo をオンにする
メッセージ欄の上に **PersiAlgo isn't on in this project** というバーが出ます。**Turn on** を押します。

> [!TIP]
> **何も起きない場合:** `/persialgo:init` と入力して Enter を押します。(これはバージョン 0.2.0 で起きていた問題で、0.2.1 で修正済みです。)

Claude が **Lite** と **Obsidian** のどちらのエディションにするか聞いてきます。Lite と答えてください([違いは?](#lite-or-obsidian))。続いて、最大 3 つの短い質問をします。プロジェクトは何か、いま何をしているか、決してしてはいけないことは何か。それぞれ一文で十分です。

### <a name="4-watch-it-remember"></a>4. 覚えている様子を見る
1. Claude に何か伝えます。たとえば:*"5 月にリスボンで 4 日間過ごす計画を立てています。予算は 800 ユーロ。美術館は好きではありません。"* しばらくそれについて話します。
2. `/clear` と入力して Enter を押します。新しい会話が始まり、前の会話は Claude から見えなくなります。
3. こう聞きます:*"どこまで話したっけ?"*

Claude はノートから答えます。リスボン、5 月、800 ユーロ、美術館なし。これが PersiAlgo の働きです。🎉

### <a name="what-youll-see"></a>表示されるもの

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| 場所 | 表示内容 | 意味 |
|---|---|---|
| メッセージ欄の上 | **PersiAlgo isn't on in this project** と、**Turn on** と **Not in this project** の 2 つのボタン | PersiAlgo はインストール済みだが、このフォルダーではまだオンになっていない |
| メッセージ欄の上、最初のメッセージの前 | **PersiAlgo · 2 recent conversations here. Load at start:** と、**Standard**、**All recent**、**None** | このプロジェクトにはほかの会話があります。Standard はそれらの短い一覧を読み込みます(`/clear` の後なら、クリアした会話の最後の部分も)。All recent はそれらの最新のやり取りを読み込みます。None は何も読み込みません。無視すると Standard が適用されます |
| メッセージ欄の下 | **PersiAlgo on · 3 since reset · 18% full** | オンになっています。最初の数字は、最後に新しく始めてからのやり取りの数。2 つ目は、この会話がどれだけいっぱいかを示します |
| 返事の最後 | **↻ Good reset point: type /clear.** | 新しい会話を始めるのにいいタイミング |
| 返事の最後 | **PersiAlgo proposal: … Approve?** | Claude に PersiAlgo そのものを改善するアイデアがある。はいかいいえで答える |
| プロジェクトフォルダーの中 | 新しい **persi** フォルダー | ノートです([中身は?](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ トップへ戻る</a></p>

---

## <a name="everyday-use"></a>ふだんの使い方

### <a name="the-rhythm"></a>リズム
1. Code タブで**プロジェクトのフォルダーを開き**、いつもどおり話します。
2. **Claude が ↻ Good reset point と言ったら、`/clear` と入力します。** Claude がそう言うのは、タスクが終わったとき、話題を変えたとき、会話が長くなったときです(PersiAlgo は 12 回のやり取りの後、または会話が半分埋まったときに Claude に知らせます)。大事なものは何も失われません。
3. **いつでも戻ってきて、** 明日でも来月でも、*"どこまで話したっけ?"* と聞いてください。

プロジェクトごとにフォルダーをひとつ。それぞれに専用のノートができます。

### <a name="open-the-projects-own-folder"></a>プロジェクトそのもののフォルダーを開く
PersiAlgo は、セッションを開いたフォルダーで動き、ノート(`persi`)をそのすぐ中に置きます。だから必ずプロジェクトそのもののフォルダーを開いてください。たとえば `~/Documents/trip-planner`:

```
~/Documents/              ✗ 上のフォルダーではない
└── trip-planner/         ✓ これを開く
    ├── persi/            ← ノートはここにある
    └── photos/           ✗ 中のフォルダーでもない
```

- **上のフォルダーではありません**(`~/Documents`)。PersiAlgo は書類フォルダーのすべてにひとつのノートをつけてしまい、プロジェクトが混ざります。さらに、`trip-planner` の中にあるノートは見えません。
- **中のフォルダーでもありません**(`~/Documents/trip-planner/photos`)。PersiAlgo は `photos` の中でノートを探し、見つからないので、そこでオンにするよう提案します。そうすると 2 冊目のノートができてしまいます。オンにしてあるはずのフォルダーで **PersiAlgo isn't on in this project** が表示されたら、おそらく違うフォルダーを開いています。

ひとつのプロジェクトで複数の会話を同時に開くこともできます。会話ごとに日記と数を持ち、ノートは共有します。`state.md` は順番に変更し、別の会話がそれを変更したときは Claude に知らされます。

### <a name="commands"></a>コマンド
覚える必要はありません。`/clear` と `/persialgo:scout` 以外は、*"ここで PersiAlgo をオンにして"* や *"そのアイデアを PersiAlgo プロジェクトに送って"* のように、ふつうの言葉で頼むこともできます。

| 入力するもの | 何をするのか | 何をするか | 誰が始められるか |
|---|---|---|---|
| **Turn on** ボタン、または `/persialgo:init` | このフォルダーに `persi` ノートを作り、中身を埋めるためにいくつか質問します | プロジェクトごとに 1 回 | あなた、またはあなたが頼んだときの Claude |
| **Not in this project** ボタン | このフォルダーでオンにするためのバーを、ずっと非表示にします | ノートが要らないフォルダーに。あとからそこで `/persialgo:init` と入力することもできます | あなた |
| `/clear` | 新しい会話を始めます。ノートは残ります | Claude が ↻ Good reset point と言ったとき、または別のことに移るとき | **あなただけ** |
| `/persialgo:improve` | うまくいかなかったことを PersiAlgo の改善案にします。または承認した案を実行します | **PersiAlgo proposal** に「はい」と言った後、またはときどき、うまくいかなかったことを振り返るとき | あなた、またはあなたが「はい」と言ったときの Claude |
| `/persialgo:share` | 改善アイデアをひとつ、プライバシーのチェックとあなたの「はい」の後で、GitHub の PersiAlgo プロジェクトに送ります([詳しく](#2-share-ideas-back)) | みんなの PersiAlgo も良くなってほしいとき | あなた、またはあなたが「はい」と言ったときの Claude |
| `/persialgo:scout` | AI ツールの新しい動きをウェブで探し、PersiAlgo でどう活かせるかを一緒に話し合います。提案するだけで、何も変更しません | ときどき、たとえば月に 1 回 | **あなただけ**:自分で入力してください |
| `/appbuildalgo:build` *作りたいもの* | 途中でチェックしながら、機能を一歩ずつ作ります([アドオン](#add-on-appbuildalgo)) | 大きめの開発作業に。アドオンをインストールしている場合 | あなた、またはあなたが頼んだときの Claude |

### <a name="whats-in-the-persi-folder"></a>persi フォルダーの中身
| ファイル | 何か | 編集できる? |
|---|---|---|
| `state.md` | 1 ページ:プロジェクトは何か、いま何が起きているか、次は何か、未解決の問い、避けること。作業が進むにつれて Claude が更新します | はい。間違っていたら直すか、Claude に伝えてください |
| `CONTEXT-MAP.md` | Claude のための道しるべ:「X の話をしたら Y を見る」。Claude は道しるべが合ったときだけファイルを開くので、毎回すべてを読むことはありません | はい。または *"道しるべを追加して:予算の話をしたら budget.md を見る"* と言ってください |
| `decisions.md` | 決めたことと、その理由の日記。追記するだけです | 追記はご自由に。古い行は書き換えないでください |
| `friction-log.md` | うまくいかなかったこと。Claude の誤解ややり直しなど。PersiAlgo はここから学びます | 追記はご自由に |
| `thread.md` | ここでの会話全体での最新 3 つのやり取り。自動で書かれます | そのままに:PersiAlgo が書きます |
| `log/` | すべてのやり取りを一語一句記録した日記。会話ごと、日ごとに 1 ファイル | そのままに:PersiAlgo が書きます |
| `settings.json` | 各会話の始めに PersiAlgo がどれだけ読み込むか(`limits`、文字数で 500〜30,000)と、ほかの会話から何を読み込むか(`recentAtStart`:`auto`、`all`、`none`)。上限を高くすると、どの会話でもトークンが多くかかります | はい。0.2.2 より前に始めたプロジェクトにはありません。テンプレートからコピーするか、Claude に頼んでください |
| `PRIVATE.md` | 任意。これがあると、PersiAlgo はこのプロジェクトから何かを共有しようと提案することはありません | 作るか削除する |
| `OBSIDIAN.md` | 任意。Obsidian エディションをオンにします | 作るか削除する |

### <a name="lite-or-obsidian"></a>Lite と Obsidian、どっち?
- **Lite**(デフォルト):プレーンテキストのファイル。どのアプリでも開けて、GitHub でもきれいに表示されます。
- **Obsidian**:同じファイルに加えて、ノートアプリ [Obsidian](https://obsidian.md) 用の道しるべのマインドマップ(`persi/map.canvas`)。PersiAlgo は返事のたびにそれを描き直します。切り替えるには `persi/OBSIDIAN.md` を追加または削除します。

どちらのエディションも同じノートを使うので、改善はすべて両方に役立ちます。

### <a name="private-projects"></a>プライベートなプロジェクト
- PersiAlgo 自体があなたのノートをどこかへ送ることはありません。
- プロジェクトが git で管理されていて、どこかに push する場合、`state.md`、`decisions.md` などのノートのページも一緒に送られます。プロジェクトの一部だからです。一語一句の日記(`log/`、`thread.md`)は、デフォルトではあなたのパソコンに残ります。
- あるプロジェクトから共有するかどうか、二度と聞かれたくない? 聞かれたときに **Never from this project** と答えるか、`persi/PRIVATE.md` を作ってください。

### <a name="add-on-appbuildalgo"></a>アドオン:appBuildAlgo
アプリやコードを作るためのものです。作りたいものを説明すると、4 人の助っ人が交代で動きます:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 批評役<br/>計画を確認し、<br/>不明な点をあなたに聞く"] --> B["🔨 開発役<br/>作る"]
    B --> V["🧪 検証役<br/>テストする"]
    V -- "失敗(最大 3 回)" --> B
    V -- "合格" --> D["📝 記録役<br/>やったことをまとめる"]
```

リスクのある手順の前には、あなたが `persi/APPROVALS.md` で管理するリストを使って確認します。プロジェクトで PersiAlgo がオンになっている必要があります。同じ marketplace から **appbuildalgo** をインストールし、`/appbuildalgo:build` と入力して、作りたいものを伝えてください。

### <a name="turning-it-off"></a>オフにする
- **ひとつのプロジェクトで:** `persi` フォルダーを削除するか、名前を変えます。PersiAlgo は `CLAUDE.md` にノートを指す 1 行も追加しています。その行も削除してかまいません。
- **すべての場所で:** **+** → **Plugins** → **Manage plugins** とクリックし、persialgo を見つけて削除します。アンインストールの前に、アプリが **Remove plugin?** と確認します。**persialgo** marketplace を削除しても、一度で同じことになります。marketplace を削除すると、そのプラグインもアンインストールされるからです。ターミナルでは:`claude plugin uninstall persialgo@persialgo`。 <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>何かおかしいとき
- **Turn on を押しても何も起きなかった:** `/persialgo:init` と入力して Enter を押します。PersiAlgo を 0.2.1 以降に更新すると、ボタンが直ります。
- **メッセージ欄の下に "PersiAlgo on" の行がない:** PersiAlgo がオンになっているフォルダーでだけ表示されます。`/clear` と入力し、Claude の次の返事の後でもう一度見てください。
- **ほかのプロジェクトで PersiAlgo が出てこない:** おそらくひとつのプロジェクトにだけインストールされています。削除して、**Install** または **Install for me** でもう一度インストールしてください。
- **Claude が何かを忘れたようだ:** *"persi/state.md には何て書いてある?"* と聞いてみてください。Claude がファイルを開かずに答えたら、PersiAlgo は動いていて、ページが古いだけです。*"いまの状況で state.md を更新して"* と言ってください。
- **それでも解決しない:** Claude に *"この会話に PersiAlgo は読み込まれている?"* と聞いてください。PersiAlgo のノートが届いたかどうか、Claude には見えます。

<p align="right"><a href="#readme-top">↑ トップへ戻る</a></p>

---

## <a name="make-it-yours"></a>自分のものにする

3 つのステップがあり、どこで止めてもかまいません。

### <a name="1-shape-it-as-you-go-no-setup"></a>1. 使いながら形を整える(設定不要)
- **提案に答える。** **PersiAlgo proposal: … Approve?** はどれも、あなたにとってうまくいかなかったことから生まれています。「はい」と言うと、Claude が `/persialgo:improve` を実行します。インストールされた PersiAlgo は更新のたびに置き換えられるので、自分自身を変えることはできません。代わりに、Claude はそのアイデアをプロジェクトに送ることを提案します(ステップ 2)。自分のコピーを持てば(ステップ 3)、「はい」でそのコピーが直接変わります。
- 何度も戻ってくるファイルについて、`CONTEXT-MAP.md` に**道しるべを追加**します。
- ときどき **`/persialgo:scout` を実行して**、役に立ちそうな AI ツールの新しい動きを聞きます。

### <a name="2-share-ideas-back"></a>2. アイデアを還元する
提案を承認すると、PersiAlgo はそれを誰でも読める公開アイデア(GitHub の "issue")としてプロジェクトに送れます。こうして、すべてのコピーが PersiAlgo の改善に役立ちます。
- Claude はまず確認し、何かが送られる前に正確な文面を見せます。1 回の「はい」はアイデアひとつ分です。
- 文面は問題を一般的な言葉でだけ説明します。組み込みのチェックが、ファイルのパス、プロジェクト名や人名、メールアドレス、リンク、キーを見つけ、あなたに確認する前に取り除きます。
- 送るのはあなた自身です。Claude は入力済みの GitHub ページへのリンクを渡し、あなたが **Submit** を押すまで何も送られません。無料の GitHub アカウントが必要です。(GitHub のコマンドラインツールを使っている場合は、あなたの「はい」の後に Claude が代わりに送れます。)

### <a name="3-get-your-own-copy"></a>3. 自分のコピーを持つ
自分のコピーがあれば、提案への「はい」ですぐに自分の PersiAlgo が変わり、何を入れるかを自分で決められ、自分のバージョンをほかの人と共有できます。

**GitHub だけでなく、パソコンにコピーが要る理由:** プラグインをインストールすると、アプリは独自のコピーを持ち、更新のたびにそれを置き換えます。だから PersiAlgo はそのコピーを変えられません。自分を改善するには、アプリがあなたのフォルダーから直接読み込むコピーが必要です。GitHub の fork は、そのコピーをバックアップし、共有する場所です。

> [!NOTE]
> **ライセンスをやさしい言葉で:** PersiAlgo は使っても、変えても、共有してもかまいません。変更したバージョンを共有するなら、同じライセンス(AGPL-3.0-or-later)で、ソースと一緒に共有してください。変更したバージョンをネットワーク越しにほかの人のために動かすなら、たとえばオンラインサービスの中で使うなら、その人たちにもソースを提供してください。

無料の GitHub アカウントが**必要です**。

1. **GitHub で自分のコピーを作る。** [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) を開き、**Fork** を押します。これで `github.com/YOUR-NAME/persialgo` ができます。
2. **Claude にセットアップしてもらう。** どのフォルダーでもいいので Code タブを開き、こう言います:
   > *PersiAlgo を github.com/YOUR-NAME/persialgo に fork しました。ホームフォルダーの persialgo というフォルダーにダウンロードして、インストール済みのものではなく私のコピーを Claude アプリが読み込むように設定してください。各手順の前に説明してください。*

   Claude はあなたのコピーをダウンロードし、そのプラグインフォルダーを `~/.claude/skills/` にリンクします。アプリは新しいセッションのたびに、そこから個人用プラグインを読み込みます。インストール済みの PersiAlgo もアンインストールします。それがインストールされている間はそちらが優先され、あなたのコピーは無視されるからです。 <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **うまくいったか確認する。** 新しい会話を始めて、*"どの PersiAlgo のコピーが読み込まれている?"* と聞きます。Claude には読み込み元のフォルダーが見えます。コピーへの変更は、次の新しい会話から反映されます。

**それからは:**
- 提案に「はい」と言うと、Claude があなたのコピーを変更し、元に戻せるステップとして保存します。次の会話では新しいバージョンが使われます。
- 変更を GitHub に残すには、*"PersiAlgo の変更を私の fork に push して"* と言います。
- 元のプロジェクトに変更を提案するには、*"その変更の pull request を開いて"* と言います。共有と同じプライバシーのルールが適用されます。
- 元のプロジェクトの最新を取り込むには、*"kuialek/persialgo の最新の変更を取り込んで、何が変わったか教えて"* と言います。

<details>
<summary><b>自分のバージョンをほかの人と共有する</b></summary>

相手は `YOUR-NAME/persialgo` を marketplace として追加し、そこから **persialgo** をインストールします。[インストール](#1-install-it-once)と同じです。ターミナルなら 1 行です:`/plugin install persialgo --marketplace YOUR-NAME/persialgo`。

相手がすでに PersiAlgo を持っている場合は、まず **persialgo** marketplace を削除します。[オフにする](#turning-it-off)と同じです(ターミナルなら `/plugin marketplace remove persialgo`)。あなたの marketplace は元のものと同じ名前で、Claude Code はすでに使われている名前で 2 つ目の marketplace を追加しません。削除すると PersiAlgo はアンインストールされますが、プロジェクトの `persi` フォルダーは残るので、メモも残ります。あとで元に戻すには、`kuialek/persialgo` で同じことをします。

変更のたびに新しいバージョン番号が必要です。そうしないと、あなたのバージョンをインストールした人には届きません。 <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ トップへ戻る</a></p>

---

## <a name="for-developers"></a>開発者向け

### <a name="layout"></a>構成
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
しくみと、すべての変更を判断する北極星:[ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md)。毎ターン Claude に伝えられること:[PROTOCOL.md](../plugins/persialgo/PROTOCOL.md)。自己改善が決して触れられないルール:[SAFETY.md](../plugins/persialgo/SAFETY.md)。

### <a name="run-from-a-clone"></a>クローンから実行する
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` は 1 セッション限りのターミナルのフラグです。デスクトップアプリでは、代わりにプラグインフォルダーを `~/.claude/skills/` にリンクします:`ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`。アプリでもターミナルでも、新しいセッションのたびに `persialgo@skills-dir` として読み込まれます。どちらの場合も、先に marketplace のコピーをアンインストールしてください。同じ名前のインストール済みプラグインが優先され、もう一方のコピーは読み飛ばされます。クローンでは、`/persialgo:improve` が承認された提案を、CHANGELOG の記載とパッチバージョンの引き上げを伴うコミットにします。

### <a name="tests"></a>テスト
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>リリース
`plugin.json` はバージョンを設定し、インストール済みのコピーをそのバージョンに固定します。変更がユーザーに届くのは、バージョンが上がったときだけです。サードパーティの marketplace はデフォルトでは自動更新されないので、ユーザーが自分で更新し(アプリの Plugins 画面、または `claude plugin update persialgo@persialgo`)、その後 `/reload-plugins` を実行するか再起動します。

### <a name="project-memory-layout"></a>プロジェクトのメモリーの構成
<details>
<summary><code>persi/</code> の各ファイルの役割と、git で無視されるもの</summary>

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

### <a name="troubleshooting-technical"></a>トラブルシューティング(技術編)
- v0.2 から PersiAlgo は Claude Code の中で mod として動き、Node.js を必要としません。だから "node not found" というエラーが PersiAlgo から出ることはありません。
- ターミナルのセッションでは、`/clear` の後の `/context` で、読み込み直したメモリーがどれだけ小さいかわかります。`claude --debug` は、失敗した PersiAlgo のフックをログに記録します。

### <a name="translations"></a>翻訳
基準は英語版の README です。[`i18n/`](./) の翻訳は、その節を一つずつたどり、コマンド、ファイル名、リンクを英語版とまったく同じに保ちます。英語版より遅れることがあります。食い違うときは英語版が正しいものとします。あなたの言語で間違いを見つけた? issue か pull request を開いてください。

各翻訳の状況と、確認・更新のしかた: [i18n/README.md](README.md)

### <a name="contributing"></a>コントリビュート
[CONTRIBUTING.md](../CONTRIBUTING.md) を見てください。コントリビューションは同じライセンスのもとで受け入れられます。pull request ごとに、どの摩擦を解消するのかを書きます。新しい振る舞いは北極星(大事なものは何も失わず、要らないものは何も読み込まない)で判断され、それに反するものは認められません。issue は公開の提案リストです。

## <a name="license"></a>ライセンス
AGPL-3.0-or-later(GNU Affero General Public License、バージョン 3 またはそれ以降の任意のバージョン)。[LICENSE](../LICENSE) を見てください。0.2.2 までのバージョンは GPL-3.0-or-later で公開されており、引き続きそのライセンスのもとにあります。

<p align="right"><a href="#readme-top">↑ トップへ戻る</a></p>
