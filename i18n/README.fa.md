<a name="readme-top"></a>

<div dir="rtl">

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude فراموش می‌کند. PersiAlgo به او یک دفترچه می‌دهد.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Needs a native check](https://img.shields.io/badge/translation-needs_native_check-e3a008)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · **فارسی** · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!NOTE]
> 🔍 **نیاز به بررسی گویشور بومی دارد.** هنوز هیچ گویشور بومی این ترجمه را بررسی نکرده است. اگر جایی نادرست به نظر می‌رسد، یک issue یا pull request باز کنید.
>
> این متن با کمک هوش مصنوعی از README انگلیسی ترجمه شده است. دکمه‌ها و پیام‌های روی صفحه به همان شکلی که می‌بینید، انگلیسی مانده‌اند. نسخهٔ انگلیسی مرجع است و ممکن است تازه‌تر باشد. ترجمه برای نسخهٔ 0.2.3 از PersiAlgo.

گفتگوهای طولانی با Claude کند و درهم می‌شوند، و هر گفتگوی تازه از صفر شروع می‌شود. PersiAlgo برای هر پروژه یک دفترچهٔ کوتاه در پوشه‌ای روی رایانهٔ شما نگه می‌دارد: روی چه کار می‌کنید، چه تصمیمی گرفته‌اید، قدم بعدی چیست. هر گفتگوی تازه با خواندن آن شروع می‌شود. پس هر چند بار که بخواهید می‌توانید از نو شروع کنید و دیگر هرگز لازم نیست همه‌چیز را دوباره توضیح دهید.

همه‌چیز در PersiAlgo از یک قاعده پیروی می‌کند: **هیچ چیز مهمی از دست نرود، هیچ چیز بی‌اهمیتی بارگذاری نشود.** هر کلمه‌ای که Claude می‌خواند زمان و توکن می‌برد، و هر دقیقه‌ای که صرف توضیح دوباره می‌کنید هم همین‌طور. PersiAlgo کار شما را از یک گفتگو به گفتگوی بعدی پیوسته نگه می‌دارد، و وقتی چند گفتگو هم‌زمان باز است آن‌ها را هماهنگ نگه می‌دارد، در حالی که Claude تا جای ممکن کم می‌خواند. ([چه چیزی برایتان صرفه‌جویی می‌کند](#what-it-saves-you))

همچنین متوجه می‌شود چه چیزی خراب شده و راه‌هایی برای بهتر کردن خودش پیشنهاد می‌دهد. بدون تأیید شما هیچ چیز تغییر نمی‌کند.

> [!NOTE]
> نسخهٔ 0.2، هنوز در حال آزمایش. منتظر تغییرات باشید.

**از کجا می‌خواهید شروع کنید؟**
- 👀 [فقط کنجکاوم: این چیست؟](#what-it-does)
- ⏱️ [می‌خواهم امتحانش کنم (حدود ۵ دقیقه)](#try-it-in-5-minutes)
- 🗂️ [در پروژه‌هایم از آن استفاده می‌کنم](#everyday-use)
- 🍴 [نسخهٔ خودم از PersiAlgo را می‌خواهم](#make-it-yours)
- 🛠️ [توسعه‌دهنده‌ام](#for-developers)

---

## <a name="what-it-does"></a>چه کار می‌کند

<table>
<tr>
<th width="50%">بدون PersiAlgo</th>
<th width="50%">با PersiAlgo</th>
</tr>
<tr>
<td valign="top">یک ساعت با Claude روی چیزی کار می‌کنید. گفتگو طولانی می‌شود، Claude رشتهٔ کار را گم می‌کند، و هر پاسخ گران‌تر می‌شود چون Claude هر بار کل گفتگو را دوباره می‌خواند. گفتگوی تازه‌ای شروع می‌کنید و Claude هیچ نمی‌داند داشتید چه می‌کردید.</td>
<td valign="top">وقتی کار می‌کنید، Claude یک خلاصهٔ یک‌صفحه‌ای از وضعیت کارها نگه می‌دارد، به‌علاوهٔ دفتر روزانهٔ تصمیم‌ها. وقتی کاری تمام شد، Claude می‌گوید <b>"↻ Good reset point"</b>. گفتگوی تازه‌ای شروع می‌کنید و Claude از همان جایی ادامه می‌دهد که مانده بودید، چون از دفترچه شروع می‌کند نه از گفتگوی قدیمی.</td>
</tr>
</table>

### <a name="how-it-works"></a>چطور کار می‌کند


<div dir="ltr">

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 با Claude گفتگو می‌کنید"] --> B["📓 Claude در حین کار<br/>دفترچه را به‌روز نگه می‌دارد"]
    B --> C{"کار تمام شد، یا<br/>گفتگو طولانی شده؟"}
    C -- "هنوز نه" --> A
    C -- "بله" --> D["↻ Good reset point:<br/>شما ‎/clear را تایپ می‌کنید"]
    D --> E["✨ گفتگوی تازه دفترچه<br/>و سه تبادل آخر شما<br/>را می‌خواند"]
    E --> A
```

</div>


### <a name="what-it-saves-you"></a>چه چیزی برایتان صرفه‌جویی می‌کند
- **توضیح دوباره.** گفتگوی تازه از دفترچه شروع می‌شود، پس لازم نیست پروژه را دوباره تعریف کنید، و Claude پاسخ‌های اولش را صرف فهمیدن وضعیت کارها نمی‌کند.
- **گفتگوهای پف‌کرده.** Claude پیش از هر پاسخ کل گفتگو را دوباره می‌خواند، پس گفتگوی طولانی هر بار گران‌تر و درهم‌تر می‌شود. PersiAlgo به شما می‌گوید کِی از نو شروع کنید، و وقتی این کار را می‌کنید چیز مهمی از دست نمی‌رود.
- **آنچه فشرده‌سازی دور می‌ریزد.** وقتی گفتگو پر می‌شود، Claude Code آن را فشرده می‌کند: خلاصهٔ خودش را از گذشته می‌نویسد و جزئیاتی که لازم داشتید ممکن است گم شوند. با PersiAlgo به‌جای آن در لحظهٔ مناسب از نو شروع می‌کنید، و آنچه منتقل می‌شود عمداً نوشته شده، جایی که می‌توانید بخوانید و اصلاحش کنید. اگر فشرده‌سازی باز هم رخ دهد، Claude با پیام بعدی شما دفترچه را دوباره می‌خواند.
- **بیش از حد خواندن.** Claude از چند فایل کوچک شروع می‌کند و چیز دیگری را فقط وقتی باز می‌کند که سؤال شما لازمش داشته باشد. دفتر روزانه را جستجو می‌کند به‌جای اینکه همه‌اش را بخواند.
- **گفتگوهای ناهماهنگ.** چند گفتگوی باز روی یک پروژه یک دفترچه را مشترک دارند، به نوبت به‌روزش می‌کنند و تازه‌ترین کار یکدیگر را می‌بینند، پس همه هم‌سو می‌مانند.

هر دو طرف را می‌سنجد: ارزش دارد چند توکن خرج شود اگر شما را از توضیح دوباره نجات دهد، و هیچ چیز «محض احتیاط» بارگذاری نمی‌شود.

### <a name="how-is-this-different-from-claudes-own-memory"></a>این چه فرقی با حافظهٔ خود Claude دارد؟

Claude از قبل بعضی چیزها را به خاطر می‌سپارد. PersiAlgo کار دیگری انجام می‌دهد و کنار بقیه کار می‌کند. لازم نیست چیزی را خاموش کنید.

|  | حافظهٔ اپ Claude ‏(Chat) | حافظهٔ خود Claude Code | PersiAlgo |
|---|---|---|---|
| **ساخته‌شده برای** | گفتگو در اپ Claude | ‏Claude Code، در همهٔ پروژه‌هایتان | ‏Claude Code، هر بار یک پروژه |
| **چه نگه می‌دارد** | موضوع‌هایی دربارهٔ شما: نقشتان، ترجیحاتتان، کار در جریانتان | قاعده‌هایی که برای Claude می‌نویسید ‏(CLAUDE.md)، و یادداشت‌هایی که Claude دربارهٔ شما و پروژه‌هایتان نگه می‌دارد | این پروژه همین حالا کجاست، تصمیم‌ها و دلیلشان، چه چیزی خراب شد، و دفتر روزانهٔ کلمه‌به‌کلمهٔ هر تبادل |
| **کجا نگه‌داری می‌شود** | در حساب Claude شما | ‏CLAUDE.md در پروژهٔ شماست. یادداشت‌های خود Claude در پوشه‌ای پنهان در پوشهٔ خانگی شماست | یک پوشهٔ `persi` درون پروژهٔ شما، کنار کارتان |
| **گفتگوی تازه با این شروع می‌شود** | آنچه دربارهٔ شما به یاد دارد | قاعده‌های شما و یادداشت‌های Claude | وضعیت فعلی پروژه، به‌علاوهٔ سه تبادل آخر شما |
| **می‌گوید کِی از نو شروع کنید** | ❌ خیر | ❌ خیر | ✅ بله |
| **خودش را بهتر می‌کند** | ❌ خیر | ❌ خیر | ✅ تغییراتی برای خودش پیشنهاد می‌دهد و شما تک‌تک آن‌ها را تأیید می‌کنید |

خلاصه اینکه: حافظهٔ Claude دربارهٔ **شما** است. PersiAlgo دربارهٔ **پروژه** است: امروز کجاست، چه تصمیمی گرفته شده و قدم بعدی چیست.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>و چه فرقی با دیگر ابزارهای حافظه دارد؟

راه‌های زیادی برای دادن حافظه به دستیارهای هوش مصنوعی ابداع شده است. بیشترشان در یکی از چهار نوع جا می‌گیرند.

<details>
<summary><b>مقایسهٔ چهار نوع</b></summary>

| نوع | نمونه‌ها | چطور کار می‌کند | در مقایسه با PersiAlgo |
|---|---|---|---|
| **فایل‌های قاعده که خودتان می‌نویسید** | ‏CLAUDE.md، AGENTS.md، قاعده‌های Cursor | یک فایل متنی از دستورها که دستیار در آغاز می‌خواند | برای قاعده‌های ماندگاری مثل "always reply in British English" عالی است. اما پیگیری نمی‌کند کارتان به کجا رسیده، مگر خودتان بازنویسی‌اش کنید. PersiAlgo یک خط به CLAUDE.md اضافه می‌کند و بخش متغیر را در `persi` نگه می‌دارد |
| **فایل‌های دفترچه که از او می‌خواهید به‌روزشان کند** | ‏Memory Bank در Cline | چند فایل متنی. وقتی بخواهید تازه‌شان کنید می‌گویید "update memory bank" | نزدیک‌ترین خویشاوند PersiAlgo: فایل‌های ساده‌ای که می‌توانید بخوانید. تفاوت: PersiAlgo بی‌آنکه از او بخواهند در حین کار دفترچه‌اش را به‌روز می‌کند، دفتر روزانه را خودش می‌نویسد و می‌گوید کِی از نو شروع کنید |
| **یادداشت‌هایی که دستیار خودش نگه می‌دارد** | حافظهٔ خودکار Claude Code | دستیار خودش تصمیم می‌گیرد چه ذخیره کند، در پوشه‌ای پنهان بیرون از پروژهٔ شما | هیچ نگهداری لازم ندارد، اما از دید پنهان است. دفترچهٔ PersiAlgo در خود پروژه است، جایی که می‌توانید ببینید، ویرایش کنید و با خود ببرید |
| **پایگاه‌داده‌های حافظه** | افزونهٔ claude-mem. برای توسعه‌دهندگانی که اپ می‌سازند: Mem0، Zep، Letta | آنچه رخ می‌دهد را در یک پایگاه‌داده ثبت می‌کند و بعداً تکه‌های مرتبط را بازمی‌گرداند | قدرتمند و خودکار، اما نمی‌توانید همین‌طوری بازش کنید و یک خط را درست کنید، و بعضی‌شان به نرم‌افزار اضافه‌ای نیاز دارند که در پس‌زمینه اجرا شود. PersiAlgo فقط فایل متنی ساده است و دیگر هیچ |

</details>

چیزی که PersiAlgo را متمایز می‌کند همین ترکیب است: دفترچه‌ای که می‌توانید بخوانید، برایتان به‌روز نگه داشته می‌شود، فقط چیزهای مرتبط را بارگذاری می‌کند، می‌گوید کِی از نو شروع کنید و با تأیید شما بهتر می‌شود.

**می‌توانم آن را همراه بقیه استفاده کنم؟** فایل‌های قاعده و حافظهٔ خود Claude: بله، PersiAlgo طوری ساخته شده که کنار آن‌ها کار کند. به Claude می‌گوید یادداشت‌های پروژه را در `persi` و واقعیت‌های مربوط به شما را در حافظهٔ خود Claude نگه دارد، پس هیچ چیز دو بار ذخیره نمی‌شود. افزونهٔ حافظهٔ دیگری هم ممکن است، اما آن‌وقت دو سیستم در آغاز هر گفتگو یادداشت بارگذاری می‌کنند، یعنی خواندن بیشتر برای Claude و شاید همان یادداشت در دو جا. هر بار یکی را امتحان کنید. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>امن است؟ هزینه‌اش چقدر است؟
- 🔒 **دفترچهٔ شما روی رایانهٔ خودتان می‌ماند.** فایل‌های متنی ساده در پوشهٔ پروژه‌تان هستند. بازشان کنید، بخوانید، ویرایش کنید.
- 📵 **هرگز PersiAlgo خودسرانه چیزی را به جایی نمی‌فرستد.** تنها چیزی که ممکن است از رایانهٔ شما خارج شود ایدهٔ بهبودی است که خودتان برای اشتراک انتخاب می‌کنید. اول متن دقیق را می‌بینید و بدون تأیید شما چیزی نمی‌رود.
- 🆓 **رایگان و متن‌باز است** (مجوز AGPL). به Claude Code نیاز دارید که همراه طرح‌های پولی Claude (Pro و بالاتر) می‌آید. طرح رایگان آن را ندارد.
- 🪶 **سبک است.** در آغاز هر گفتگو Claude حداکثر ۱۰٬۰۰۰ نویسه از دفترچه را می‌خواند، حدود سه صفحه. نوشتن دفتر روزانه هزینه‌ای ندارد، چون PersiAlgo بدون درخواست از Claude آن را می‌نویسد.
- ↩️ **برگرداندنش آسان است.** پوشهٔ `persi` را پاک کنید تا پروژه به حالت عادی برگردد.

<p align="left"><a href="#readme-top">↑ بازگشت به بالا</a></p>

---

## <a name="try-it-in-5-minutes"></a>در ۵ دقیقه امتحانش کنید

### <a name="what-you-need"></a>آنچه لازم دارید
- **اپ دسکتاپ Claude** برای Mac یا Windows ‏([دانلود](https://claude.com/download))، با ورود به حساب.
- یک **طرح پولی Claude** (‏Pro یا بالاتر). Claude Code جزو طرح رایگان نیست.
- زبانهٔ **Code** در همان اپ. این همان Claude Code است: بخشی از Claude که با فایل‌های یک پوشه روی رایانهٔ شما کار می‌کند.

> [!NOTE]
> **فقط در Claude Code.** این PersiAlgo یک افزونهٔ Claude Code است، پس در زبانهٔ Code اپ دسکتاپ Claude و در Claude Code درون ترمینال کار می‌کند. در Chat اپ یا در claude.ai کار نمی‌کند، چون آنجا افزونه‌های Claude Code اجرا نمی‌شوند.

### <a name="1-install-it-once"></a>۱. نصبش کنید (یک بار)
1. در زبانهٔ Code روی **+** کنار جعبهٔ پیام کلیک کنید، سپس روی **Plugins**.
2. گزینهٔ **Add marketplace** را انتخاب کنید و `kuialek/persialgo` را تایپ کنید. (هر marketplace فهرستی از افزونه‌هاست؛ این یکی PersiAlgo را دارد.)
3. افزونهٔ **persialgo** را نصب کنید.

> [!IMPORTANT]
> **آن را برای خودتان نصب کنید.** خودِ **Install** را بزنید، یا از منوی آن **Install for me** را انتخاب کنید تا PersiAlgo در همهٔ پروژه‌هایتان باشد. دو گزینهٔ دیگر، **Install for project (shared)** و **Install for project (personal)**، PersiAlgo را فقط در یک پوشه می‌گذارند و نوار روشن‌کردن هیچ جای دیگری نشان داده نمی‌شود.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

فعلاً می‌توانید از افزونهٔ دیگر، **appbuildalgo**، بگذرید ([چیست](#add-on-appbuildalgo)).

<details><summary>از Claude Code در ترمینال استفاده می‌کنید؟</summary>


<div dir="ltr">

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```

</div>

</details>

### <a name="2-make-a-practice-project"></a>۲. یک پروژهٔ تمرینی بسازید
پروژه فقط یک پوشه است. یک پوشهٔ خالی بسازید، مثلاً `trip-planner` در Documents. سپس در زبانهٔ Code یک نشست تازه شروع کنید: روی انتخابگر پوشهٔ پروژه، کنار انتخابگر محیط، کلیک کنید و پوشه‌تان را برگزینید. (همان‌جا در اپ انتخابش کنید. تایپ کردن مسیر پوشه در ترمینال آن را باز نمی‌کند.) خودِ `trip-planner` را انتخاب کنید، نه Documents را: [چرا مهم است](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>۳. PersiAlgo را روشن کنید
نواری بالای جعبهٔ پیام می‌گوید **PersiAlgo isn't on in this project**. دکمهٔ **Turn on** را بزنید.

> [!TIP]
> **اگر اتفاقی نیفتاد:** `/persialgo:init` را تایپ کنید و Enter بزنید. (این مشکل در نسخهٔ 0.2.0 بود و در 0.2.1 رفع شده است.)

‏Claude می‌پرسد نسخهٔ **Lite** را می‌خواهید یا **Obsidian**. بگویید Lite ‏([فرقشان چیست؟](#lite-or-obsidian)). بعد حداکثر سه سؤال کوتاه می‌پرسد: پروژه چیست، الان چه می‌کنید، و چه کاری را هرگز نباید انجام دهد. برای هرکدام یک جمله کافی است.

### <a name="4-watch-it-remember"></a>۴. ببینید چطور به خاطر می‌سپارد
1. چیزی به Claude بگویید، مثلاً: *"دارم برای چهار روز در لیسبون در ماه مه برنامه می‌ریزم. بودجه ۸۰۰ یورو. از موزه خوشم نمی‌آید."* کمی دربارهٔ آن گفتگو کنید.
2. ‏`/clear` را تایپ کنید و Enter بزنید. با این کار گفتگوی تازه‌ای شروع می‌شود: گفتگوی قبلی از دید Claude محو می‌شود.
3. بپرسید: *"کجا بودیم؟"*

‏Claude از روی دفترچه جواب می‌دهد: لیسبون، مه، ۸۰۰ یورو، بدون موزه. این یعنی PersiAlgo دارد کار می‌کند. 🎉

### <a name="what-youll-see"></a>آنچه خواهید دید

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| کجا | چه نوشته | یعنی چه |
|---|---|---|
| بالای جعبهٔ پیام | ‏**PersiAlgo isn't on in this project** با دو دکمه، **Turn on** و **Not in this project** | ‏PersiAlgo نصب شده اما هنوز در این پوشه روشن نیست |
| بالای جعبهٔ پیام، پیش از نخستین پیام شما | ‏**PersiAlgo · 2 recent conversations here. Load at start:** با **Standard**، **All recent** و **None** | در این پروژه گفتگوهای دیگری هم دارید. Standard فهرستی کوتاه از آن‌ها را بارگذاری می‌کند (و پس از `/clear`، انتهای گفتگویی را که پاک کردید)؛ All recent تازه‌ترین تبادل‌هایشان را بارگذاری می‌کند؛ None هیچ چیز. اگر نادیده‌اش بگیرید، Standard اعمال می‌شود |
| زیر جعبهٔ پیام | **PersiAlgo on · 3 since reset · 18% full** | روشن است. عدد اول تبادل‌های شما از آخرین شروع دوباره را می‌شمارد؛ عدد دوم نشان می‌دهد این گفتگو چقدر پر شده است |
| در پایان یک پاسخ | **↻ Good reset point: type /clear.** | لحظهٔ خوبی برای شروع گفتگوی تازه |
| در پایان یک پاسخ | **PersiAlgo proposal: … Approve?** | ‏Claude ایده‌ای برای بهتر کردن خود PersiAlgo دارد. بله یا خیر بگویید |
| در پوشهٔ پروژهٔ شما | یک پوشهٔ تازهٔ **persi** | دفترچه ([داخلش چیست](#whats-in-the-persi-folder)) |

<p align="left"><a href="#readme-top">↑ بازگشت به بالا</a></p>

---

## <a name="everyday-use"></a>استفادهٔ روزمره

### <a name="the-rhythm"></a>ریتم کار
1. **پوشهٔ پروژه‌تان را** در زبانهٔ Code باز کنید و مثل همیشه گفتگو کنید.
2. **وقتی Claude گفت ↻ Good reset point، ‏`/clear` را تایپ کنید.** Claude این را وقتی می‌گوید که کاری تمام شده، موضوع را عوض کرده‌اید، یا گفتگو طولانی شده (PersiAlgo پس از ۱۲ تبادل یا وقتی گفتگو نیمه‌پر شد به او یادآوری می‌کند). هیچ چیز مهمی از دست نمی‌رود.
3. **هر وقت خواستید برگردید،** فردا یا ماه بعد، و بپرسید *"کجا بودیم؟"*

برای هر پروژه یک پوشه داشته باشید. هر کدام دفترچهٔ خودش را می‌گیرد.

### <a name="open-the-projects-own-folder"></a>پوشهٔ خودِ پروژه را باز کنید
‏PersiAlgo در پوشه‌ای کار می‌کند که نشست شما با آن باز شده، و دفترچه (`persi`) را درست درون همان می‌گذارد. پس همیشه پوشهٔ خودِ پروژه را باز کنید، مثلاً `~/Documents/trip-planner`:


<div dir="ltr">

```
~/Documents/              ✗ نه پوشهٔ بالاتر
└── trip-planner/         ✓ این را باز کنید
    ├── persi/            ← دفترچه اینجا زندگی می‌کند
    └── photos/           ✗ نه پوشه‌ای درونش
```

</div>


- **نه پوشهٔ بالاتر** (`~/Documents`). PersiAlgo برای همهٔ محتوای Documents یک دفترچه نگه می‌داشت، پروژه‌هایتان را قاطی می‌کرد، و دفترچهٔ درون `trip-planner` را نمی‌دید.
- **نه پوشه‌ای درونش** (`~/Documents/trip-planner/photos`). PersiAlgo دفترچه را در `photos` جستجو می‌کند، پیدا نمی‌کند و پیشنهاد می‌دهد همان‌جا روشن شود، که یک دفترچهٔ دوم می‌سازد. اگر در پوشه‌ای که می‌دانید روشن است **PersiAlgo isn't on in this project** را دیدید، احتمالاً پوشهٔ اشتباهی را باز کرده‌اید.

می‌توانید چند گفتگو را هم‌زمان در یک پروژه باز داشته باشید. هر کدام دفتر روزانه و شمارندهٔ خودش را دارد و دفترچه را مشترک دارند: به نوبت `state.md` را تغییر می‌دهند و وقتی گفتگوی دیگری آن را تغییر داد به Claude خبر داده می‌شود.

### <a name="commands"></a>فرمان‌ها
لازم نیست حفظشان کنید. جز `/clear` و `/persialgo:scout`، می‌توانید با زبان ساده هم بخواهید، مثل *"اینجا PersiAlgo را روشن کن"* یا *"آن ایده را به پروژهٔ PersiAlgo بفرست"*.

| این را تایپ کنید | چه کار می‌کند | کِی استفاده کنید | چه کسی می‌تواند شروعش کند |
|---|---|---|---|
| دکمهٔ **Turn on**، یا `/persialgo:init` | دفترچهٔ `persi` را در این پوشه می‌سازد و چند سؤال برای پر کردنش می‌پرسد | یک بار برای هر پروژه | شما، یا Claude وقتی بخواهید |
| دکمهٔ **Not in this project** | نوار روشن‌کردن را در این پوشه برای همیشه پنهان می‌کند | برای پوشه‌هایی که دفترچه لازم ندارند. بعداً هم می‌توانید آنجا `/persialgo:init` را تایپ کنید | شما |
| `/clear` | گفتگوی تازه‌ای شروع می‌کند. دفترچه می‌ماند | وقتی Claude می‌گوید ↻ Good reset point، یا وقتی سراغ کار تازه‌ای می‌روید | **فقط شما** |
| `/persialgo:improve` | آنچه خراب شد را به پیشنهادهایی برای بهتر کردن PersiAlgo تبدیل می‌کند، یا پیشنهادی را که تأیید کرده‌اید اجرا می‌کند | پس از اینکه به یک **PersiAlgo proposal** بله گفتید، یا گاه‌به‌گاه برای مرور آنچه خراب شد | شما، یا Claude وقتی بله بگویید |
| `/persialgo:share` | پس از بررسی حریم خصوصی و تأیید شما، یک ایدهٔ بهبود را به پروژهٔ PersiAlgo در GitHub می‌فرستد ([جزئیات](#2-share-ideas-back)) | وقتی دوست دارید PersiAlgo همه هم بهتر شود | شما، یا Claude وقتی بله بگویید |
| `/persialgo:scout` | در وب دنبال تازه‌های ابزارهای هوش مصنوعی می‌گردد و دربارهٔ اینکه PersiAlgo چطور می‌تواند از آن‌ها بهره ببرد با شما گفتگو می‌کند. فقط پیشنهاد می‌دهد؛ هرگز چیزی را تغییر نمی‌دهد | گاه‌به‌گاه، مثلاً ماهی یک بار | **فقط شما**: خودتان تایپش کنید |
| `/appbuildalgo:build` *چه چیزی ساخته شود* | یک قابلیت را گام‌به‌گام، با بررسی در طول مسیر، می‌سازد ([افزونهٔ جانبی](#add-on-appbuildalgo)) | کارهای ساخت بزرگ‌تر، اگر افزونهٔ جانبی را نصب کرده باشید | شما، یا Claude وقتی بخواهید |

### <a name="whats-in-the-persi-folder"></a>درون پوشهٔ persi چیست
| فایل | چیست | می‌توانید ویرایشش کنید؟ |
|---|---|---|
| `state.md` | یک صفحه: پروژه چیست، الان چه می‌گذرد، بعدی چیست، پرسش‌های باز، چیزهایی که باید از آن‌ها پرهیز کرد. Claude با پیشرفت کار آن را به‌روز می‌کند | بله. اگر چیزی اشتباه است، درستش کنید یا به Claude بگویید |
| `CONTEXT-MAP.md` | تابلوهای راهنما برای Claude: "وقتی دربارهٔ X حرف می‌زنیم، Y را ببین". Claude فقط وقتی فایلی را باز می‌کند که تابلویش جور باشد، پس هر بار همه‌چیز را نمی‌خواند | بله. یا بگویید *"یک تابلو اضافه کن: وقتی دربارهٔ بودجه حرف می‌زنیم، budget.md را ببین"* |
| `decisions.md` | دفتر روزانهٔ تصمیم‌ها و دلیل‌هایشان. فقط به آن افزوده می‌شود | اگر خواستید بیفزایید؛ خط‌های قدیمی را بازنویسی نکنید |
| `friction-log.md` | چیزهایی که خراب شدند، مثل بد فهمیدن Claude یا دوباره‌کاری. PersiAlgo از آن یاد می‌گیرد | اگر خواستید بیفزایید |
| `thread.md` | سه تبادل تازه از همهٔ گفتگوهای شما در اینجا، که خودکار نوشته می‌شود | دست نزنید: PersiAlgo آن را می‌نویسد |
| `log/` | دفتر روزانهٔ کلمه‌به‌کلمهٔ هر تبادل، یک فایل برای هر گفتگو و هر روز | دست نزنید: PersiAlgo آن را می‌نویسد |
| `settings.json` | اینکه PersiAlgo در آغاز هر گفتگو چقدر بارگذاری کند (`limits`، بر حسب نویسه، از ۵۰۰ تا ۳۰٬۰۰۰)، و از گفتگوهای دیگرتان چه بارگذاری کند (`recentAtStart`: ‏`auto`، `all` یا `none`). سقف‌های بالاتر در هر گفتگو توکن بیشتری می‌برند | بله. پروژه‌هایی که پیش از 0.2.2 شروع شده‌اند آن را ندارند: از الگو کپی‌اش کنید یا از Claude بخواهید |
| `PRIVATE.md` | اختیاری. اگر وجود داشته باشد، PersiAlgo هرگز پیشنهاد اشتراک چیزی از این پروژه را نمی‌دهد | بسازیدش یا پاکش کنید |
| `OBSIDIAN.md` | اختیاری. نسخهٔ Obsidian را روشن می‌کند | بسازیدش یا پاکش کنید |

### <a name="lite-or-obsidian"></a>‏Lite یا Obsidian؟
- ‏**Lite** (پیش‌فرض): فایل‌های متنی ساده. در هر اپی باز می‌شوند و GitHub آن‌ها را زیبا نشان می‌دهد.
- ‏**Obsidian**: همان فایل‌ها، به‌علاوهٔ نقشهٔ ذهنی تابلوهای راهنمای شما (`persi/map.canvas`) برای اپ یادداشت‌برداری [Obsidian](https://obsidian.md). PersiAlgo پس از هر پاسخ آن را دوباره می‌کشد. برای جابه‌جایی، `persi/OBSIDIAN.md` را اضافه یا پاک کنید.

هر دو نسخه از یک دفترچه استفاده می‌کنند، پس هر بهبودی به هر دو کمک می‌کند.

### <a name="private-projects"></a>پروژه‌های خصوصی
- خود PersiAlgo هرگز دفترچهٔ شما را به جایی نمی‌فرستد.
- اگر پروژه‌تان در git است و آن را به جایی push می‌کنید، `state.md`، `decisions.md` و دیگر صفحه‌های دفترچه همراهش می‌روند، چون بخشی از پروژه‌اند. دفتر روزانهٔ کلمه‌به‌کلمه (`log/`، `thread.md`) به‌طور پیش‌فرض روی رایانهٔ شما می‌ماند.
- هرگز نمی‌خواهید دربارهٔ اشتراک از یک پروژه از شما سؤال شود؟ وقتی پرسیده شد پاسخ دهید **Never from this project**، یا `persi/PRIVATE.md` را بسازید.

### <a name="add-on-appbuildalgo"></a>افزونهٔ جانبی: appBuildAlgo
برای ساختن اپ یا کد. شما توضیح می‌دهید چه می‌خواهید، و چهار دستیار به نوبت کار می‌کنند:


<div dir="ltr">

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 منتقد<br/>برنامه را بررسی می‌کند،<br/>هر چیز مبهمی را از شما می‌پرسد"] --> B["🔨 سازنده<br/>آن را می‌سازد"]
    B --> V["🧪 آزماینده<br/>آن را می‌آزماید"]
    V -- "رد می‌شود (تا ۳ دور)" --> B
    V -- "قبول می‌شود" --> D["📝 مستندساز<br/>کارهای انجام‌شده را می‌نویسد"]
```

</div>


پیش از گام‌های پرخطر، بر اساس فهرستی که در `persi/APPROVALS.md` در اختیار شماست، از شما می‌پرسد. لازم است PersiAlgo در پروژه روشن باشد. **appbuildalgo** را از همان marketplace نصب کنید، سپس `/appbuildalgo:build` را تایپ کنید و بگویید چه می‌خواهید ساخته شود.

### <a name="turning-it-off"></a>خاموش کردن
- **در یک پروژه:** پوشهٔ `persi` را پاک کنید یا نامش را عوض کنید. PersiAlgo همچنین یک خط به `CLAUDE.md` افزوده که به دفترچه اشاره می‌کند؛ آن خط را هم می‌توانید پاک کنید.
- **همه‌جا:** روی **+** ← **Plugins** ← **Manage plugins** کلیک کنید، persialgo را پیدا و حذف کنید. اپ پیش از حذف هر چیزی می‌پرسد **Remove plugin?**. حذف marketplace به نام **persialgo** همین کار را در یک گام انجام می‌دهد، چون حذف یک marketplace افزونه‌هایش را هم حذف می‌کند. در ترمینال: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>اگر چیزی درست به نظر نمی‌رسد
- **زدن Turn on کاری نکرد:** `/persialgo:init` را تایپ کنید و Enter بزنید. به‌روزرسانی PersiAlgo به 0.2.1 یا بالاتر دکمه را درست می‌کند.
- **خط "PersiAlgo on" زیر جعبهٔ پیام نیست:** فقط در پوشه‌هایی نشان داده می‌شود که PersiAlgo در آن‌ها روشن است. `/clear` را تایپ کنید و پس از پاسخ بعدی Claude دوباره نگاه کنید.
- **در پروژه‌های دیگرم PersiAlgo دیده نمی‌شود:** احتمالاً فقط برای یک پروژه نصب شده است. حذفش کنید، سپس دوباره با **Install** یا **Install for me** نصبش کنید.
- **به نظر می‌رسد Claude چیزی را فراموش کرده:** بپرسید *"در persi/state.md چه نوشته؟"* اگر Claude بدون باز کردن فایل پاسخ داد، PersiAlgo کار می‌کند و آن صفحه فقط قدیمی شده است. بگویید *"state.md را با جایی که هستیم به‌روز کن"*.
- **هنوز گیر کرده‌اید؟** از Claude بپرسید *"آیا PersiAlgo در این گفتگو بارگذاری شده؟"* می‌تواند ببیند دفترچهٔ PersiAlgo رسیده یا نه.

<p align="left"><a href="#readme-top">↑ بازگشت به بالا</a></p>

---

## <a name="make-it-yours"></a>مال خودتان کنید

سه گام هست و می‌توانید در هر کدام بایستید.

### <a name="1-shape-it-as-you-go-no-setup"></a>۱. در حین کار شکلش دهید (بدون راه‌اندازی)
- **به پیشنهادها پاسخ دهید.** هر **PersiAlgo proposal: … Approve?** از چیزی می‌آید که برای شما خراب شده است. اگر بله بگویید، Claude فرمان `/persialgo:improve` را اجرا می‌کند. PersiAlgo نصب‌شده در هر به‌روزرسانی جایگزین می‌شود، پس نمی‌تواند خودش را تغییر دهد. به‌جای آن Claude پیشنهاد می‌کند ایده را به پروژه بفرستد (گام ۲). وقتی نسخهٔ خودتان را داشته باشید (گام ۳)، یک بله مستقیماً نسخهٔ شما را تغییر می‌دهد.
- **تابلوی راهنما بیفزایید** به `CONTEXT-MAP.md` برای فایل‌هایی که مدام به آن‌ها برمی‌گردید.
- **گاه‌به‌گاه `/persialgo:scout` را اجرا کنید** تا بشنوید چه چیز تازه‌ای در ابزارهای هوش مصنوعی می‌تواند کمک کند.

### <a name="2-share-ideas-back"></a>۲. ایده‌ها را برگردانید
وقتی پیشنهادی را تأیید می‌کنید، PersiAlgo می‌تواند آن را به‌صورت یک ایدهٔ عمومی (یک "issue" در GitHub) که هر کسی می‌تواند بخواند به پروژه بفرستد. به این ترتیب هر نسخه به بهتر شدن PersiAlgo کمک می‌کند.
- ‏Claude اول می‌پرسد و پیش از رفتن هر چیزی متن دقیق را نشانتان می‌دهد. هر بله فقط برای یک ایده است.
- متن مسئله را فقط با کلیات توصیف می‌کند. یک بررسی داخلی مسیر فایل‌ها، نام پروژه‌ها و افراد، نشانی‌های ایمیل، پیوندها و کلیدها را پیدا می‌کند و پیش از اینکه از شما پرسیده شود حذفشان می‌کند.
- فرستادنش با خودتان است: Claude پیوندی به یک صفحهٔ از پیش پرشدهٔ GitHub به شما می‌دهد و تا وقتی **Submit** را نزنید چیزی فرستاده نمی‌شود. به یک حساب رایگان GitHub نیاز دارید. (اگر از ابزار خط فرمان GitHub استفاده می‌کنید، Claude می‌تواند پس از تأیید شما خودش آن را بفرستد.)

### <a name="3-get-your-own-copy"></a>۳. نسخهٔ خودتان را داشته باشید
داشتن نسخهٔ خودتان یعنی یک بله به پیشنهاد، PersiAlgo شما را فوراً تغییر می‌دهد، خودتان تصمیم می‌گیرید چه چیزی وارد شود، و می‌توانید نسخه‌تان را با دیگران به اشتراک بگذارید.

**چرا نسخه‌ای روی رایانه، نه فقط در GitHub:** وقتی افزونه‌ای نصب می‌کنید، اپ نسخهٔ خودش را نگه می‌دارد و در هر به‌روزرسانی جایگزینش می‌کند، پس PersiAlgo نمی‌تواند آن نسخه را تغییر دهد. برای بهتر کردن خودش، PersiAlgo به نسخه‌ای نیاز دارد که اپ مستقیماً از پوشه‌ای از آنِ شما بارگذاری کند. fork شما در GitHub جایی است که از آن نسخه پشتیبان گرفته و به اشتراک گذاشته می‌شود.

> [!NOTE]
> **مجوز به زبان ساده:** می‌توانید از PersiAlgo استفاده کنید، تغییرش دهید و به اشتراکش بگذارید. اگر نسخهٔ تغییریافته‌ای را به اشتراک می‌گذارید، آن را با همان مجوز (AGPL-3.0-or-later) و همراه کد منبعش به اشتراک بگذارید. اگر نسخهٔ تغییریافته‌ای را از طریق شبکه برای دیگران اجرا می‌کنید، مثلاً درون یک سرویس آنلاین، کد منبعش را به آن‌ها هم عرضه کنید.

**لازم دارید:** یک حساب رایگان GitHub.

1. **نسخهٔ خودتان را در GitHub بسازید.** نشانی [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) را باز کنید و **Fork** را بزنید. حالا `github.com/YOUR-NAME/persialgo` را دارید.
2. **بگذارید Claude راه‌اندازی‌اش کند.** زبانهٔ Code را در هر پوشه‌ای باز کنید و بگویید:
   > *من PersiAlgo را در github.com/YOUR-NAME/persialgo فورک کرده‌ام. آن را در پوشه‌ای به نام persialgo در پوشهٔ خانگی‌ام دانلود کن و کارها را طوری تنظیم کن که اپ Claude نسخهٔ من را به‌جای نسخهٔ نصب‌شده بارگذاری کند. پیش از انجام هر گام آن را توضیح بده.*

   ‏Claude نسخهٔ شما را دانلود می‌کند و پوشهٔ افزونه‌اش را در `~/.claude/skills/` پیوند می‌دهد، جایی که اپ در هر نشست تازه افزونه‌های شخصی را برمی‌دارد. همچنین PersiAlgo نصب‌شده را حذف می‌کند: تا وقتی آن نصب باشد، اولویت با آن است و نسخهٔ شما نادیده گرفته می‌شود. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **بررسی کنید که کار کرد.** گفتگوی تازه‌ای شروع کنید و بپرسید *"کدام نسخهٔ PersiAlgo بارگذاری شده؟"* Claude می‌تواند پوشه‌ای را که از آن بارگذاری شده ببیند. تغییرات نسخهٔ شما از گفتگوی تازهٔ بعدی‌تان اعمال می‌شوند.

**از آن به بعد:**
- وقتی به پیشنهادی بله می‌گویید، Claude نسخهٔ شما را تغییر می‌دهد و آن را به‌صورت گامی ذخیره می‌کند که می‌توانید برگردانید. گفتگوی بعدی‌تان از نسخهٔ تازه استفاده می‌کند.
- برای نگه داشتن تغییراتتان در GitHub بگویید *"تغییرات PersiAlgo من را به fork من push کن"*.
- برای پیشنهاد تغییری به پروژهٔ اصلی بگویید *"برای آن تغییر یک pull request باز کن"*. همان قواعد حریم خصوصیِ اشتراک‌گذاری اعمال می‌شود.
- برای گرفتن تازه‌ترین تغییرات از نسخهٔ اصلی بگویید *"تازه‌ترین تغییرات kuialek/persialgo را بیاور و بگو چه چیزی عوض شده"*.

<details>
<summary><b>اشتراک نسخهٔ خودتان با دیگران</b></summary>

آن‌ها `YOUR-NAME/persialgo` را به‌عنوان marketplace اضافه می‌کنند و **persialgo** را از آن نصب می‌کنند، درست مانند [نصبش کنید](#1-install-it-once). در ترمینال یک خط است: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

اگر از قبل PersiAlgo دارند، اول marketplace به نام **persialgo** را حذف می‌کنند، مانند [خاموش کردن](#turning-it-off) (یا `/plugin marketplace remove persialgo` در ترمینال). marketplace شما همان نام نسخهٔ اصلی را دارد، و Claude Code با نامی که قبلاً گرفته شده marketplace دومی اضافه نمی‌کند. حذفش PersiAlgo را حذف می‌کند، اما پروژه‌هایشان پوشه‌های `persi` خود را نگه می‌دارند، پس یادداشت‌هایشان می‌ماند. برای بازگشت به نسخهٔ اصلی در آینده، همین کار را با `kuialek/persialgo` انجام می‌دهند.

هر تغییر به شمارهٔ نسخهٔ تازه‌ای نیاز دارد، وگرنه کسانی که نسخهٔ شما را نصب کرده‌اند آن را دریافت نمی‌کنند. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="left"><a href="#readme-top">↑ بازگشت به بالا</a></p>

---

## <a name="for-developers"></a>برای توسعه‌دهندگان

### <a name="layout"></a>ساختار

<div dir="ltr">

```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```

</div>

چطور کار می‌کند، و ستارهٔ قطبی که هر تغییر با آن سنجیده می‌شود: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). آنچه در هر نوبت به Claude گفته می‌شود: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). قاعده‌هایی که خودبهبودی هرگز نمی‌تواند به آن‌ها دست بزند: [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>اجرا از یک کلون

<div dir="ltr">

```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```

</div>

گزینهٔ `--plugin-dir` یک پرچم ترمینال فقط برای یک نشست است. در اپ دسکتاپ، به‌جای آن پوشهٔ افزونه را در `~/.claude/skills/` پیوند دهید: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. در هر نشست تازه، هم در اپ و هم در ترمینال، با نام `persialgo@skills-dir` بارگذاری می‌شود. در هر صورت، اول نسخهٔ marketplace را حذف کنید: افزونهٔ نصب‌شده با همان نام اولویت دارد و نسخهٔ دیگر نادیده گرفته می‌شود. در یک کلون، `/persialgo:improve` پیشنهادهای تأییدشده را به commitهایی همراه با یک مدخل CHANGELOG و افزایش نسخهٔ وصله تبدیل می‌کند.

### <a name="tests"></a>آزمون‌ها

<div dir="ltr">

```bash
claude plugin test plugins/persialgo
```

</div>


### <a name="releasing"></a>انتشار
فایل `plugin.json` یک نسخه تعیین می‌کند که نسخه‌های نصب‌شده را به آن سنجاق می‌کند: یک تغییر فقط وقتی به کاربران می‌رسد که شمارهٔ نسخه بالا برود. marketplaceهای شخص ثالث به‌طور پیش‌فرض خودکار به‌روز نمی‌شوند، پس کاربران خودشان به‌روزش می‌کنند (در صفحهٔ Plugins اپ، یا با `claude plugin update persialgo@persialgo`)، سپس `/reload-plugins` را اجرا می‌کنند یا دوباره راه‌اندازی می‌کنند.

### <a name="project-memory-layout"></a>ساختار حافظهٔ پروژه
<details>
<summary>هر فایل در <code>persi/</code> چه می‌کند، و git کدام‌ها را نادیده می‌گیرد</summary>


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

### <a name="troubleshooting-technical"></a>عیب‌یابی (فنی)
- از v0.2 به بعد PersiAlgo به‌صورت یک mod درون Claude Code اجرا می‌شود و به Node.js نیاز ندارد، پس خطای "node not found" نمی‌تواند از آن باشد.
- در یک نشست ترمینال، `/context` پس از `/clear` نشان می‌دهد حافظهٔ دوباره‌بارگذاری‌شده چقدر کوچک است، و `claude --debug` هر hook ناموفق PersiAlgo را ثبت می‌کند.

### <a name="translations"></a>ترجمه‌ها
مرجع، README انگلیسی است. ترجمه‌های [`i18n/`](./) بخش‌به‌بخش از آن پیروی می‌کنند و فرمان‌ها، نام فایل‌ها و پیوندها را دقیقاً همان‌طور که آنجاست نگه می‌دارند. ممکن است عقب بمانند: هر جا با هم فرق داشتند، حق با انگلیسی است. در زبان خودتان اشتباهی دیدید؟ یک issue یا pull request باز کنید.

وضعیت هر ترجمه، و روش بررسی یا به‌روزرسانی آن: [i18n/README.md](README.md).

### <a name="contributing"></a>مشارکت
به [CONTRIBUTING.md](../CONTRIBUTING.md) نگاه کنید. مشارکت‌ها با همان مجوز پذیرفته می‌شوند، هر pull request مشخص می‌کند چه اصطکاکی را برطرف می‌کند، رفتار تازه با ستارهٔ قطبی (هیچ چیز مهمی از دست نرود، هیچ چیز بی‌اهمیتی بارگذاری نشود) سنجیده می‌شود، و هیچ چیز نباید خلاف آن باشد، و issueها فهرست عمومی پیشنهادها هستند.

## <a name="license"></a>مجوز
‏AGPL-3.0-or-later (مجوز عمومی GNU Affero، نسخهٔ ۳ یا هر نسخهٔ بعدی). به [LICENSE](../LICENSE) نگاه کنید. نسخه‌های تا 0.2.2 با GPL-3.0-or-later منتشر شده‌اند و همچنان تحت همان مجوز می‌مانند.

<p align="left"><a href="#readme-top">↑ بازگشت به بالا</a></p>

</div>
