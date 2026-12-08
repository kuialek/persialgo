<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude는 잊어버립니다. PersiAlgo는 Claude에게 노트를 줍니다.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Needs a native check](https://img.shields.io/badge/translation-needs_native_check-e3a008)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · **한국어** · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!NOTE]
> 🔍 **원어민 검토가 필요합니다.** 아직 원어민이 이 번역을 검토하지 않았습니다. 어색한 부분이 있으면 issue나 pull request를 열어 주세요.
>
> 영어 README를 AI의 도움을 받아 번역했습니다. 버튼과 화면 메시지는 실제로 보이는 그대로 영어로 두었습니다. 기준은 영어판이며, 영어판이 더 최신일 수 있습니다. PersiAlgo 0.2.3 기준 번역입니다.

Claude와의 긴 대화는 점점 느려지고 뒤죽박죽이 되며, 새 대화는 처음부터 시작합니다. PersiAlgo는 프로젝트마다 짧은 노트를 컴퓨터의 한 폴더에 적어 둡니다. 지금 무엇을 하고 있는지, 무엇을 결정했는지, 다음은 무엇인지. 모든 새 대화는 이 노트를 읽는 것으로 시작합니다. 그래서 원하는 만큼 자주 새로 시작할 수 있고, 모든 것을 다시 설명할 필요가 없습니다.

PersiAlgo의 모든 것은 한 가지 규칙을 따릅니다. **중요한 것은 하나도 잃지 않고, 필요 없는 것은 하나도 불러오지 않는다.** Claude가 읽는 단어 하나하나가 시간과 토큰을 쓰고, 당신이 다시 설명하는 데 쓰는 1분 1분도 마찬가지입니다. PersiAlgo는 한 대화에서 다음 대화로 작업을 이어 주고, 여러 대화가 동시에 열려 있을 때도 보조를 맞추게 하며, 그동안 Claude는 최대한 적게 읽습니다. ([무엇을 아껴 주나요](#what-it-saves-you))

또한 무엇이 잘못됐는지 알아차리고 스스로를 개선할 방법을 제안합니다. 당신이 허락하지 않으면 아무것도 바뀌지 않습니다.

> [!NOTE]
> 버전 0.2, 아직 테스트 중입니다. 변경이 있을 수 있습니다.

**어디서부터 시작할까요?**
- 👀 [그냥 궁금해요: 이게 뭔가요?](#what-it-does)
- ⏱️ [써 보고 싶어요 (약 5분)](#try-it-in-5-minutes)
- 🗂️ [제 프로젝트에서 쓰고 있어요](#everyday-use)
- 🍴 [나만의 PersiAlgo를 갖고 싶어요](#make-it-yours)
- 🛠️ [개발자예요](#for-developers)

---

## <a name="what-it-does"></a>무엇을 하나요

<table>
<tr>
<th width="50%">PersiAlgo 없이</th>
<th width="50%">PersiAlgo와 함께</th>
</tr>
<tr>
<td valign="top">Claude와 한 시간 동안 무언가를 작업합니다. 대화가 길어지고, Claude가 흐름을 놓치기 시작하며, 답변마다 비용이 늘어납니다. Claude가 매번 대화 전체를 다시 읽기 때문입니다. 새 대화를 시작하면 Claude는 당신이 무엇을 하고 있었는지 전혀 모릅니다.</td>
<td valign="top">작업하는 동안 Claude는 현재 상황을 한 페이지로 정리한 요약과 결정 일지를 함께 적어 둡니다. 작업이 끝나면 Claude는 <b>"↻ Good reset point"</b>라고 말합니다. 새 대화를 시작하면 Claude는 멈춘 곳에서 이어 갑니다. 옛 대화가 아니라 노트에서 시작하기 때문입니다.</td>
</tr>
</table>

### <a name="how-it-works"></a>작동 방식

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 Claude와 대화합니다"] --> B["📓 Claude가 작업하면서<br/>노트를 최신으로 유지합니다"]
    B --> C{"작업이 끝났나요, 아니면<br/>대화가 길어졌나요?"}
    C -- "아직" --> A
    C -- "네" --> D["↻ Good reset point:<br/>/clear를 입력합니다"]
    D --> E["✨ 새 대화가 노트와<br/>최근 세 번의<br/>주고받기를 읽습니다"]
    E --> A
```

### <a name="what-it-saves-you"></a>무엇을 아껴 주나요
- **다시 설명하기.** 새 대화는 노트에서 시작하므로 프로젝트를 다시 이야기할 필요가 없고, Claude도 첫 답변들을 상황 파악에 쓰지 않습니다.
- **부풀어 오른 대화.** Claude는 답변할 때마다 대화 전체를 다시 읽기 때문에, 긴 대화는 매번 비용이 늘고 뒤죽박죽이 됩니다. PersiAlgo는 언제 새로 시작할지 알려 주고, 새로 시작해도 중요한 것은 잃지 않습니다.
- **압축이 버리는 것.** 대화가 가득 차면 Claude Code는 대화를 압축합니다. 앞의 내용을 스스로 요약하는데, 이때 필요했던 세부 사항이 사라질 수 있습니다. PersiAlgo를 쓰면 그 대신 좋은 때에 새로 시작하고, 이어지는 내용은 일부러 적어 둔 것이라 당신이 읽고 고칠 수 있는 곳에 있습니다. 그래도 압축이 일어나면 Claude는 다음 메시지와 함께 노트를 다시 읽습니다.
- **너무 많이 읽기.** Claude는 작은 파일 몇 개로 시작하고, 질문에 필요할 때만 다른 것을 엽니다. 일지는 통째로 읽지 않고 검색합니다.
- **어긋나는 대화.** 한 프로젝트에 열린 여러 대화는 노트 하나를 공유하고, 번갈아 업데이트하며, 서로의 최신 작업을 봅니다. 그래서 모두 같은 상황을 알고 있습니다.

양쪽을 저울질합니다. 다시 설명하는 수고를 덜어 준다면 토큰 몇 개는 쓸 가치가 있고, "혹시 몰라서" 불러오는 것은 없습니다.

### <a name="how-is-this-different-from-claudes-own-memory"></a>Claude 자체의 메모리와는 무엇이 다른가요?

Claude는 이미 몇 가지를 기억합니다. PersiAlgo는 다른 일을 하며, 다른 것들과 나란히 작동합니다. 아무것도 끌 필요가 없습니다.

|  | Claude 앱 메모리 (Chat) | Claude Code 자체 메모리 | PersiAlgo |
|---|---|---|---|
| **용도** | Claude 앱에서 채팅하기 | Claude Code, 모든 프로젝트 공통 | Claude Code, 한 번에 한 프로젝트 |
| **무엇을 저장하나** | 당신에 관한 주제: 역할, 선호, 진행 중인 일 | 당신이 Claude를 위해 쓰는 규칙(CLAUDE.md)과, Claude가 당신과 당신의 프로젝트에 대해 남기는 메모 | 이 프로젝트가 지금 어디까지 왔는지, 결정과 그 이유, 잘못된 점, 그리고 모든 주고받기를 그대로 기록한 일지 |
| **어디에 저장되나** | 당신의 Claude 계정 | CLAUDE.md는 프로젝트 안에 있습니다. Claude 자체 메모는 홈 폴더의 숨김 폴더에 있습니다 | 프로젝트 안, 작업 바로 옆의 `persi` 폴더 |
| **새 대화가 시작할 때 갖는 것** | 당신에 대해 기억하는 것 | 당신의 규칙과 Claude의 메모 | 프로젝트의 현재 상태, 그리고 최근 세 번의 주고받기 |
| **새로 시작할 때를 알려 줌** | ❌ 아니요 | ❌ 아니요 | ✅ 예 |
| **스스로 개선함** | ❌ 아니요 | ❌ 아니요 | ✅ 자신에 대한 변경을 제안하고, 당신이 하나씩 승인합니다 |

한마디로, Claude의 메모리는 **당신**에 관한 것입니다. PersiAlgo는 **프로젝트**에 관한 것입니다. 오늘 어디까지 왔는지, 무엇이 결정됐는지, 다음은 무엇인지.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>그럼 다른 메모리 도구와는 무엇이 다른가요?

AI 어시스턴트에게 메모리를 주는 방법은 많이 나와 있습니다. 대부분은 네 가지 중 하나에 속합니다.

<details>
<summary><b>네 가지 비교하기</b></summary>

| 종류 | 예 | 작동 방식 | PersiAlgo와 비교 |
|---|---|---|---|
| **직접 쓰는 규칙 파일** | CLAUDE.md, AGENTS.md, Cursor 규칙 | 어시스턴트가 시작할 때 읽는 지시문 텍스트 파일 | "always reply in British English" 같은 오래가는 규칙에 아주 좋습니다. 하지만 직접 다시 쓰지 않는 한 작업이 어디까지 왔는지는 추적하지 않습니다. PersiAlgo는 CLAUDE.md에 한 줄을 추가하고, 바뀌는 부분은 `persi`에 둡니다 |
| **업데이트를 부탁하는 노트 파일** | Cline의 Memory Bank | 텍스트 파일 몇 개. 새로 고치고 싶을 때 "update memory bank"라고 말합니다 | PersiAlgo와 가장 가까운 친척: 읽을 수 있는 평범한 파일입니다. 차이점은, PersiAlgo는 부탁하지 않아도 작업하면서 노트를 업데이트하고, 일지를 스스로 쓰며, 언제 새로 시작할지 알려 준다는 것입니다 |
| **어시스턴트가 스스로 남기는 메모** | Claude Code의 자동 메모리 | 무엇을 저장할지 어시스턴트가 정하며, 프로젝트 밖의 숨김 폴더에 둡니다 | 관리할 필요가 전혀 없지만 눈에 보이지 않습니다. PersiAlgo의 노트는 프로젝트 안에 있어서 보고, 고치고, 가지고 다닐 수 있습니다 |
| **메모리 데이터베이스** | claude-mem 플러그인. 앱을 만드는 개발자용: Mem0, Zep, Letta | 일어난 일을 데이터베이스에 담아 두었다가 나중에 관련 부분을 꺼내 옵니다 | 강력하고 자동이지만, 그냥 열어서 한 줄을 고칠 수는 없고, 일부는 백그라운드에서 추가 소프트웨어를 돌려야 합니다. PersiAlgo는 평범한 텍스트 파일일 뿐 그 이상은 없습니다 |

</details>

PersiAlgo의 차별점은 이 조합입니다. 읽을 수 있는 노트이고, 알아서 최신으로 유지되며, 관련 있는 것만 불러오고, 언제 새로 시작할지 알려 주고, 당신의 승인으로 점점 좋아집니다.

**다른 것들과 함께 쓸 수 있나요?** 규칙 파일과 Claude 자체 메모리: 네, PersiAlgo는 그것들과 나란히 쓰도록 만들어졌습니다. 프로젝트 메모는 `persi`에, 당신에 관한 사실은 Claude 자체 메모리에 두라고 Claude에게 알려 주므로, 같은 것이 두 번 저장되지 않습니다. 다른 메모리 플러그인도 쓸 수는 있지만, 그러면 대화마다 시작할 때 두 시스템이 메모를 불러옵니다. Claude가 읽을 양이 늘고, 같은 메모가 두 곳에 생길 수도 있습니다. 하나씩 시도해 보세요. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>안전한가요? 비용은요?
- 🔒 **노트는 당신의 컴퓨터에 남습니다.** 프로젝트 폴더에 있는 평범한 텍스트 파일입니다. 열어 보고, 읽고, 고치세요.
- 📵 **PersiAlgo는 스스로 어디에도 아무것도 보내지 않습니다.** 컴퓨터 밖으로 나갈 수 있는 것은 당신이 공유하기로 고른 개선 아이디어뿐입니다. 먼저 정확한 문구를 보여 주며, 당신이 허락하지 않으면 아무것도 나가지 않습니다.
- 🆓 **무료이며 오픈 소스입니다** (AGPL 라이선스). Claude Code가 필요하며, 이는 Claude 유료 요금제(Pro 이상)에 포함됩니다. 무료 요금제에는 포함되지 않습니다.
- 🪶 **가볍습니다.** 각 대화를 시작할 때 Claude가 읽는 노트는 최대 10,000자, 약 세 페이지입니다. 일지를 쓰는 데는 비용이 들지 않습니다. PersiAlgo가 Claude에게 부탁하지 않고 직접 쓰기 때문입니다.
- ↩️ **되돌리기 쉽습니다.** `persi` 폴더를 지우면 프로젝트는 원래대로 돌아옵니다.

<p align="right"><a href="#readme-top">↑ 맨 위로</a></p>

---

## <a name="try-it-in-5-minutes"></a>5분 만에 써 보기

### <a name="what-you-need"></a>필요한 것
- Mac 또는 Windows용 **Claude 데스크톱 앱**([다운로드](https://claude.com/download)), 로그인한 상태.
- **Claude 유료 요금제**(Pro 이상). Claude Code는 무료 요금제에 포함되지 않습니다.
- 그 앱의 **Code** 탭. 이것이 Claude Code입니다. 컴퓨터의 폴더에 있는 파일로 작업하는 Claude의 한 부분입니다.

> [!NOTE]
> **Claude Code 전용입니다.** PersiAlgo는 Claude Code 플러그인이라서 Claude 데스크톱 앱의 Code 탭과 터미널의 Claude Code에서 작동합니다. 앱의 Chat이나 claude.ai에서는 작동하지 않습니다. 그곳에서는 Claude Code 플러그인이 실행되지 않기 때문입니다.

### <a name="1-install-it-once"></a>1. 설치하기 (한 번만)
1. Code 탭에서 메시지 상자 옆의 <b>+</b>를 클릭한 다음 **Plugins**를 클릭합니다.
2. **Add marketplace**를 고르고 `kuialek/persialgo`를 입력합니다. (marketplace는 플러그인 목록이며, 이 목록에 PersiAlgo가 들어 있습니다.)
3. **persialgo** 플러그인을 설치합니다.

> [!IMPORTANT]
> **나를 위해 설치하세요.** **Install**을 그대로 누르거나 메뉴에서 **Install for me**를 고르면 PersiAlgo가 모든 프로젝트에 있게 됩니다. 나머지 두 선택지, <b>Install for project (shared)</b>와 <b>Install for project (personal)</b>는 PersiAlgo를 한 폴더에만 넣기 때문에, 켜기 막대가 다른 곳에서는 절대 나타나지 않습니다.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

다른 플러그인 **appbuildalgo**는 지금은 건너뛰어도 됩니다([무엇인가요](#add-on-appbuildalgo)).

<details><summary>터미널에서 Claude Code를 쓰나요?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. 연습용 프로젝트 만들기
프로젝트는 그냥 폴더입니다. 빈 폴더를 하나 만드세요. 예를 들어 문서 폴더에 `trip-planner`를 만듭니다. 그다음 Code 탭에서 새 세션을 시작합니다. 환경 선택기 옆의 프로젝트 폴더 선택 버튼을 클릭하고 그 폴더를 고르세요. (앱의 그곳에서 고르세요. 터미널에 폴더 경로를 입력해도 열리지 않습니다.) 문서 폴더가 아니라 `trip-planner` 자체를 고르세요. [이게 왜 중요한가요](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>3. PersiAlgo 켜기
메시지 상자 위의 막대에 **PersiAlgo isn't on in this project**라고 표시됩니다. **Turn on**을 누르세요.

> [!TIP]
> **아무 일도 일어나지 않으면:** `/persialgo:init`를 입력하고 Enter를 누르세요. (버전 0.2.0에서 있던 문제이며 0.2.1에서 고쳐졌습니다.)

Claude가 **Lite**와 **Obsidian** 중 어느 에디션을 원하는지 묻습니다. Lite라고 답하세요([차이가 뭔가요?](#lite-or-obsidian)). 이어서 짧은 질문을 최대 세 개 합니다. 프로젝트가 무엇인지, 지금 무엇을 하고 있는지, 절대 하면 안 되는 일이 있는지. 각각 한 문장이면 충분합니다.

### <a name="4-watch-it-remember"></a>4. 기억하는 모습 보기
1. Claude에게 무언가를 말해 보세요. 예를 들어 *"5월에 리스본에서 나흘을 보낼 계획이에요. 예산은 800유로. 박물관은 별로예요."* 잠시 그 이야기를 나눕니다.
2. `/clear`를 입력하고 Enter를 누릅니다. 그러면 새 대화가 시작되고, 이전 대화는 Claude의 시야에서 사라집니다.
3. 이렇게 물어보세요: *"우리 어디까지 했지?"*

Claude는 노트를 보고 답합니다. 리스본, 5월, 800유로, 박물관 없음. 이것이 PersiAlgo가 일하는 모습입니다. 🎉

### <a name="what-youll-see"></a>보게 될 것

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| 위치 | 표시 내용 | 의미 |
|---|---|---|
| 메시지 상자 위 | **PersiAlgo isn't on in this project**와 두 버튼 **Turn on**, **Not in this project** | PersiAlgo가 설치되어 있지만 이 폴더에서는 아직 켜지지 않았습니다 |
| 메시지 상자 위, 첫 메시지 전 | <b>PersiAlgo · 2 recent conversations here. Load at start:</b>와 **Standard**, **All recent**, **None** | 이 프로젝트에 다른 대화가 있습니다. Standard는 그 대화들의 짧은 목록을 불러오고(`/clear` 후라면 지운 대화의 끝부분도), All recent는 가장 최근의 주고받기를 불러오며, None은 아무것도 불러오지 않습니다. 무시하면 Standard가 적용됩니다 |
| 메시지 상자 아래 | **PersiAlgo on · 3 since reset · 18% full** | 켜져 있습니다. 첫 번째 숫자는 마지막으로 새로 시작한 뒤의 주고받기 횟수이고, 두 번째는 이 대화가 얼마나 찼는지를 나타냅니다 |
| 답변의 끝 | **↻ Good reset point: type /clear.** | 새 대화를 시작하기 좋은 때 |
| 답변의 끝 | **PersiAlgo proposal: … Approve?** | Claude에게 PersiAlgo 자체를 개선할 아이디어가 있습니다. 예 또는 아니요로 답하세요 |
| 프로젝트 폴더 안 | 새로운 **persi** 폴더 | 노트입니다([안에 무엇이 있나요](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ 맨 위로</a></p>

---

## <a name="everyday-use"></a>일상적인 사용

### <a name="the-rhythm"></a>리듬
1. Code 탭에서 **프로젝트 폴더를 열고** 평소처럼 대화하세요.
2. **Claude가 ↻ Good reset point라고 하면 `/clear`를 입력하세요.** Claude는 작업이 끝났을 때, 주제를 바꿀 때, 대화가 길어졌을 때 그렇게 말합니다(PersiAlgo는 12번 주고받은 뒤나 대화가 절반쯤 찼을 때 Claude에게 알려 줍니다). 중요한 것은 잃지 않습니다.
3. **언제든 돌아와서,** 내일이든 다음 달이든, *"우리 어디까지 했지?"* 하고 물어보세요.

프로젝트마다 폴더를 하나씩 두세요. 각 폴더가 자기 노트를 갖습니다.

### <a name="open-the-projects-own-folder"></a>프로젝트 자체의 폴더 열기
PersiAlgo는 세션을 연 폴더에서 일하고, 노트(`persi`)를 바로 그 안에 둡니다. 그러니 항상 프로젝트 자체의 폴더를 여세요. 예: `~/Documents/trip-planner`:

```
~/Documents/              ✗ 위 폴더 말고
└── trip-planner/         ✓ 이걸 여세요
    ├── persi/            ← 노트는 여기 삽니다
    └── photos/           ✗ 안쪽 폴더도 말고
```

- **위 폴더가 아닙니다** (`~/Documents`). PersiAlgo가 문서 폴더 전체에 노트 하나만 두어 프로젝트들이 뒤섞이고, `trip-planner` 안의 노트는 보지 못합니다.
- **안쪽 폴더도 아닙니다** (`~/Documents/trip-planner/photos`). PersiAlgo는 `photos`에서 노트를 찾다가 못 찾으면 거기서 켜자고 제안하는데, 그러면 두 번째 노트가 생깁니다. 켜 둔 게 확실한 폴더에서 **PersiAlgo isn't on in this project**가 보인다면, 아마 잘못된 폴더를 연 것입니다.

한 프로젝트에서 여러 대화를 동시에 열어 둘 수 있습니다. 대화마다 자기 일지와 카운트를 갖고, 노트는 함께 씁니다. `state.md`는 번갈아 고치며, 다른 대화가 그것을 고치면 Claude에게 알려 줍니다.

### <a name="commands"></a>명령어
외울 필요는 없습니다. `/clear`와 `/persialgo:scout`를 빼면, *"여기서 PersiAlgo 켜 줘"*나 *"그 아이디어를 PersiAlgo 프로젝트에 보내 줘"*처럼 평소 말로 부탁해도 됩니다.

| 입력할 것 | 무엇을 하나요 | 언제 쓰나 | 누가 시작할 수 있나 |
|---|---|---|---|
| **Turn on** 버튼 또는 `/persialgo:init` | 이 폴더에 `persi` 노트를 만들고, 채우기 위해 몇 가지를 묻습니다 | 프로젝트마다 한 번 | 당신, 또는 당신이 부탁할 때 Claude |
| **Not in this project** 버튼 | 이 폴더에서 켜기 막대를 영구히 숨깁니다 | 노트가 필요 없는 폴더용. 나중에 그곳에서 `/persialgo:init`를 입력할 수도 있습니다 | 당신 |
| `/clear` | 새 대화를 시작합니다. 노트는 남습니다 | Claude가 ↻ Good reset point라고 할 때, 또는 다른 일로 넘어갈 때 | **당신만** |
| `/persialgo:improve` | 잘못된 일을 PersiAlgo 개선 제안으로 바꾸거나, 승인한 제안을 실행합니다 | **PersiAlgo proposal**에 예라고 한 뒤, 또는 가끔 잘못된 일을 돌아볼 때 | 당신, 또는 당신이 예라고 할 때 Claude |
| `/persialgo:share` | 개인정보 점검과 당신의 승인을 거친 뒤 개선 아이디어 하나를 GitHub의 PersiAlgo 프로젝트로 보냅니다([자세히](#2-share-ideas-back)) | 모두의 PersiAlgo도 좋아지길 바랄 때 | 당신, 또는 당신이 예라고 할 때 Claude |
| `/persialgo:scout` | AI 도구의 새 소식을 웹에서 찾아보고, PersiAlgo가 그것을 어떻게 활용할지 함께 이야기합니다. 제안만 하고, 아무것도 바꾸지 않습니다 | 가끔, 이를테면 한 달에 한 번 | **당신만**: 직접 입력하세요 |
| `/appbuildalgo:build` *만들 것* | 중간중간 점검하면서 기능을 한 단계씩 만듭니다([애드온](#add-on-appbuildalgo)) | 더 큰 개발 작업, 애드온을 설치했다면 | 당신, 또는 당신이 부탁할 때 Claude |

### <a name="whats-in-the-persi-folder"></a>persi 폴더 안에 있는 것
| 파일 | 무엇인가 | 수정해도 되나요? |
|---|---|---|
| `state.md` | 한 페이지: 프로젝트가 무엇인지, 지금 무슨 일이 있는지, 다음은 무엇인지, 열린 질문, 피해야 할 것. 작업이 진행되면서 Claude가 업데이트합니다 | 예. 틀린 게 있으면 고치거나 Claude에게 말하세요 |
| `CONTEXT-MAP.md` | Claude를 위한 이정표: "X 얘기를 하면 Y를 봐". Claude는 이정표가 맞을 때만 파일을 열기 때문에 매번 전부 읽지 않습니다 | 예. 또는 *"이정표 추가해 줘: 예산 얘기를 하면 budget.md를 봐"*라고 말하세요 |
| `decisions.md` | 결정과 그 이유의 일지. 덧붙이기만 합니다 | 원하면 덧붙이세요. 옛 줄은 다시 쓰지 마세요 |
| `friction-log.md` | 잘못된 일들. 예를 들어 Claude가 잘못 이해했거나 같은 일을 다시 한 경우. PersiAlgo는 여기서 배웁니다 | 원하면 덧붙이세요 |
| `thread.md` | 이곳의 모든 대화 중 가장 최근 세 번의 주고받기, 자동으로 기록됩니다 | 그대로 두세요: PersiAlgo가 씁니다 |
| `log/` | 모든 주고받기를 그대로 기록한 일지, 대화와 날짜마다 파일 하나 | 그대로 두세요: PersiAlgo가 씁니다 |
| `settings.json` | 각 대화를 시작할 때 PersiAlgo가 얼마나 불러올지(`limits`, 글자 수 기준 500~30,000)와, 다른 대화에서 무엇을 불러올지(`recentAtStart`: `auto`, `all`, `none`). 한도가 높을수록 모든 대화에서 토큰이 더 듭니다 | 예. 0.2.2 이전에 시작한 프로젝트에는 없습니다. 템플릿에서 복사하거나 Claude에게 부탁하세요 |
| `PRIVATE.md` | 선택 사항. 이 파일이 있으면 PersiAlgo는 이 프로젝트의 어떤 것도 공유하자고 제안하지 않습니다 | 만들거나 지우세요 |
| `OBSIDIAN.md` | 선택 사항. Obsidian 에디션을 켭니다 | 만들거나 지우세요 |

### <a name="lite-or-obsidian"></a>Lite일까요, Obsidian일까요?
- **Lite**(기본값): 평범한 텍스트 파일. 어떤 앱에서도 열리고, GitHub에서도 보기 좋게 표시됩니다.
- **Obsidian**: 같은 파일에 더해, 노트 앱 [Obsidian](https://obsidian.md)용 이정표 마인드맵(`persi/map.canvas`)이 있습니다. PersiAlgo는 답변할 때마다 이것을 다시 그립니다. 바꾸려면 `persi/OBSIDIAN.md`를 추가하거나 지우세요.

두 에디션 모두 같은 노트를 쓰므로, 모든 개선이 양쪽에 도움이 됩니다.

### <a name="private-projects"></a>비공개 프로젝트
- PersiAlgo 자체는 당신의 노트를 어디에도 보내지 않습니다.
- 프로젝트가 git에 있고 어딘가로 push한다면, `state.md`, `decisions.md`와 노트의 다른 페이지도 함께 갑니다. 프로젝트의 일부이기 때문입니다. 그대로 기록한 일지(`log/`, `thread.md`)는 기본적으로 당신의 컴퓨터에 남습니다.
- 어떤 프로젝트에서 공유하자는 질문을 아예 받고 싶지 않나요? 물어볼 때 **Never from this project**라고 답하거나 `persi/PRIVATE.md`를 만드세요.

### <a name="add-on-appbuildalgo"></a>애드온: appBuildAlgo
앱이나 코드를 만들기 위한 것입니다. 원하는 것을 설명하면 네 명의 도우미가 번갈아 일합니다:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 비평가<br/>계획을 점검하고,<br/>불분명한 것을 묻습니다"] --> B["🔨 빌더<br/>만듭니다"]
    B --> V["🧪 검증자<br/>테스트합니다"]
    V -- "실패 (최대 3회)" --> B
    V -- "통과" --> D["📝 기록자<br/>한 일을 정리합니다"]
```

위험한 단계 전에는 당신이 `persi/APPROVALS.md`에서 관리하는 목록을 바탕으로 묻습니다. 프로젝트에서 PersiAlgo가 켜져 있어야 합니다. 같은 marketplace에서 **appbuildalgo**를 설치한 다음 `/appbuildalgo:build`를 입력하고 무엇을 만들지 말하세요.

### <a name="turning-it-off"></a>끄기
- **한 프로젝트에서:** `persi` 폴더를 지우거나 이름을 바꾸세요. PersiAlgo는 `CLAUDE.md`에 노트를 가리키는 줄도 하나 추가했습니다. 그 줄도 지워도 됩니다.
- **모든 곳에서:** **+** → **Plugins** → **Manage plugins**를 클릭하고 persialgo를 찾아 제거하세요. 앱은 무엇이든 제거하기 전에 <b>Remove plugin?</b>이라고 묻습니다. **persialgo** marketplace를 제거하면 한 번에 같은 결과가 됩니다. marketplace를 제거하면 그 플러그인도 제거되기 때문입니다. 터미널에서는: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>뭔가 이상할 때
- **Turn on을 눌러도 아무 일도 없었다:** `/persialgo:init`를 입력하고 Enter를 누르세요. PersiAlgo를 0.2.1 이상으로 업데이트하면 버튼이 고쳐집니다.
- **메시지 상자 아래에 "PersiAlgo on" 줄이 없다:** PersiAlgo가 켜진 폴더에서만 보입니다. `/clear`를 입력하고 Claude의 다음 답변 뒤에 다시 보세요.
- **다른 프로젝트에서 PersiAlgo가 보이지 않는다:** 아마 한 프로젝트에만 설치된 것입니다. 제거한 다음 **Install** 또는 **Install for me**로 다시 설치하세요.
- **Claude가 뭔가를 잊은 것 같다:** *"persi/state.md에 뭐라고 쓰여 있어?"*라고 물어보세요. Claude가 파일을 열지 않고 답한다면 PersiAlgo는 작동 중이고 페이지가 오래된 것뿐입니다. *"지금 상황으로 state.md를 업데이트해 줘"*라고 말하세요.
- **그래도 안 되나요?** Claude에게 *"이 대화에 PersiAlgo가 로드돼 있어?"*라고 물어보세요. PersiAlgo의 노트가 도착했는지 Claude가 볼 수 있습니다.

<p align="right"><a href="#readme-top">↑ 맨 위로</a></p>

---

## <a name="make-it-yours"></a>나만의 것으로 만들기

세 단계가 있고, 어느 단계에서든 멈춰도 됩니다.

### <a name="1-shape-it-as-you-go-no-setup"></a>1. 쓰면서 다듬기 (설정 없음)
- **제안에 답하세요.** 모든 <b>PersiAlgo proposal: … Approve?</b>는 당신에게 잘못된 무언가에서 나옵니다. 예라고 하면 Claude가 `/persialgo:improve`를 실행합니다. 설치된 PersiAlgo는 업데이트할 때마다 교체되므로 스스로를 바꿀 수 없습니다. 대신 Claude가 아이디어를 프로젝트에 보내자고 제안합니다(2단계). 자신만의 사본이 생기면(3단계), 예 한 번으로 그 사본이 바로 바뀝니다.
- 자주 다시 찾는 파일을 위해 `CONTEXT-MAP.md`에 **이정표를 추가하세요**.
- 가끔 **`/persialgo:scout`를 실행해서** 도움이 될 만한 AI 도구 소식을 들어 보세요.

### <a name="2-share-ideas-back"></a>2. 아이디어 돌려주기
제안을 승인하면 PersiAlgo는 그것을 누구나 읽을 수 있는 공개 아이디어(GitHub "issue")로 프로젝트에 보낼 수 있습니다. 그렇게 모든 사본이 PersiAlgo를 개선하는 데 보탬이 됩니다.
- Claude는 먼저 묻고, 무엇이든 나가기 전에 정확한 문구를 보여 줍니다. 예 한 번은 아이디어 하나에만 해당합니다.
- 문구는 문제를 일반적인 말로만 설명합니다. 내장된 점검이 파일 경로, 프로젝트 이름과 사람 이름, 이메일 주소, 링크, 키를 찾아내고, 당신에게 묻기 전에 빼냅니다.
- 보내는 사람은 당신입니다. Claude가 미리 채워진 GitHub 페이지 링크를 주고, 당신이 **Submit**을 누르기 전에는 아무것도 보내지지 않습니다. 무료 GitHub 계정이 필요합니다. (GitHub 명령줄 도구를 쓴다면, 당신이 허락한 뒤 Claude가 대신 보낼 수 있습니다.)

### <a name="3-get-your-own-copy"></a>3. 나만의 사본 갖기
나만의 사본이 있으면 제안에 예라고 하는 즉시 PersiAlgo가 바뀌고, 무엇을 넣을지 직접 정하며, 내 버전을 다른 사람과 공유할 수 있습니다.

**GitHub만이 아니라 컴퓨터에 사본이 있어야 하는 이유:** 플러그인을 설치하면 앱이 자체 사본을 갖고 업데이트할 때마다 교체하므로, PersiAlgo는 그 사본을 바꿀 수 없습니다. 스스로를 개선하려면 앱이 당신의 폴더에서 바로 불러오는 사본이 필요합니다. GitHub의 fork는 그 사본을 백업하고 공유하는 곳입니다.

> [!NOTE]
> **라이선스를 쉬운 말로:** PersiAlgo를 사용하고, 바꾸고, 공유해도 됩니다. 바꾼 버전을 공유한다면 같은 라이선스(AGPL-3.0-or-later)로, 소스와 함께 공유하세요. 바꾼 버전을 네트워크를 통해 다른 사람들을 위해 운영한다면, 예를 들어 온라인 서비스 안에서라면, 그들에게도 소스를 제공하세요.

무료 GitHub 계정이 **필요합니다**.

1. **GitHub에 사본 만들기.** [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo)를 열고 **Fork**를 누르세요. 이제 `github.com/YOUR-NAME/persialgo`가 생겼습니다.
2. **Claude에게 설정을 맡기세요.** 아무 폴더에서나 Code 탭을 열고 이렇게 말하세요:
   > *PersiAlgo를 github.com/YOUR-NAME/persialgo로 fork했어. 내 홈 폴더의 persialgo라는 폴더에 내려받고, Claude 앱이 설치된 것 대신 내 사본을 불러오도록 설정해 줘. 각 단계를 하기 전에 설명해 줘.*

   Claude가 사본을 내려받고, 그 플러그인 폴더를 `~/.claude/skills/`에 연결합니다. 앱은 새 세션마다 이곳에서 개인 플러그인을 가져옵니다. 설치된 PersiAlgo도 제거합니다. 그것이 설치되어 있는 동안에는 그쪽이 우선이고 당신의 사본은 무시되기 때문입니다. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **잘 됐는지 확인하세요.** 새 대화를 시작하고 *"어떤 PersiAlgo 사본이 로드돼 있어?"*라고 물어보세요. Claude는 어느 폴더에서 불러왔는지 볼 수 있습니다. 사본의 변경 사항은 다음 새 대화부터 적용됩니다.

**그 뒤로는:**
- 제안에 예라고 하면 Claude가 사본을 바꾸고, 되돌릴 수 있는 단계로 저장합니다. 다음 대화에서는 새 버전을 씁니다.
- 변경 사항을 GitHub에 남기려면 *"내 PersiAlgo 변경 사항을 내 fork에 push해 줘"*라고 말하세요.
- 원래 프로젝트에 변경을 제안하려면 *"그 변경으로 pull request를 열어 줘"*라고 말하세요. 공유할 때와 같은 개인정보 규칙이 적용됩니다.
- 원본의 최신 내용을 가져오려면 *"kuialek/persialgo의 최신 변경 사항을 가져오고 무엇이 바뀌었는지 알려 줘"*라고 말하세요.

<details>
<summary><b>내 버전을 다른 사람과 공유하기</b></summary>

그들은 `YOUR-NAME/persialgo`를 marketplace로 추가하고, 거기서 **persialgo**를 설치합니다. [설치하기](#1-install-it-once)와 똑같습니다. 터미널에서는 한 줄입니다: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

이미 PersiAlgo가 있다면, 먼저 **persialgo** marketplace를 제거합니다. [끄기](#turning-it-off)와 같습니다(터미널에서는 `/plugin marketplace remove persialgo`). 당신의 marketplace는 원본과 이름이 같고, Claude Code는 이미 쓰이는 이름으로 두 번째 marketplace를 추가하지 않습니다. 제거하면 PersiAlgo가 제거되지만, 그들의 프로젝트에는 `persi` 폴더가 남으므로 메모도 남습니다. 나중에 원본으로 돌아가려면 `kuialek/persialgo`로 같은 일을 하면 됩니다.

변경할 때마다 새 버전 번호가 필요합니다. 그렇지 않으면 당신의 버전을 설치한 사람들은 그 변경을 받지 못합니다. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ 맨 위로</a></p>

---

## <a name="for-developers"></a>개발자를 위해

### <a name="layout"></a>구조
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
작동 방식과, 모든 변경을 판단하는 북극성: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). 매 턴 Claude에게 전달되는 내용: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). 자기 개선이 절대 건드릴 수 없는 규칙: [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>클론에서 실행하기
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir`는 한 세션에만 적용되는 터미널 플래그입니다. 데스크톱 앱에서는 대신 플러그인 폴더를 `~/.claude/skills/`에 연결하세요: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. 앱과 터미널 모두에서 새 세션마다 `persialgo@skills-dir`로 로드됩니다. 어느 쪽이든 먼저 marketplace 사본을 제거하세요. 같은 이름의 설치된 플러그인이 우선하고, 다른 사본은 건너뜁니다. 클론에서는 `/persialgo:improve`가 승인된 제안을 CHANGELOG 항목과 패치 버전 올림이 포함된 커밋으로 바꿉니다.

### <a name="tests"></a>테스트
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>릴리스
`plugin.json`은 버전을 정하고, 설치된 사본을 그 버전에 고정합니다. 변경은 버전이 올라갈 때만 사용자에게 닿습니다. 서드파티 marketplace는 기본적으로 자동 업데이트되지 않으므로, 사용자가 직접 업데이트하고(앱의 Plugins 화면이나 `claude plugin update persialgo@persialgo`), 그다음 `/reload-plugins`를 실행하거나 다시 시작합니다.

### <a name="project-memory-layout"></a>프로젝트 메모리 구조
<details>
<summary><code>persi/</code>의 각 파일이 하는 일과, git이 무시하는 파일</summary>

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

### <a name="troubleshooting-technical"></a>문제 해결 (기술)
- v0.2부터 PersiAlgo는 Claude Code 안에서 mod로 실행되며 Node.js가 필요 없습니다. 그래서 "node not found" 오류가 PersiAlgo에서 나올 수는 없습니다.
- 터미널 세션에서 `/clear` 다음에 `/context`를 실행하면 다시 불러온 메모리가 얼마나 작은지 볼 수 있고, `claude --debug`는 실패한 PersiAlgo hook을 로그로 남깁니다.

### <a name="translations"></a>번역
기준은 영어 README입니다. [`i18n/`](./)의 번역은 그 섹션을 하나하나 따르며, 명령어, 파일 이름, 링크를 영어판과 똑같이 유지합니다. 영어판보다 늦을 수 있습니다. 서로 다르면 영어판이 맞습니다. 당신의 언어에서 오류를 발견했나요? issue나 pull request를 열어 주세요.

각 번역의 상태와 검토·업데이트 방법: [i18n/README.md](README.md).

### <a name="contributing"></a>기여하기
[CONTRIBUTING.md](../CONTRIBUTING.md)를 보세요. 기여는 같은 라이선스로 받으며, 각 pull request는 어떤 마찰을 해결하는지 밝힙니다. 새로운 동작은 북극성(중요한 것은 하나도 잃지 않고, 필요 없는 것은 하나도 불러오지 않는다)으로 판단하고, 그것에 어긋나는 것은 허용되지 않으며, issue는 공개 제안 목록입니다.

## <a name="license"></a>라이선스
AGPL-3.0-or-later (GNU Affero General Public License, 버전 3 또는 그 이후의 모든 버전). [LICENSE](../LICENSE)를 보세요. 0.2.2까지의 버전은 GPL-3.0-or-later로 공개되었으며, 계속 그 라이선스를 따릅니다.

<p align="right"><a href="#readme-top">↑ 맨 위로</a></p>
