<a name="readme-top"></a>

<div dir="rtl">

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>ينسى Claude. ويمنحه PersiAlgo دفترًا.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Needs a native check](https://img.shields.io/badge/translation-needs_native_check-e3a008)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · **العربية** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!NOTE]
> 🔍 **تحتاج إلى مراجعة من متحدث أصلي.** لم يراجع أي متحدث أصلي هذه الترجمة بعد. إذا بدا لك شيء غير سليم، فافتح issue أو pull request.
>
> تُرجم هذا الملف من ملف README الإنجليزي بمساعدة الذكاء الاصطناعي. تركنا الأزرار والرسائل التي تظهر على الشاشة بالإنجليزية كما ستراها. النسخة الإنجليزية هي المرجع، وقد تكون أحدث. مترجمة لإصدار PersiAlgo 0.2.3.

تصبح المحادثات الطويلة مع Claude بطيئة ومشوشة، وتبدأ كل محادثة جديدة من الصفر. يحتفظ PersiAlgo بدفتر قصير لكل مشروع، في مجلد على جهازك: ما الذي تعمل عليه، وما الذي قررته، وما الخطوة التالية. وتبدأ كل محادثة جديدة بقراءته. لذلك يمكنك أن تبدأ من جديد متى شئت، ولن تضطر أبدًا إلى شرح كل شيء مرة أخرى.

يسير كل شيء في PersiAlgo على قاعدة واحدة: **لا تُضِع شيئًا مهمًا، ولا تُحمِّل شيئًا غير مهم.** كل كلمة يقرؤها Claude تكلّف وقتًا ورموزًا (tokens)، وكذلك كل دقيقة تقضيها في إعادة الشرح. يُبقي PersiAlgo عملك متصلًا من محادثة إلى التالية، ومتزامنًا عندما تُفتح عدة محادثات معًا، بينما يقرأ Claude أقل قدر ممكن. ([ما الذي يوفّره عليك](#what-it-saves-you))

وهو أيضًا يلاحظ ما يسوء ويقترح طرقًا لتحسين نفسه. ولا يتغير شيء دون موافقتك.

> [!NOTE]
> الإصدار 0.2، ما زال قيد الاختبار. توقّع تغييرات.

**من أين تريد أن تبدأ؟**
- 👀 [مجرد فضول: ما هذا؟](#what-it-does)
- ⏱️ [أريد أن أجرّبه (نحو 5 دقائق)](#try-it-in-5-minutes)
- 🗂️ [أستخدمه في مشاريعي](#everyday-use)
- 🍴 [أريد نسختي الخاصة من PersiAlgo](#make-it-yours)
- 🛠️ [أنا مطوّر](#for-developers)

---

## <a name="what-it-does"></a>ماذا يفعل

<table>
<tr>
<th width="50%">من دون PersiAlgo</th>
<th width="50%">مع PersiAlgo</th>
</tr>
<tr>
<td valign="top">تعمل مع Claude على شيء ما لمدة ساعة. تطول المحادثة، ويبدأ Claude في فقدان الخيط، ويصبح كل رد أغلى لأن Claude يعيد قراءة المحادثة كلها في كل مرة. تبدأ محادثة جديدة، فلا يعرف Claude شيئًا عمّا كنت تفعله.</td>
<td valign="top">أثناء عملك، يحتفظ Claude بملخص من صفحة واحدة عن الوضع الحالي، ومعه يوميات للقرارات. وعندما تنتهي مهمة، يقول Claude <b>"↻ Good reset point"</b>. تبدأ محادثة جديدة، فيكمل Claude من حيث توقفت، لأنه يبدأ من الدفتر لا من المحادثة القديمة.</td>
</tr>
</table>

### <a name="how-it-works"></a>كيف يعمل


<div dir="ltr">

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 تتحدث مع Claude"] --> B["📓 يُبقي Claude الدفتر<br/>محدّثًا أثناء العمل"]
    B --> C{"هل انتهت المهمة، أم<br/>طالت المحادثة؟"}
    C -- "ليس بعد" --> A
    C -- "نعم" --> D["↻ Good reset point:<br/>تكتب /clear"]
    D --> E["✨ تقرأ المحادثة الجديدة<br/>الدفتر وآخر ثلاث<br/>رسائل متبادلة"]
    E --> A
```

</div>


### <a name="what-it-saves-you"></a>ما الذي يوفّره عليك
- **إعادة الشرح.** تبدأ المحادثة الجديدة من الدفتر، فلا تعيد سرد المشروع، ولا يقضي Claude ردوده الأولى في معرفة أين وصلت الأمور.
- **المحادثات المتضخمة.** يعيد Claude قراءة المحادثة كلها قبل كل رد، لذا تكلّف المحادثة الطويلة أكثر في كل مرة وتصبح مشوشة. يخبرك PersiAlgo متى تبدأ من جديد، ولا يضيع شيء مهم عندما تفعل.
- **ما يرميه الضغط.** عندما تمتلئ المحادثة، يضغطها Claude Code: يكتب ملخصه الخاص لما سبق، وقد تختفي تفاصيل كنت تحتاجها. مع PersiAlgo تبدأ من جديد في لحظة مناسبة بدلًا من ذلك، وما ينتقل معك كُتب عن قصد، في مكان تستطيع قراءته وتصحيحه. وإن حدث الضغط على أي حال، يعيد Claude قراءة الدفتر مع رسالتك التالية.
- **القراءة الزائدة.** يبدأ Claude من بضعة ملفات صغيرة ولا يفتح غيرها إلا حين يحتاجه سؤالك. ويبحث في اليوميات بدل قراءتها كاملة.
- **محادثات غير متزامنة.** تتشارك المحادثات المفتوحة على مشروع واحد دفترًا واحدًا، وتتناوب على تحديثه، وترى كلٌّ منها آخر ما أنجزته الأخرى، فتبقى جميعها على الصفحة نفسها.

يوازن بين الجانبين: تستحق بضع رموز أن تُنفق إن وفّرت عليك إعادة شرح شيء ما، ولا يُحمَّل شيء «تحسّبًا».

### <a name="how-is-this-different-from-claudes-own-memory"></a>بماذا يختلف هذا عن ذاكرة Claude نفسها؟

يتذكر Claude بعض الأشياء أصلًا. يؤدي PersiAlgo مهمة مختلفة، ويعمل جنبًا إلى جنب مع غيره. لا حاجة لإيقاف أي شيء.

|  | ذاكرة تطبيق Claude ‏(Chat) | ذاكرة Claude Code نفسها | PersiAlgo |
|---|---|---|---|
| **مصمَّمة لـ** | الدردشة في تطبيق Claude | ‏Claude Code، عبر كل مشاريعك | ‏Claude Code، مشروعًا واحدًا في كل مرة |
| **ماذا تحفظ** | موضوعات عنك: دورك، وتفضيلاتك، وعملك الجاري | قواعد تكتبها لـ Claude ‏(CLAUDE.md)، وملاحظات يحتفظ بها Claude عنك وعن مشاريعك | أين يقف هذا المشروع الآن، والقرارات وأسبابها، وما الذي ساء، ويوميات حرفية لكل رسالة متبادلة |
| **أين تُحفظ** | في حسابك على Claude | يوجد CLAUDE.md في مشروعك. وتوجد ملاحظات Claude الخاصة في مجلد مخفي داخل مجلدك الرئيسي | مجلد `persi` داخل مشروعك، بجوار عملك |
| **تبدأ المحادثة الجديدة بـ** | ما يتذكره عنك | قواعدك وملاحظات Claude | الحالة الراهنة للمشروع، مع آخر ثلاث رسائل متبادلة |
| **يخبرك متى تبدأ من جديد** | ❌ لا | ❌ لا | ✅ نعم |
| **يحسّن نفسه** | ❌ لا | ❌ لا | ✅ يقترح تغييرات على نفسه، وأنت توافق على كل واحد منها |

باختصار: ذاكرة Claude تدور حولك **أنت**. أما PersiAlgo فيدور حول **المشروع**: أين يقف اليوم، وما الذي تقرر، وما الذي يأتي بعد ذلك.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>وبماذا يختلف عن أدوات الذاكرة الأخرى؟

ابتكر الناس طرقًا كثيرة لمنح مساعدي الذكاء الاصطناعي ذاكرة. ومعظمها يندرج تحت واحد من أربعة أنواع.

<details>
<summary><b>قارن الأنواع الأربعة</b></summary>

| النوع | أمثلة | كيف يعمل | مقارنةً بـ PersiAlgo |
|---|---|---|---|
| **ملفات قواعد تكتبها أنت** | ‏CLAUDE.md، وAGENTS.md، وقواعد Cursor | ملف نصي من التعليمات يقرؤه المساعد في البداية | ممتازة للقواعد الدائمة مثل "always reply in British English". لكنها لا تتتبع أين وصل عملك، إلا إذا أعدت كتابتها بنفسك. يضيف PersiAlgo سطرًا واحدًا إلى CLAUDE.md ويحفظ الجزء المتغير في `persi` |
| **ملفات دفتر تطلب منه تحديثها** | ‏Memory Bank في Cline | حفنة من الملفات النصية. تقول "update memory bank" حين تريد تحديثها | أقرب الأقارب إلى PersiAlgo: ملفات عادية يمكنك قراءتها. الفرق: يحدّث PersiAlgo دفتره أثناء العمل دون أن يُطلب منه، ويكتب اليوميات بنفسه، ويخبرك متى تبدأ من جديد |
| **ملاحظات يحتفظ بها المساعد بنفسه** | الذاكرة التلقائية في Claude Code | يقرر المساعد ما يحفظه، في مجلد مخفي خارج مشروعك | لا صيانة على الإطلاق، لكنها بعيدة عن النظر. يوجد دفتر PersiAlgo داخل المشروع، حيث يمكنك رؤيته وتعديله وأخذه معك |
| **قواعد بيانات الذاكرة** | إضافة claude-mem. وللمطورين الذين يبنون تطبيقات: Mem0 وZep وLetta | تلتقط ما يحدث في قاعدة بيانات وتستعيد الأجزاء ذات الصلة لاحقًا | قوية وتلقائية، لكن لا يمكنك ببساطة فتحها وتصحيح سطر، وبعضها يحتاج برامج إضافية تعمل في الخلفية. أما PersiAlgo فملفات نصية عادية لا أكثر |

</details>

ما يميّز PersiAlgo هو هذا المزيج: دفتر يمكنك قراءته، يُحدَّث نيابةً عنك، ولا يحمّل إلا ما يلزم، ويخبرك متى تبدأ من جديد، ويتحسن بموافقتك.

**هل يمكنني استخدامه مع غيره؟** ملفات القواعد وذاكرة Claude نفسها: نعم، صُمّم PersiAlgo ليعمل بجانبها. فهو يطلب من Claude حفظ ملاحظات المشروع في `persi` والحقائق المتعلقة بك في ذاكرة Claude نفسها، فلا يُحفظ شيء مرتين. يمكن إضافة إضافة ذاكرة أخرى، لكن عندها يحمّل نظامان الملاحظات في بداية كل محادثة، ما يعني قراءة أكثر لـ Claude وربما الملاحظة نفسها في مكانين. جرّب واحدًا في كل مرة. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>هل هو آمن؟ وكم يكلّف؟
- 🔒 **يبقى دفترك على جهازك.** إنه ملفات نصية عادية في مجلد مشروعك. افتحها واقرأها وعدّلها.
- 📵 **لا يرسل PersiAlgo أي شيء إلى أي مكان من تلقاء نفسه.** الشيء الوحيد الذي قد يغادر جهازك هو فكرة تحسين تختار مشاركتها. ترى النص الدقيق أولًا، ولا يُرسل شيء دون موافقتك.
- 🆓 **إنه مجاني ومفتوح المصدر** (رخصة AGPL). تحتاج إلى Claude Code، وهو متاح مع خطط Claude المدفوعة (Pro فما فوق). ولا تشمله الخطة المجانية.
- 🪶 **إنه خفيف.** في بداية كل محادثة، يقرأ Claude 10,000 حرف على الأكثر من الدفتر، أي نحو ثلاث صفحات. ولا يكلّف تدوين اليوميات شيئًا، لأن PersiAlgo يكتبها دون أن يطلب ذلك من Claude.
- ↩️ **التراجع عنه سهل.** احذف مجلد `persi` فيعود المشروع إلى طبيعته.

<p align="left"><a href="#readme-top">↑ العودة إلى الأعلى</a></p>

---

## <a name="try-it-in-5-minutes"></a>جرّبه في 5 دقائق

### <a name="what-you-need"></a>ما تحتاجه
- **تطبيق Claude لسطح المكتب** على Mac أو Windows ‏([تنزيل](https://claude.com/download))، مع تسجيل الدخول.
- **خطة Claude مدفوعة** (Pro أو أعلى). لا يدخل Claude Code ضمن الخطة المجانية.
- تبويب **Code** في ذلك التطبيق. هذا هو Claude Code: الجزء من Claude الذي يعمل مع الملفات في مجلد على جهازك.

> [!NOTE]
> **في Claude Code فقط.** إن PersiAlgo إضافة لـ Claude Code، لذا يعمل في تبويب Code في تطبيق Claude لسطح المكتب وفي Claude Code داخل الطرفية. ولا يعمل في Chat داخل التطبيق ولا على claude.ai، لأنهما لا يشغّلان إضافات Claude Code.

### <a name="1-install-it-once"></a>1. ثبّته (مرة واحدة)
1. في تبويب Code، انقر **+** بجوار مربع الرسائل، ثم **Plugins**.
2. اختر **Add marketplace** واكتب `kuialek/persialgo`. (الـ marketplace قائمة إضافات؛ وهذه تضم PersiAlgo.)
3. ثبّت إضافة **persialgo**.

> [!IMPORTANT]
> **ثبّته لنفسك.** اضغط **Install** نفسه، أو اختر **Install for me** من قائمته، ليكون PersiAlgo موجودًا في كل مشاريعك. أما الخياران الآخران، **Install for project (shared)** و**Install for project (personal)**، فيضعان PersiAlgo في مجلد واحد فقط، ولن يظهر شريط التشغيل في أي مكان آخر.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

يمكنك تخطي الإضافة الأخرى، **appbuildalgo**، الآن ([ما هي](#add-on-appbuildalgo)).

<details><summary>هل تستخدم Claude Code في الطرفية بدلًا من ذلك؟</summary>


<div dir="ltr">

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```

</div>

</details>

### <a name="2-make-a-practice-project"></a>2. أنشئ مشروعًا للتجربة
المشروع مجرد مجلد. أنشئ مجلدًا فارغًا، مثلًا `trip-planner` في مجلد المستندات. ثم ابدأ جلسة جديدة في تبويب Code: انقر أداة اختيار مجلد المشروع، بجوار أداة اختيار البيئة، واختر مجلدك. (اختره هناك في التطبيق. كتابة مسار مجلد في الطرفية لا تفتحه.) اختر `trip-planner` نفسه، لا مجلد المستندات: [لماذا يهم ذلك](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>3. شغّل PersiAlgo
يظهر فوق مربع الرسائل شريط مكتوب عليه **PersiAlgo isn't on in this project**. اضغط **Turn on**.

> [!TIP]
> **إن لم يحدث شيء:** اكتب `/persialgo:init` واضغط Enter. (حدث هذا في الإصدار 0.2.0 وأُصلح في 0.2.1.)

يسألك Claude إن كنت تريد إصدار **Lite** أم **Obsidian**. قل Lite ‏([ما الفرق؟](#lite-or-obsidian)). ثم يطرح ثلاثة أسئلة قصيرة على الأكثر: ما المشروع، وماذا تفعل الآن، وأي شيء يجب ألا يفعله أبدًا. تكفي جملة واحدة لكل سؤال.

### <a name="4-watch-it-remember"></a>4. شاهده يتذكر
1. أخبر Claude بشيء، مثلًا: *"أخطط لأربعة أيام في لشبونة في مايو. الميزانية 800 يورو. لا أحب المتاحف."* تحدّث عن ذلك قليلًا.
2. اكتب `/clear` واضغط Enter. يبدأ هذا محادثة جديدة: تختفي القديمة من نظر Claude.
3. اسأل: *"أين توقفنا؟"*

يجيب Claude من الدفتر: لشبونة، مايو، 800 يورو، بلا متاحف. هذا هو PersiAlgo وهو يعمل. 🎉

### <a name="what-youll-see"></a>ما ستراه

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| أين | ماذا يقول | ماذا يعني |
|---|---|---|
| فوق مربع الرسائل | ‏**PersiAlgo isn't on in this project** مع زرّين، **Turn on** و**Not in this project** | ‏PersiAlgo مثبّت لكنه غير مفعّل في هذا المجلد بعد |
| فوق مربع الرسائل، قبل رسالتك الأولى | ‏**PersiAlgo · 2 recent conversations here. Load at start:** مع **Standard** و**All recent** و**None** | لديك محادثات أخرى في هذا المشروع. يحمّل Standard قائمة قصيرة بها (وبعد `/clear`، نهاية المحادثة التي مسحتها)؛ ويحمّل All recent أحدث رسائلها المتبادلة؛ ولا يحمّل None شيئًا. إن تجاهلته يُطبَّق Standard |
| تحت مربع الرسائل | **PersiAlgo on · 3 since reset · 18% full** | إنه مفعّل. يعدّ الرقم الأول رسائلك المتبادلة منذ آخر مرة بدأت فيها من جديد؛ ويبيّن الثاني مدى امتلاء هذه المحادثة |
| في نهاية الرد | **↻ Good reset point: type /clear.** | لحظة مناسبة لبدء محادثة جديدة |
| في نهاية الرد | **PersiAlgo proposal: … Approve?** | لدى Claude فكرة لتحسين PersiAlgo نفسه. قل نعم أو لا |
| في مجلد مشروعك | مجلد **persi** جديد | الدفتر ([ما بداخله](#whats-in-the-persi-folder)) |

<p align="left"><a href="#readme-top">↑ العودة إلى الأعلى</a></p>

---

## <a name="everyday-use"></a>الاستخدام اليومي

### <a name="the-rhythm"></a>الإيقاع
1. **افتح مجلد مشروعك** في تبويب Code وتحدّث كالمعتاد.
2. **عندما يقول Claude ‏↻ Good reset point، اكتب `/clear`.** يقولها Claude عندما تنتهي مهمة، أو عندما تغيّر الموضوع، أو عندما تطول المحادثة (يذكّره PersiAlgo بعد 12 رسالة متبادلة، أو حين تمتلئ المحادثة إلى النصف). لا يضيع شيء مهم.
3. **عُد في أي وقت،** غدًا أو الشهر القادم، واسأل *"أين توقفنا؟"*

خصّص مجلدًا واحدًا لكل مشروع. يحصل كل منها على دفتره الخاص.

### <a name="open-the-projects-own-folder"></a>افتح مجلد المشروع نفسه
يعمل PersiAlgo في المجلد الذي فُتحت فيه جلستك، ويضع الدفتر (`persi`) داخله مباشرة. لذا افتح دائمًا مجلد المشروع نفسه، مثلًا `~/Documents/trip-planner`:


<div dir="ltr">

```
~/Documents/              ✗ ليس المجلد الذي فوقه
└── trip-planner/         ✓ افتح هذا
    ├── persi/            ← هنا يعيش الدفتر
    └── photos/           ✗ ولا مجلدًا بداخله
```

</div>


- **ليس المجلد الذي فوقه** (`~/Documents`). سيحتفظ PersiAlgo بدفتر واحد لكل ما في المستندات، فيخلط مشاريعك، ولن يرى الدفتر الموجود داخل `trip-planner`.
- **ولا مجلدًا بداخله** (`~/Documents/trip-planner/photos`). يبحث PersiAlgo عن الدفتر في `photos`، فلا يجده، ويعرض التفعيل هناك، ما سيبدأ دفترًا ثانيًا. إن رأيت **PersiAlgo isn't on in this project** في مجلد تعرف أنه مفعّل فيه، فالأرجح أنك فتحت المجلد الخطأ.

يمكنك فتح عدة محادثات في مشروع واحد في الوقت نفسه. تحتفظ كل منها بيومياتها وعدّادها، وتتشارك الدفتر: تتناوب على تغيير `state.md`، ويُبلَّغ Claude حين تغيّره محادثة أخرى.

### <a name="commands"></a>الأوامر
لا داعي لحفظها. باستثناء `/clear` و`/persialgo:scout`، يمكنك أيضًا الطلب بكلمات عادية، مثل *"شغّل PersiAlgo هنا"* أو *"أرسل هذه الفكرة إلى مشروع PersiAlgo"*.

| اكتب هذا | ماذا يفعل | متى تستخدمه | من يمكنه تشغيله |
|---|---|---|---|
| زر **Turn on**، أو `/persialgo:init` | ينشئ دفتر `persi` في هذا المجلد ويطرح بعض الأسئلة لملئه | مرة واحدة لكل مشروع | أنت، أو Claude حين تطلب |
| زر **Not in this project** | يخفي شريط التشغيل في هذا المجلد نهائيًا | للمجلدات التي لا تحتاج دفترًا. ما زال بإمكانك كتابة `/persialgo:init` هناك لاحقًا | أنت |
| `/clear` | يبدأ محادثة جديدة. يبقى الدفتر | عندما يقول Claude ‏↻ Good reset point، أو عندما تنتقل إلى شيء جديد | **أنت فقط** |
| `/persialgo:improve` | يحوّل ما ساء إلى اقتراحات لتحسين PersiAlgo، أو ينفّذ اقتراحًا وافقت عليه | بعد أن توافق على **PersiAlgo proposal**، أو بين حين وآخر لمراجعة ما ساء | أنت، أو Claude حين توافق |
| `/persialgo:share` | يرسل فكرة تحسين واحدة إلى مشروع PersiAlgo على GitHub، بعد فحص للخصوصية وموافقتك ([التفاصيل](#2-share-ideas-back)) | حين تريد أن يتحسن PersiAlgo لدى الجميع أيضًا | أنت، أو Claude حين توافق |
| `/persialgo:scout` | يبحث في الويب عن الجديد في أدوات الذكاء الاصطناعي ويناقش معك كيف يمكن لـ PersiAlgo الاستفادة منه. يقترح فقط؛ ولا يغيّر أي شيء أبدًا | بين حين وآخر، لنقل مرة في الشهر | **أنت فقط**: اكتبه بنفسك |
| `/appbuildalgo:build` *ما تريد بناءه* | يبني ميزة خطوة بخطوة، مع فحوص على طول الطريق ([الإضافة](#add-on-appbuildalgo)) | أعمال بناء أكبر، إن ثبّت الإضافة | أنت، أو Claude حين تطلب |

### <a name="whats-in-the-persi-folder"></a>ما الذي في مجلد persi
| الملف | ما هو | هل يمكنك تعديله؟ |
|---|---|---|
| `state.md` | صفحة واحدة: ما المشروع، وما الذي يحدث الآن، وما التالي، والأسئلة المفتوحة، والأشياء التي يجب تجنبها. يحدّثها Claude مع تقدّم العمل | نعم. إن كان فيها خطأ فصحّحه، أو أخبر Claude |
| `CONTEXT-MAP.md` | لافتات إرشادية لـ Claude: "حين نتحدث عن X، انظر في Y". لا يفتح Claude ملفًا إلا حين تتطابق لافتته، فلا يقرأ كل شيء في كل مرة | نعم. أو قل *"أضف لافتة: حين نتحدث عن الميزانية، انظر في budget.md"* |
| `decisions.md` | يوميات القرارات وأسباب اتخاذها. لا يُضاف إليها إلا في آخرها | أضف إن شئت؛ ولا تُعِد كتابة الأسطر القديمة |
| `friction-log.md` | أشياء ساءت، مثل سوء فهم Claude أو إعادته للعمل. يتعلم PersiAlgo منها | أضف إن شئت |
| `thread.md` | أحدث ثلاث رسائل متبادلة عبر محادثاتك هنا، تُكتب تلقائيًا | اتركه: يكتبه PersiAlgo |
| `log/` | يوميات حرفية لكل رسالة متبادلة، ملف لكل محادثة وكل يوم | اتركه: يكتبه PersiAlgo |
| `settings.json` | مقدار ما يحمّله PersiAlgo في بداية كل محادثة (`limits`، بالحروف، من 500 إلى 30,000)، وما يحمّله من محادثاتك الأخرى (`recentAtStart`: ‏`auto` أو `all` أو `none`). الحدود الأعلى تكلّف رموزًا أكثر في كل محادثة | نعم. المشاريع التي بدأت قبل 0.2.2 لا تحتويه: انسخه من القالب، أو اطلب ذلك من Claude |
| `PRIVATE.md` | اختياري. إن وُجد، لا يعرض PersiAlgo أبدًا مشاركة أي شيء من هذا المشروع | أنشئه أو احذفه |
| `OBSIDIAN.md` | اختياري. يفعّل إصدار Obsidian | أنشئه أو احذفه |

### <a name="lite-or-obsidian"></a>‏Lite أم Obsidian؟
- ‏**Lite** (الافتراضي): ملفات نصية عادية. تُفتح في أي تطبيق، ويعرضها GitHub بشكل جميل.
- ‏**Obsidian**: الملفات نفسها، مع خريطة ذهنية للافتاتك الإرشادية (`persi/map.canvas`) لتطبيق الملاحظات [Obsidian](https://obsidian.md). يعيد PersiAlgo رسمها بعد كل رد. للتبديل، أضف `persi/OBSIDIAN.md` أو احذفه.

يستخدم الإصداران الدفتر نفسه، لذا يفيد كل تحسين كليهما.

### <a name="private-projects"></a>المشاريع الخاصة
- لا يرسل PersiAlgo نفسه دفترك إلى أي مكان.
- إن كان مشروعك في git ودفعته (push) إلى مكان ما، فإن `state.md` و`decisions.md` وبقية صفحات الدفتر تذهب معه، لأنها جزء من المشروع. أما اليوميات الحرفية (`log/`، `thread.md`) فتبقى على جهازك افتراضيًا.
- لا تريد أن تُسأل أبدًا عن المشاركة من مشروع ما؟ أجب بـ **Never from this project** حين تُسأل، أو أنشئ `persi/PRIVATE.md`.

### <a name="add-on-appbuildalgo"></a>الإضافة: appBuildAlgo
لبناء التطبيقات أو الشيفرة. تصف ما تريده، ويتناوب أربعة مساعدين:


<div dir="ltr">

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 الناقد<br/>يفحص الخطة،<br/>ويسألك عمّا هو غير واضح"] --> B["🔨 البنّاء<br/>يبنيه"]
    B --> V["🧪 المدقّق<br/>يختبره"]
    V -- "يفشل (حتى 3 جولات)" --> B
    V -- "ينجح" --> D["📝 الموثّق<br/>يكتب ما أُنجز"]
```

</div>


قبل الخطوات الخطرة يسألك، مستعينًا بقائمة تتحكم فيها في `persi/APPROVALS.md`. ويحتاج إلى تفعيل PersiAlgo في المشروع. ثبّت **appbuildalgo** من الـ marketplace نفسه، ثم اكتب `/appbuildalgo:build` وقل ما تريد بناءه.

### <a name="turning-it-off"></a>إيقافه
- **في مشروع واحد:** احذف مجلد `persi` أو غيّر اسمه. أضاف PersiAlgo أيضًا سطرًا إلى `CLAUDE.md` يشير إلى الدفتر؛ ويمكنك حذف ذلك السطر كذلك.
- **في كل مكان:** انقر **+** ← **Plugins** ← **Manage plugins**، وابحث عن persialgo وأزله. يسأل التطبيق **Remove plugin?** قبل إلغاء تثبيت أي شيء. إزالة الـ marketplace المسمى **persialgo** تفعل الشيء نفسه بخطوة واحدة، لأن إزالة marketplace تلغي تثبيت إضافاته أيضًا. في الطرفية: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>إن بدا شيء غير صحيح
- **لم يفعل Turn on شيئًا:** اكتب `/persialgo:init` واضغط Enter. التحديث إلى PersiAlgo 0.2.1 أو أحدث يصلح الزر.
- **لا يوجد سطر "PersiAlgo on" تحت مربع الرسائل:** لا يظهر إلا في المجلدات التي فُعّل فيها PersiAlgo. اكتب `/clear` وانظر مجددًا بعد رد Claude التالي.
- **لا يظهر PersiAlgo في مشاريعي الأخرى:** على الأرجح ثُبّت لمشروع واحد فقط. أزله، ثم ثبّته مجددًا عبر **Install** أو **Install for me**.
- **يبدو أن Claude نسي شيئًا:** اسأل *"ماذا يقول persi/state.md؟"* إن أجاب Claude دون فتح الملف، فإن PersiAlgo يعمل والصفحة قديمة فحسب. قل *"حدّث state.md بما وصلنا إليه"*.
- **ما زلت عالقًا؟** اسأل Claude *"هل PersiAlgo محمّل في هذه المحادثة؟"* يمكنه أن يرى إن كان دفتر PersiAlgo قد وصل.

<p align="left"><a href="#readme-top">↑ العودة إلى الأعلى</a></p>

---

## <a name="make-it-yours"></a>اجعله لك

هناك ثلاث خطوات، ويمكنك التوقف عند أي منها.

### <a name="1-shape-it-as-you-go-no-setup"></a>1. شكّله أثناء العمل (دون إعداد)
- **أجب عن الاقتراحات.** كل **PersiAlgo proposal: … Approve?** ينبع من شيء ساء معك. إن وافقت، يشغّل Claude ‏`/persialgo:improve`. يُستبدل PersiAlgo المثبّت مع كل تحديث، لذا لا يستطيع تغيير نفسه. بدلًا من ذلك، يعرض Claude إرسال الفكرة إلى المشروع (الخطوة 2). وحين تصبح لديك نسختك الخاصة (الخطوة 3)، تغيّر الموافقة نسختك مباشرة.
- **أضف لافتات إرشادية** إلى `CONTEXT-MAP.md` للملفات التي تعود إليها كثيرًا.
- **شغّل `/persialgo:scout`** بين حين وآخر لتعرف الجديد في أدوات الذكاء الاصطناعي الذي قد يفيد.

### <a name="2-share-ideas-back"></a>2. شارك الأفكار
حين توافق على اقتراح، يستطيع PersiAlgo إرساله إلى المشروع كفكرة عامة (‏"issue" على GitHub) يمكن لأي أحد قراءتها. وهكذا تساعد كل نسخة في تحسين PersiAlgo.
- يسأل Claude أولًا، ويريك النص الدقيق قبل إرسال أي شيء. كل موافقة تغطي فكرة واحدة.
- يصف النص المشكلة بعبارات عامة فقط. وفحص مدمج يلتقط مسارات الملفات، وأسماء المشاريع والأشخاص، وعناوين البريد، والروابط والمفاتيح، وتُزال قبل أن تُسأل.
- ترسلها أنت بنفسك: يعطيك Claude رابطًا لصفحة GitHub معبّأة مسبقًا، ولا يُرسل شيء حتى تضغط **Submit**. تحتاج إلى حساب GitHub مجاني. (إن كنت تستخدم أداة GitHub لسطر الأوامر، يمكن لـ Claude إرسالها نيابة عنك بعد موافقتك.)

### <a name="3-get-your-own-copy"></a>3. احصل على نسختك الخاصة
وجود نسختك الخاصة يعني أن موافقتك على اقتراح تغيّر PersiAlgo الخاص بك فورًا، وأنك تقرر ما يدخل فيه، وأنه يمكنك مشاركة نسختك مع الآخرين.

**لماذا نسخة على جهازك، لا على GitHub فقط:** حين تثبّت إضافة، يحتفظ التطبيق بنسخته الخاصة ويستبدلها مع كل تحديث، لذا لا يستطيع PersiAlgo تغيير تلك النسخة. ولكي يحسّن نفسه، يحتاج PersiAlgo إلى نسخة يحمّلها التطبيق مباشرة من مجلد لك. أما الـ fork الخاص بك على GitHub فهو المكان الذي تُحفظ فيه تلك النسخة احتياطيًا وتُشارك.

> [!NOTE]
> **الرخصة بكلمات بسيطة:** يمكنك استخدام PersiAlgo وتغييره ومشاركته. إن شاركت نسخة معدّلة، فشاركها بالرخصة نفسها (AGPL-3.0-or-later)، مع شيفرتها المصدرية. وإن شغّلت نسخة معدّلة لأشخاص آخرين عبر شبكة، مثلًا داخل خدمة على الإنترنت، فقدّم لهم شيفرتها المصدرية أيضًا.

**ستحتاج إلى** حساب GitHub مجاني.

1. **أنشئ نسختك على GitHub.** افتح [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) واضغط **Fork**. صار لديك الآن `github.com/YOUR-NAME/persialgo`.
2. **دع Claude يُعدّها.** افتح تبويب Code في أي مجلد وقل:
   > *أنشأتُ fork من PersiAlgo على github.com/YOUR-NAME/persialgo. نزّله إلى مجلد اسمه persialgo في مجلدي الرئيسي، واضبط الأمور بحيث يحمّل تطبيق Claude نسختي بدلًا من النسخة المثبّتة. اشرح كل خطوة قبل أن تنفذها.*

   سينزّل Claude نسختك ويربط مجلد إضافتها في `~/.claude/skills/`، حيث يلتقط التطبيق الإضافات الشخصية في كل جلسة جديدة. وسيلغي أيضًا تثبيت PersiAlgo المثبّت: فما دام مثبّتًا تكون له الأولوية وتُتجاهل نسختك. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **تحقق من أنه نجح.** ابدأ محادثة جديدة واسأل *"أي نسخة من PersiAlgo محمّلة؟"* يستطيع Claude رؤية المجلد الذي حُمّل منه. وتسري التغييرات على نسختك بدءًا من محادثتك الجديدة التالية.

**ومن ذلك الحين:**
- حين توافق على اقتراح، يغيّر Claude نسختك ويحفظ التغيير كخطوة يمكنك التراجع عنها. وتستخدم محادثتك التالية النسخة الجديدة.
- لحفظ تغييراتك على GitHub، قل *"ادفع تغييرات PersiAlgo الخاصة بي إلى الـ fork الخاص بي"*.
- لعرض تغيير على المشروع الأصلي، قل *"افتح pull request لهذا التغيير"*. تنطبق قواعد الخصوصية نفسها الخاصة بالمشاركة.
- للحصول على أحدث ما في الأصل، قل *"اجلب أحدث التغييرات من kuialek/persialgo وأخبرني بما تغيّر"*.

<details>
<summary><b>مشاركة نسختك مع الآخرين</b></summary>

يضيفون `YOUR-NAME/persialgo` كـ marketplace ويثبّتون **persialgo** منه، تمامًا كما في [التثبيت](#1-install-it-once). وفي الطرفية هو سطر واحد: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

إن كان لديهم PersiAlgo بالفعل، فعليهم أولًا إزالة الـ marketplace المسمى **persialgo**، كما في [إيقافه](#turning-it-off) (أو `/plugin marketplace remove persialgo` في الطرفية). يحمل الـ marketplace الخاص بك الاسم نفسه الذي يحمله الأصلي، ولن يضيف Claude Code ‏marketplace ثانيًا باسم مستخدم بالفعل. إزالته تلغي تثبيت PersiAlgo، لكن مشاريعهم تحتفظ بمجلدات `persi` الخاصة بها، فتبقى ملاحظاتهم. وللعودة إلى الأصلي لاحقًا، يفعلون الشيء نفسه مع `kuialek/persialgo`.

كل تغيير يحتاج إلى رقم إصدار جديد، وإلا فلن يحصل عليه من ثبّتوا نسختك. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="left"><a href="#readme-top">↑ العودة إلى الأعلى</a></p>

---

## <a name="for-developers"></a>للمطورين

### <a name="layout"></a>البنية

<div dir="ltr">

```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```

</div>

كيف يعمل، والنجم القطبي الذي يُحكم به على كل تغيير: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). ما يُقال لـ Claude في كل دور: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). القواعد التي لا يستطيع التحسين الذاتي المساس بها أبدًا: [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>التشغيل من نسخة مستنسخة

<div dir="ltr">

```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```

</div>

إن `--plugin-dir` خيار في الطرفية لجلسة واحدة فقط. في تطبيق سطح المكتب، اربط مجلد الإضافة في `~/.claude/skills/` بدلًا من ذلك: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. يُحمَّل باسم `persialgo@skills-dir` في كل جلسة جديدة، في التطبيق والطرفية على حد سواء. وفي الحالتين، ألغِ أولًا تثبيت نسخة الـ marketplace: فالإضافة المثبّتة بالاسم نفسه لها الأولوية، وتُتخطى النسخة الأخرى. وفي النسخة المستنسخة، يحوّل `/persialgo:improve` الاقتراحات الموافق عليها إلى commits مع مدخل في CHANGELOG ورفع لرقم إصدار التصحيح.

### <a name="tests"></a>الاختبارات

<div dir="ltr">

```bash
claude plugin test plugins/persialgo
```

</div>


### <a name="releasing"></a>الإصدار
يحدد `plugin.json` إصدارًا، يثبّت النسخ المثبّتة عليه: لا يصل التغيير إلى المستخدمين إلا عندما يرتفع رقم الإصدار. لا تُحدَّث الـ marketplaces الخارجية تلقائيًا افتراضيًا، لذا يحدّثها المستخدمون بأنفسهم (من شاشة Plugins في التطبيق، أو `claude plugin update persialgo@persialgo`)، ثم يشغّلون `/reload-plugins` أو يعيدون التشغيل.

### <a name="project-memory-layout"></a>بنية ذاكرة المشروع
<details>
<summary>ما يفعله كل ملف في <code>persi/</code>، وأيها يتجاهله git</summary>


<div dir="ltr">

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

</div>

</details>

### <a name="troubleshooting-technical"></a>استكشاف الأخطاء (تقني)
- منذ الإصدار v0.2 يعمل PersiAlgo داخل Claude Code كـ mod ولا يحتاج إلى Node.js، لذا لا يمكن أن يصدر عنه خطأ "node not found".
- في جلسة الطرفية، يُظهر `/context` بعد `/clear` مدى صغر الذاكرة المعاد تحميلها، ويسجّل `claude --debug` أي hook من PersiAlgo فشل.

### <a name="translations"></a>الترجمات
ملف README الإنجليزي هو المرجع. تتبع الترجمات في [`i18n/`](./) أقسامه قسمًا قسمًا، وتحافظ على الأوامر وأسماء الملفات والروابط كما هي فيه تمامًا. قد تتأخر عنه: وعند الاختلاف، تكون الإنجليزية هي الصحيحة. وجدت خطأ في لغتك؟ افتح issue أو pull request.

حالة كل ترجمة، وكيفية مراجعتها أو تحديثها: [i18n/README.md](README.md).

### <a name="contributing"></a>المساهمة
راجع [CONTRIBUTING.md](../CONTRIBUTING.md). تُقبل المساهمات بالرخصة نفسها، ويذكر كل pull request الاحتكاك الذي يصلحه، ويُحكم على السلوك الجديد بالنجم القطبي (لا تُضِع شيئًا مهمًا، ولا تُحمِّل شيئًا غير مهم)، ولا يجوز لشيء أن يعمل ضده، والـ issues هي قائمة الاقتراحات العامة.

## <a name="license"></a>الرخصة
‏AGPL-3.0-or-later (رخصة GNU Affero العمومية، الإصدار 3 أو أي إصدار لاحق). راجع [LICENSE](../LICENSE). صدرت الإصدارات حتى 0.2.2 بموجب GPL-3.0-or-later، وتبقى خاضعة لها.

<p align="left"><a href="#readme-top">↑ العودة إلى الأعلى</a></p>

</div>
