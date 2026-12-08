<a name="readme-top"></a>

<div dir="rtl">

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude بھول جاتا ہے۔ PersiAlgo اسے ایک نوٹ بک دیتا ہے۔</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Low confidence, needs a native check](https://img.shields.io/badge/translation-low_confidence-c0392b)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · **اردو** · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!WARNING]
> ⚠️ **کم اعتماد: اہلِ زبان سے جانچ ضروری ہے۔** دوسری زبانوں کے مقابلے میں AI کو اس زبان پر کم یقین تھا، اس لیے زیادہ غلطیوں کی توقع رکھیں۔ کسی بھی اہم بات کے لیے، جب تک کوئی اہلِ زبان اسے جانچ نہ لے، انگریزی ورژن پر ہی بھروسا کریں۔
>
> یہ انگریزی README سے AI کی مدد سے ترجمہ کیا گیا ہے۔ بٹن اور اسکرین پر نظر آنے والے پیغامات ویسے ہی انگریزی میں رکھے گئے ہیں جیسے آپ انہیں دیکھیں گے۔ انگریزی نسخہ ہی معیار ہے، اور وہ زیادہ نیا ہو سکتا ہے۔ یہ ترجمہ PersiAlgo 0.2.3 کے لیے کیا گیا۔

‏Claude کے ساتھ لمبی گفتگو سست اور الجھی ہوئی ہو جاتی ہے، اور نئی گفتگو صفر سے شروع ہوتی ہے۔ ‏PersiAlgo ہر پروجیکٹ کے لیے آپ کے کمپیوٹر کے ایک فولڈر میں ایک مختصر نوٹ بک رکھتا ہے: آپ کس چیز پر کام کر رہے ہیں، آپ نے کیا طے کیا، آگے کیا ہے۔ ہر نئی گفتگو اسے پڑھ کر شروع ہوتی ہے۔ اس لیے آپ جتنی بار چاہیں نئے سرے سے شروع کر سکتے ہیں، اور آپ کو کبھی سب کچھ دوبارہ سمجھانا نہیں پڑتا۔

‏PersiAlgo میں ہر چیز ایک اصول پر چلتی ہے: **جو اہم ہے اس میں سے کچھ نہ کھوئیں، جو غیر اہم ہے اس میں سے کچھ لوڈ نہ کریں۔** ‏Claude جو بھی لفظ پڑھتا ہے اس پر وقت اور ٹوکن خرچ ہوتے ہیں، اور ہر اس منٹ پر بھی جو آپ دوبارہ سمجھانے میں لگاتے ہیں۔ یہ آپ کے کام کو ایک گفتگو سے اگلی تک جوڑے رکھتا ہے، اور جب کئی گفتگوئیں ایک ساتھ کھلی ہوں تو انہیں ہم آہنگ رکھتا ہے، جبکہ Claude کم سے کم پڑھتا ہے۔ ([یہ آپ کا کیا بچاتا ہے](#what-it-saves-you))

یہ یہ بھی دیکھتا ہے کہ کیا غلط ہوا، اور خود کو بہتر بنانے کے طریقے تجویز کرتا ہے۔ آپ کی ہاں کے بغیر کچھ نہیں بدلتا۔

> [!NOTE]
> ورژن 0.2، ابھی آزمائش میں ہے۔ تبدیلیوں کی توقع رکھیں۔

**آپ کہاں سے شروع کرنا چاہتے ہیں؟**
- 👀 [بس تجسس ہے: یہ کیا ہے؟](#what-it-does)
- ⏱️ [میں اسے آزمانا چاہتا ہوں (تقریباً 5 منٹ)](#try-it-in-5-minutes)
- 🗂️ [میں اسے اپنے پروجیکٹس میں استعمال کر رہا ہوں](#everyday-use)
- 🍴 [مجھے PersiAlgo کا اپنا ورژن چاہیے](#make-it-yours)
- 🛠️ [میں ڈویلپر ہوں](#for-developers)

---

## <a name="what-it-does"></a>یہ کیا کرتا ہے

<table>
<tr>
<th width="50%">‏PersiAlgo کے بغیر</th>
<th width="50%">‏PersiAlgo کے ساتھ</th>
</tr>
<tr>
<td valign="top">آپ Claude کے ساتھ کسی چیز پر ایک گھنٹہ کام کرتے ہیں۔ گفتگو لمبی ہو جاتی ہے، Claude سلسلہ کھونے لگتا ہے، اور ہر جواب مہنگا ہوتا جاتا ہے کیونکہ Claude ہر بار پوری گفتگو دوبارہ پڑھتا ہے۔ آپ نئی گفتگو شروع کرتے ہیں، اور Claude کو کچھ پتا نہیں ہوتا کہ آپ کیا کر رہے تھے۔</td>
<td valign="top">جب آپ کام کرتے ہیں، Claude ایک صفحے کا خلاصہ رکھتا ہے کہ معاملات کہاں ہیں، ساتھ میں فیصلوں کی ڈائری۔ جب کوئی کام مکمل ہو جائے تو Claude کہتا ہے <b>"↻ Good reset point"</b>۔ آپ نئی گفتگو شروع کرتے ہیں، اور Claude وہیں سے آگے بڑھتا ہے جہاں آپ رکے تھے، کیونکہ وہ پرانی گفتگو کے بجائے نوٹ بک سے شروع کرتا ہے۔</td>
</tr>
</table>

### <a name="how-it-works"></a>یہ کیسے کام کرتا ہے


<div dir="ltr">

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 آپ Claude سے بات کرتے ہیں"] --> B["📓 کام کے ساتھ ساتھ Claude<br/>نوٹ بک تازہ رکھتا ہے"]
    B --> C{"کام مکمل ہو گیا، یا<br/>گفتگو لمبی ہو گئی؟"}
    C -- "ابھی نہیں" --> A
    C -- "ہاں" --> D["↻ Good reset point:<br/>آپ ‎/clear ٹائپ کرتے ہیں"]
    D --> E["✨ نئی گفتگو نوٹ بک<br/>اور آپ کے آخری تین<br/>تبادلے پڑھتی ہے"]
    E --> A
```

</div>


### <a name="what-it-saves-you"></a>یہ آپ کا کیا بچاتا ہے
- **دوبارہ سمجھانا۔** نئی گفتگو نوٹ بک سے شروع ہوتی ہے، اس لیے آپ کو پروجیکٹ دوبارہ نہیں سنانا پڑتا، اور Claude اپنے پہلے جواب یہ جاننے میں ضائع نہیں کرتا کہ معاملات کہاں ہیں۔
- **پھولی ہوئی گفتگو۔** ہر جواب سے پہلے Claude پوری گفتگو دوبارہ پڑھتا ہے، اس لیے لمبی گفتگو ہر بار مہنگی پڑتی ہے اور الجھ جاتی ہے۔ یہ آپ کو بتاتا ہے کہ کب نئے سرے سے شروع کرنا ہے، اور ایسا کرنے پر کوئی اہم چیز نہیں کھوتی۔
- **جو کمپیکٹ کرنا پھینک دیتا ہے۔** جب گفتگو بھر جاتی ہے تو Claude Code اسے کمپیکٹ کرتا ہے: پچھلی باتوں کا اپنا خلاصہ لکھتا ہے، اور جن تفصیلات کی آپ کو ضرورت تھی وہ غائب ہو سکتی ہیں۔ ‏PersiAlgo کے ساتھ آپ اس کے بجائے صحیح وقت پر نئے سرے سے شروع کرتے ہیں، اور جو آگے جاتا ہے وہ جان بوجھ کر لکھا گیا ہوتا ہے، ایسی جگہ جہاں آپ اسے پڑھ اور درست کر سکیں۔ اگر پھر بھی کمپیکٹ ہو جائے تو Claude آپ کے اگلے پیغام کے ساتھ نوٹ بک دوبارہ پڑھ لیتا ہے۔
- **ضرورت سے زیادہ پڑھنا۔** ‏Claude چند چھوٹی فائلوں سے شروع کرتا ہے اور کوئی اور چیز صرف تب کھولتا ہے جب آپ کے سوال کو اس کی ضرورت ہو۔ وہ ڈائری کو پوری پڑھنے کے بجائے اس میں تلاش کرتا ہے۔
- **بے ربط گفتگوئیں۔** ایک پروجیکٹ پر کھلی کئی گفتگوئیں ایک ہی نوٹ بک شیئر کرتی ہیں، باری باری اسے تازہ کرتی ہیں اور ایک دوسرے کا تازہ کام دیکھتی ہیں، اس لیے سب ایک ہی صفحے پر رہتی ہیں۔

یہ دونوں پہلو تولتا ہے: چند ٹوکن خرچ کرنا مناسب ہے اگر وہ آپ کو دوبارہ سمجھانے سے بچائیں، اور کچھ بھی "احتیاطاً" لوڈ نہیں کیا جاتا۔

### <a name="how-is-this-different-from-claudes-own-memory"></a>یہ Claude کی اپنی میموری سے کیسے مختلف ہے؟

‏Claude پہلے ہی کچھ باتیں یاد رکھتا ہے۔ ‏PersiAlgo ایک الگ کام کرتا ہے، اور باقیوں کے ساتھ ساتھ چلتا ہے۔ آپ کو کچھ بھی بند کرنے کی ضرورت نہیں۔

|  | ‏Claude ایپ میموری (Chat) | ‏Claude Code کی اپنی میموری | PersiAlgo |
|---|---|---|---|
| **کس کے لیے بنی** | ‏Claude ایپ میں چیٹ کرنا | ‏Claude Code، آپ کے تمام پروجیکٹس میں | ‏Claude Code، ایک وقت میں ایک پروجیکٹ |
| **کیا رکھتی ہے** | آپ کے بارے میں موضوعات: آپ کا کردار، آپ کی پسند، آپ کا جاری کام | وہ اصول جو آپ Claude کے لیے لکھتے ہیں (CLAUDE.md)، اور وہ نوٹس جو Claude آپ اور آپ کے پروجیکٹس کے بارے میں رکھتا ہے | یہ پروجیکٹ ابھی کہاں ہے، فیصلے اور ان کی وجہ، کیا غلط ہوا، اور ہر تبادلے کی لفظ بہ لفظ ڈائری |
| **کہاں رکھی جاتی ہے** | آپ کے Claude اکاؤنٹ میں | ‏CLAUDE.md آپ کے پروجیکٹ میں ہوتی ہے۔ ‏Claude کے اپنے نوٹس آپ کے ہوم فولڈر کے ایک چھپے ہوئے فولڈر میں ہوتے ہیں | آپ کے پروجیکٹ کے اندر، آپ کے کام کے ساتھ ایک `persi` فولڈر |
| **نئی گفتگو اس سے شروع ہوتی ہے** | جو اسے آپ کے بارے میں یاد ہے | آپ کے اصول اور Claude کے نوٹس | پروجیکٹ کی موجودہ حالت، اور آپ کے آخری تین تبادلے |
| **بتاتا ہے کہ کب نئے سرے سے شروع کریں** | ❌ نہیں | ❌ نہیں | ✅ ہاں |
| **خود کو بہتر بناتا ہے** | ❌ نہیں | ❌ نہیں | ✅ یہ اپنے آپ میں تبدیلیاں تجویز کرتا ہے، اور آپ ہر ایک کو منظور کرتے ہیں |

مختصراً: Claude کی میموری **آپ** کے بارے میں ہے۔ ‏PersiAlgo **پروجیکٹ** کے بارے میں ہے: وہ آج کہاں ہے، کیا طے ہوا اور آگے کیا ہے۔

### <a name="and-how-is-it-different-from-other-memory-tools"></a>اور یہ دوسرے میموری ٹولز سے کیسے مختلف ہے؟

لوگوں نے AI اسسٹنٹس کو میموری دینے کے بہت سے طریقے نکالے ہیں۔ زیادہ تر چار قسموں میں سے کسی ایک میں آتے ہیں۔

<details>
<summary><b>چاروں قسموں کا موازنہ کریں</b></summary>

| قسم | مثالیں | یہ کیسے کام کرتا ہے | ‏PersiAlgo کے مقابلے میں |
|---|---|---|---|
| **اصولوں کی فائلیں جو آپ لکھتے ہیں** | ‏CLAUDE.md، AGENTS.md، Cursor کے اصول | ہدایات کی ایک ٹیکسٹ فائل جو اسسٹنٹ شروع میں پڑھتا ہے | "always reply in British English" جیسے مستقل اصولوں کے لیے بہترین۔ یہ نہیں رکھتی کہ آپ کا کام کہاں تک پہنچا، جب تک آپ خود اسے دوبارہ نہ لکھیں۔ ‏PersiAlgo ‏CLAUDE.md میں ایک لائن جوڑتا ہے اور بدلنے والا حصہ `persi` میں رکھتا ہے |
| **نوٹ بک فائلیں جنہیں اپ ڈیٹ کرنے کو آپ کہتے ہیں** | ‏Cline کا Memory Bank | چند ٹیکسٹ فائلیں۔ جب آپ انہیں تازہ کرنا چاہیں تو آپ کہتے ہیں "update memory bank" | ‏PersiAlgo کا سب سے قریبی رشتہ دار: سادہ فائلیں جنہیں آپ پڑھ سکتے ہیں۔ فرق یہ ہے: یہ بغیر کہے کام کے ساتھ ساتھ اپنی نوٹ بک تازہ کرتا ہے، ڈائری خود لکھتا ہے، اور بتاتا ہے کہ کب نئے سرے سے شروع کریں |
| **نوٹس جو اسسٹنٹ خود رکھتا ہے** | ‏Claude Code کی آٹو میموری | اسسٹنٹ خود طے کرتا ہے کہ کیا محفوظ کرنا ہے، آپ کے پروجیکٹ سے باہر ایک چھپے ہوئے فولڈر میں | کوئی دیکھ بھال نہیں، لیکن نظر سے اوجھل۔ ‏PersiAlgo کی نوٹ بک پروجیکٹ میں ہوتی ہے، جہاں آپ اسے دیکھ سکتے ہیں، بدل سکتے ہیں اور ساتھ لے جا سکتے ہیں |
| **میموری ڈیٹا بیس** | ‏claude-mem پلگ اِن۔ ایپس بنانے والے ڈویلپرز کے لیے: Mem0، Zep، Letta | جو ہوتا ہے اسے ڈیٹا بیس میں محفوظ کرتا ہے اور بعد میں متعلقہ حصے واپس لاتا ہے | طاقتور اور خودکار، لیکن آپ اسے یونہی کھول کر کوئی لائن درست نہیں کر سکتے، اور کچھ کو پس منظر میں چلنے والا اضافی سافٹ ویئر چاہیے۔ ‏PersiAlgo صرف سادہ ٹیکسٹ فائلیں ہیں، اور کچھ نہیں |

</details>

جو چیز PersiAlgo کو منفرد بناتی ہے وہ یہ امتزاج ہے: ایک نوٹ بک جسے آپ پڑھ سکیں، جو آپ کے لیے تازہ رکھی جائے، صرف متعلقہ چیز لوڈ کرے، بتائے کہ کب نئے سرے سے شروع کریں، اور آپ کی منظوری سے بہتر ہوتی جائے۔

**کیا میں اسے دوسروں کے ساتھ استعمال کر سکتا ہوں؟** اصولوں کی فائلیں اور Claude کی اپنی میموری: ہاں، PersiAlgo انہی کے ساتھ چلنے کے لیے بنا ہے۔ یہ Claude سے کہتا ہے کہ پروجیکٹ کے نوٹس `persi` میں اور آپ کے بارے میں حقائق Claude کی اپنی میموری میں رکھے، اس لیے کچھ بھی دو بار محفوظ نہیں ہوتا۔ کوئی دوسرا میموری پلگ اِن بھی ممکن ہے، لیکن پھر ہر گفتگو کے شروع میں دو نظام نوٹس لوڈ کرتے ہیں، یعنی Claude کے لیے زیادہ پڑھنا اور شاید ایک ہی نوٹ دو جگہ۔ ایک وقت میں ایک آزمائیں۔ <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>کیا یہ محفوظ ہے؟ اس کی قیمت کیا ہے؟
- 🔒 **آپ کی نوٹ بک آپ کے کمپیوٹر پر رہتی ہے۔** یہ آپ کے پروجیکٹ فولڈر میں سادہ ٹیکسٹ فائلیں ہیں۔ انہیں کھولیں، پڑھیں، بدلیں۔
- 📵 **یہ کبھی بھی خود سے کچھ کہیں نہیں بھیجتا۔** آپ کے کمپیوٹر سے باہر صرف وہی بہتری کا خیال جا سکتا ہے جسے شیئر کرنا آپ خود چنیں۔ آپ پہلے بالکل وہی متن دیکھتے ہیں، اور آپ کی ہاں کے بغیر کچھ نہیں جاتا۔
- 🆓 **یہ مفت اور اوپن سورس ہے** (AGPL لائسنس)۔ آپ کو Claude Code چاہیے، جو Claude کے بامعاوضہ پلانز (Pro اور اوپر) کے ساتھ آتا ہے۔ مفت پلان میں یہ شامل نہیں۔
- 🪶 **یہ ہلکا ہے۔** ہر گفتگو کے شروع میں Claude نوٹ بک کے زیادہ سے زیادہ 10,000 حروف پڑھتا ہے، تقریباً تین صفحے۔ ڈائری لکھنے پر کچھ خرچ نہیں ہوتا، کیونکہ PersiAlgo اسے Claude سے کہے بغیر لکھتا ہے۔
- ↩️ **اسے ہٹانا آسان ہے۔** `persi` فولڈر حذف کریں اور پروجیکٹ پہلے جیسا ہو جاتا ہے۔

<p align="left"><a href="#readme-top">↑ اوپر واپس جائیں</a></p>

---

## <a name="try-it-in-5-minutes"></a>5 منٹ میں آزمائیں

### <a name="what-you-need"></a>آپ کو کیا چاہیے
- ‏Mac یا Windows کے لیے **Claude ڈیسک ٹاپ ایپ** ([ڈاؤن لوڈ](https://claude.com/download))، سائن اِن کے ساتھ۔
- ایک **بامعاوضہ Claude پلان** (Pro یا اس سے اوپر)۔ ‏Claude Code مفت پلان کا حصہ نہیں۔
- اس ایپ کا **Code** ٹیب۔ یہی Claude Code ہے: ‏Claude کا وہ حصہ جو آپ کے کمپیوٹر کے کسی فولڈر کی فائلوں کے ساتھ کام کرتا ہے۔

> [!NOTE]
> **صرف Claude Code میں۔** یہ ایک Claude Code پلگ اِن ہے، اس لیے یہ Claude ڈیسک ٹاپ ایپ کے Code ٹیب میں اور ٹرمینل والے Claude Code میں چلتا ہے۔ یہ ایپ کے Chat میں یا claude.ai پر نہیں چلتا، کیونکہ وہاں Claude Code پلگ اِنز نہیں چلتے۔

### <a name="1-install-it-once"></a>1. اسے انسٹال کریں (ایک بار)
1. ‏Code ٹیب میں، میسج باکس کے ساتھ والے **+** پر کلک کریں، پھر **Plugins** پر۔
2. ‏**Add marketplace** منتخب کریں اور `kuialek/persialgo` ٹائپ کریں۔ (marketplace پلگ اِنز کی ایک فہرست ہے؛ اس میں PersiAlgo ہے۔)
3. ‏**persialgo** پلگ اِن انسٹال کریں۔

> [!IMPORTANT]
> **اسے اپنے لیے انسٹال کریں۔** سیدھا **Install** دبائیں، یا اس کے مینو سے **Install for me** منتخب کریں، تاکہ PersiAlgo آپ کے تمام پروجیکٹس میں موجود ہو۔ باقی دو انتخاب، **Install for project (shared)** اور **Install for project (personal)**، اسے صرف ایک فولڈر میں رکھتے ہیں، اور آن کرنے والی پٹی کہیں اور کبھی نظر نہیں آتی۔

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

دوسرا پلگ اِن، **appbuildalgo**، ابھی چھوڑ سکتے ہیں ([یہ کیا ہے](#add-on-appbuildalgo))۔

<details><summary>ٹرمینل میں Claude Code استعمال کرتے ہیں؟</summary>


<div dir="ltr">

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```

</div>

</details>

### <a name="2-make-a-practice-project"></a>2. ایک مشق کا پروجیکٹ بنائیں
پروجیکٹ بس ایک فولڈر ہے۔ ایک خالی فولڈر بنائیں، مثلاً اپنے Documents میں `trip-planner`۔ پھر Code ٹیب میں نیا سیشن شروع کریں: انوائرنمنٹ سلیکٹر کے ساتھ والے پروجیکٹ فولڈر کنٹرول پر کلک کریں اور اپنا فولڈر منتخب کریں۔ (ایپ میں وہیں منتخب کریں۔ ٹرمینل میں فولڈر کا پاتھ ٹائپ کرنے سے وہ نہیں کھلتا۔) خود `trip-planner` منتخب کریں، Documents نہیں: [یہ کیوں اہم ہے](#open-the-projects-own-folder)۔

### <a name="3-turn-persialgo-on"></a>3. PersiAlgo آن کریں
میسج باکس کے اوپر ایک پٹی پر لکھا ہوتا ہے **PersiAlgo isn't on in this project**۔ ‏**Turn on** دبائیں۔

> [!TIP]
> **اگر کچھ نہ ہو:** `/persialgo:init` ٹائپ کریں اور Enter دبائیں۔ (یہ ورژن 0.2.0 میں ہوتا تھا اور 0.2.1 میں ٹھیک کر دیا گیا ہے۔)

‏Claude پوچھتا ہے کہ آپ کو **Lite** ایڈیشن چاہیے یا **Obsidian**۔ ‏Lite کہیں ([فرق کیا ہے؟](#lite-or-obsidian))۔ پھر وہ زیادہ سے زیادہ تین مختصر سوال پوچھتا ہے: پروجیکٹ کیا ہے، آپ ابھی کیا کر رہے ہیں، اور کوئی ایسی چیز جو اسے کبھی نہیں کرنی چاہیے۔ ہر ایک کے لیے ایک جملہ کافی ہے۔

### <a name="4-watch-it-remember"></a>4. اسے یاد رکھتے دیکھیں
1. ‏Claude کو کچھ بتائیں، مثلاً: *"میں مئی میں لزبن میں چار دن کا منصوبہ بنا رہا ہوں۔ بجٹ €800۔ مجھے عجائب گھر پسند نہیں۔"* اس پر تھوڑی دیر بات کریں۔
2. ‏`/clear` ٹائپ کریں اور Enter دبائیں۔ اس سے نئی گفتگو شروع ہوتی ہے: پرانی گفتگو Claude کی نظر سے ہٹ جاتی ہے۔
3. پوچھیں: *"ہم کہاں تھے؟"*

‏Claude نوٹ بک سے جواب دیتا ہے: لزبن، مئی، €800، کوئی عجائب گھر نہیں۔ یہی PersiAlgo کا کام ہے۔ 🎉

### <a name="what-youll-see"></a>آپ کو کیا نظر آئے گا

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| کہاں | کیا لکھا ہوتا ہے | اس کا مطلب |
|---|---|---|
| میسج باکس کے اوپر | ‏**PersiAlgo isn't on in this project** دو بٹنوں کے ساتھ، **Turn on** اور **Not in this project** | ‏PersiAlgo انسٹال ہے لیکن اس فولڈر میں ابھی آن نہیں |
| میسج باکس کے اوپر، آپ کے پہلے پیغام سے پہلے | ‏**PersiAlgo · 2 recent conversations here. Load at start:**، ساتھ میں **Standard**، **All recent** اور **None** | اس پروجیکٹ میں آپ کی دوسری گفتگوئیں بھی ہیں۔ ‏Standard ان کی ایک مختصر فہرست لوڈ کرتا ہے (اور `/clear` کے بعد، جو گفتگو آپ نے صاف کی اس کا آخری حصہ)؛ All recent ان کے تازہ ترین تبادلے لوڈ کرتا ہے؛ None کچھ لوڈ نہیں کرتا۔ نظرانداز کریں تو Standard لاگو ہوتا ہے |
| میسج باکس کے نیچے | **PersiAlgo on · 3 since reset · 18% full** | یہ آن ہے۔ پہلا نمبر گنتا ہے کہ آخری بار نئے سرے سے شروع کرنے کے بعد آپ کے کتنے تبادلے ہوئے؛ دوسرا بتاتا ہے کہ یہ گفتگو کتنی بھر چکی ہے |
| جواب کے آخر میں | **↻ Good reset point: type /clear.** | نئی گفتگو شروع کرنے کا اچھا وقت |
| جواب کے آخر میں | **PersiAlgo proposal: … Approve?** | ‏Claude کے پاس خود PersiAlgo کو بہتر بنانے کا ایک خیال ہے۔ ہاں یا نہیں کہیں |
| آپ کے پروجیکٹ فولڈر میں | ایک نیا **persi** فولڈر | نوٹ بک ([اس میں کیا ہے](#whats-in-the-persi-folder)) |

<p align="left"><a href="#readme-top">↑ اوپر واپس جائیں</a></p>

---

## <a name="everyday-use"></a>روزمرہ استعمال

### <a name="the-rhythm"></a>روانی
1. ‏Code ٹیب میں **اپنے پروجیکٹ کا فولڈر کھولیں** اور معمول کے مطابق بات کریں۔
2. **جب Claude کہے ↻ Good reset point تو `/clear` ٹائپ کریں۔** ‏Claude یہ تب کہتا ہے جب کوئی کام مکمل ہو، جب آپ موضوع بدلیں، یا جب گفتگو لمبی ہو جائے (PersiAlgo اسے 12 تبادلوں کے بعد، یا گفتگو آدھی بھرنے پر یاد دلاتا ہے)۔ کوئی اہم چیز نہیں کھوتی۔
3. **کسی بھی وقت واپس آئیں،** کل یا اگلے مہینے، اور پوچھیں *"ہم کہاں تھے؟"*

ہر پروجیکٹ کے لیے ایک فولڈر رکھیں۔ ہر ایک کو اپنی نوٹ بک ملتی ہے۔

### <a name="open-the-projects-own-folder"></a>پروجیکٹ کا اپنا فولڈر کھولیں
‏PersiAlgo اسی فولڈر میں کام کرتا ہے جس کے ساتھ آپ کا سیشن کھولا گیا تھا، اور نوٹ بک (`persi`) سیدھی اسی کے اندر رکھتا ہے۔ اس لیے ہمیشہ پروجیکٹ کا اپنا فولڈر کھولیں، مثلاً `~/Documents/trip-planner`:


<div dir="ltr">

```
~/Documents/              ✗ اوپر والا فولڈر نہیں
└── trip-planner/         ✓ یہ والا کھولیں
    ├── persi/            ← نوٹ بک یہاں رہتی ہے
    └── photos/           ✗ اندر والا فولڈر بھی نہیں
```

</div>


- **اوپر والا فولڈر نہیں** (`~/Documents`)۔ ‏PersiAlgo ‏Documents کی ہر چیز کے لیے ایک ہی نوٹ بک رکھے گا، آپ کے پروجیکٹس کو ملا دے گا، اور `trip-planner` کے اندر والی نوٹ بک نہیں دیکھے گا۔
- **اندر والا فولڈر بھی نہیں** (`~/Documents/trip-planner/photos`)۔ یہ `photos` میں نوٹ بک ڈھونڈتا ہے، نہیں پاتا، اور وہیں آن ہونے کی پیشکش کرتا ہے، جس سے دوسری نوٹ بک شروع ہو جائے گی۔ اگر کسی ایسے فولڈر میں جہاں آپ جانتے ہیں کہ یہ آن ہے آپ کو **PersiAlgo isn't on in this project** نظر آئے، تو شاید آپ نے غلط فولڈر کھولا ہے۔

ایک پروجیکٹ میں آپ ایک ساتھ کئی گفتگوئیں کھلی رکھ سکتے ہیں۔ ہر ایک اپنی ڈائری اور گنتی رکھتی ہے، اور نوٹ بک سب کی مشترک ہوتی ہے: وہ باری باری `state.md` بدلتی ہیں، اور جب کوئی دوسری گفتگو اسے بدلتی ہے تو Claude کو بتایا جاتا ہے۔

### <a name="commands"></a>کمانڈز
انہیں یاد کرنے کی ضرورت نہیں۔ ‏`/clear` اور `/persialgo:scout` کے علاوہ، آپ سادہ الفاظ میں بھی کہہ سکتے ہیں، جیسے *"یہاں PersiAlgo آن کرو"* یا *"یہ خیال PersiAlgo پروجیکٹ کو بھیج دو"*۔

| یہ ٹائپ کریں | یہ کیا کرتا ہے | کب استعمال کریں | کون شروع کر سکتا ہے |
|---|---|---|---|
| ‏**Turn on** بٹن، یا `/persialgo:init` | اس فولڈر میں `persi` نوٹ بک بناتا ہے اور اسے بھرنے کے لیے چند سوال پوچھتا ہے | ہر پروجیکٹ میں ایک بار | آپ، یا آپ کے کہنے پر Claude |
| ‏**Not in this project** بٹن | اس فولڈر میں آن کرنے والی پٹی ہمیشہ کے لیے چھپا دیتا ہے | ان فولڈرز کے لیے جنہیں نوٹ بک نہیں چاہیے۔ آپ بعد میں بھی وہاں `/persialgo:init` ٹائپ کر سکتے ہیں | آپ |
| `/clear` | نئی گفتگو شروع کرتا ہے۔ نوٹ بک باقی رہتی ہے | جب Claude کہے ↻ Good reset point، یا جب آپ کسی نئی چیز پر جائیں | **صرف آپ** |
| `/persialgo:improve` | جو غلط ہوا اسے PersiAlgo بہتر بنانے کی تجاویز میں بدلتا ہے، یا آپ کی منظور کردہ تجویز پر عمل کرتا ہے | کسی **PersiAlgo proposal** کو ہاں کہنے کے بعد، یا کبھی کبھار یہ دیکھنے کے لیے کہ کیا غلط ہوا | آپ، یا آپ کی ہاں کے بعد Claude |
| `/persialgo:share` | رازداری کی جانچ اور آپ کی ہاں کے بعد، بہتری کا ایک خیال GitHub پر PersiAlgo پروجیکٹ کو بھیجتا ہے ([تفصیل](#2-share-ideas-back)) | جب آپ چاہیں کہ سب کا PersiAlgo بھی بہتر ہو | آپ، یا آپ کی ہاں کے بعد Claude |
| `/persialgo:scout` | ویب پر AI ٹولز میں نئی چیزیں ڈھونڈتا ہے اور بات کرتا ہے کہ PersiAlgo انہیں کیسے استعمال کر سکتا ہے۔ یہ صرف تجویز دیتا ہے؛ کبھی کچھ نہیں بدلتا | کبھی کبھار، مثلاً مہینے میں ایک بار | **صرف آپ**: اسے خود ٹائپ کریں |
| `/appbuildalgo:build` *کیا بنانا ہے* | راستے میں جانچ کے ساتھ، ایک فیچر قدم بہ قدم بناتا ہے ([ایڈ آن](#add-on-appbuildalgo)) | بڑے تعمیری کام، اگر آپ نے ایڈ آن انسٹال کیا ہو | آپ، یا آپ کے کہنے پر Claude |

### <a name="whats-in-the-persi-folder"></a>‏persi فولڈر میں کیا ہے
| فائل | یہ کیا ہے | کیا آپ اسے بدل سکتے ہیں؟ |
|---|---|---|
| `state.md` | ایک صفحہ: پروجیکٹ کیا ہے، ابھی کیا ہو رہا ہے، آگے کیا ہے، کھلے سوال، کن چیزوں سے بچنا ہے۔ کام آگے بڑھنے کے ساتھ Claude اسے تازہ کرتا ہے | ہاں۔ اگر کچھ غلط ہے تو درست کریں، یا Claude کو بتائیں |
| `CONTEXT-MAP.md` | ‏Claude کے لیے راہنما نشانات: "جب ہم X کی بات کریں تو Y دیکھو"۔ ‏Claude کوئی فائل صرف تب کھولتا ہے جب اس کا نشان مل جائے، اس لیے ہر بار سب کچھ نہیں پڑھتا | ہاں۔ یا کہیں *"ایک نشان جوڑو: جب ہم بجٹ کی بات کریں تو budget.md دیکھو"* |
| `decisions.md` | فیصلوں اور ان کی وجوہات کی ڈائری۔ اس میں صرف اضافہ کیا جاتا ہے | چاہیں تو اضافہ کریں؛ پرانی لائنیں دوبارہ نہ لکھیں |
| `friction-log.md` | وہ چیزیں جو غلط ہوئیں، جیسے Claude کا غلط سمجھنا یا کام دوبارہ کرنا۔ ‏PersiAlgo اس سے سیکھتا ہے | چاہیں تو اضافہ کریں |
| `thread.md` | یہاں کی آپ کی تمام گفتگوؤں میں سے تازہ ترین تین تبادلے، خودکار طور پر لکھے جاتے ہیں | اسے رہنے دیں: اسے PersiAlgo لکھتا ہے |
| `log/` | ہر تبادلے کی لفظ بہ لفظ ڈائری، ہر گفتگو اور ہر دن کے لیے ایک فائل | اسے رہنے دیں: اسے PersiAlgo لکھتا ہے |
| `settings.json` | ہر گفتگو کے شروع میں PersiAlgo کتنا لوڈ کرتا ہے (`limits`، حروف میں، 500 سے 30,000)، اور آپ کی دوسری گفتگوؤں میں سے کیا لوڈ کرتا ہے (`recentAtStart`: ‏`auto`، `all` یا `none`)۔ زیادہ حدیں ہر گفتگو میں زیادہ ٹوکن خرچ کرتی ہیں | ہاں۔ 0.2.2 سے پہلے شروع ہونے والے پروجیکٹس میں یہ نہیں: اسے ٹیمپلیٹ سے کاپی کریں، یا Claude سے کہیں |
| `PRIVATE.md` | اختیاری۔ اگر یہ موجود ہو تو PersiAlgo اس پروجیکٹ سے کچھ بھی شیئر کرنے کی کبھی پیشکش نہیں کرتا | اسے بنائیں یا حذف کریں |
| `OBSIDIAN.md` | اختیاری۔ ‏Obsidian ایڈیشن آن کرتا ہے | اسے بنائیں یا حذف کریں |

### <a name="lite-or-obsidian"></a>‏Lite یا Obsidian؟
- ‏**Lite** (ڈیفالٹ): سادہ ٹیکسٹ فائلیں۔ یہ کسی بھی ایپ میں کھلتی ہیں، اور GitHub انہیں خوبصورتی سے دکھاتا ہے۔
- ‏**Obsidian**: وہی فائلیں، ساتھ میں [Obsidian](https://obsidian.md) نوٹس ایپ کے لیے آپ کے راہنما نشانات کا ایک مائنڈ میپ (`persi/map.canvas`)۔ ‏PersiAlgo ہر جواب کے بعد اسے دوبارہ بناتا ہے۔ بدلنے کے لیے `persi/OBSIDIAN.md` جوڑیں یا حذف کریں۔

دونوں ایڈیشن ایک ہی نوٹ بک استعمال کرتے ہیں، اس لیے ہر بہتری دونوں کے کام آتی ہے۔

### <a name="private-projects"></a>نجی پروجیکٹس
- خود PersiAlgo آپ کی نوٹ بک کبھی کہیں نہیں بھیجتا۔
- اگر آپ کا پروجیکٹ git میں ہے اور آپ اسے کہیں push کرتے ہیں، تو `state.md`، `decisions.md` اور نوٹ بک کے باقی صفحات ساتھ جاتے ہیں، کیونکہ وہ پروجیکٹ کا حصہ ہیں۔ لفظ بہ لفظ ڈائری (`log/`، `thread.md`) بطور ڈیفالٹ آپ کے کمپیوٹر پر رہتی ہے۔
- کبھی نہیں چاہتے کہ کسی پروجیکٹ سے شیئر کرنے کے بارے میں پوچھا جائے؟ پوچھے جانے پر **Never from this project** جواب دیں، یا `persi/PRIVATE.md` بنائیں۔

### <a name="add-on-appbuildalgo"></a>ایڈ آن: appBuildAlgo
ایپس یا کوڈ بنانے کے لیے۔ آپ بتاتے ہیں کہ آپ کو کیا چاہیے، اور چار مددگار باری باری کام کرتے ہیں:


<div dir="ltr">

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 نقاد<br/>منصوبہ جانچتا ہے،<br/>جو واضح نہ ہو وہ آپ سے پوچھتا ہے"] --> B["🔨 معمار<br/>اسے بناتا ہے"]
    B --> V["🧪 جانچنے والا<br/>اسے آزماتا ہے"]
    V -- "ناکام (3 دور تک)" --> B
    V -- "کامیاب" --> D["📝 دستاویز نگار<br/>لکھتا ہے کہ کیا کیا گیا"]
```

</div>


خطرناک قدموں سے پہلے یہ آپ سے پوچھتا ہے، ایک فہرست کی بنیاد پر جو آپ `persi/APPROVALS.md` میں کنٹرول کرتے ہیں۔ اس کے لیے پروجیکٹ میں PersiAlgo آن ہونا ضروری ہے۔ اسی marketplace سے **appbuildalgo** انسٹال کریں، پھر `/appbuildalgo:build` ٹائپ کریں اور بتائیں کہ آپ کیا بنوانا چاہتے ہیں۔

### <a name="turning-it-off"></a>اسے بند کرنا
- **ایک پروجیکٹ میں:** `persi` فولڈر حذف کریں یا اس کا نام بدلیں۔ ‏PersiAlgo نے `CLAUDE.md` میں نوٹ بک کی طرف اشارہ کرنے والی ایک لائن بھی جوڑی تھی؛ آپ وہ لائن بھی حذف کر سکتے ہیں۔
- **ہر جگہ:** **+** ← **Plugins** ← **Manage plugins** پر کلک کریں، persialgo ڈھونڈیں اور ہٹا دیں۔ کچھ بھی اَن انسٹال کرنے سے پہلے ایپ پوچھتی ہے **Remove plugin?**۔ ‏**persialgo** marketplace ہٹانے سے ایک ہی قدم میں یہی ہوتا ہے، کیونکہ marketplace ہٹانے سے اس کے پلگ اِنز بھی اَن انسٹال ہو جاتے ہیں۔ ٹرمینل میں: `claude plugin uninstall persialgo@persialgo`۔ <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>اگر کچھ ٹھیک نہ لگے
- **‏Turn on نے کچھ نہیں کیا:** `/persialgo:init` ٹائپ کریں اور Enter دبائیں۔ ‏PersiAlgo کو 0.2.1 یا بعد کے ورژن پر اپ ڈیٹ کرنے سے بٹن ٹھیک ہو جاتا ہے۔
- **میسج باکس کے نیچے "PersiAlgo on" والی لائن نہیں:** یہ صرف ان فولڈرز میں نظر آتی ہے جہاں PersiAlgo آن ہے۔ ‏`/clear` ٹائپ کریں اور Claude کے اگلے جواب کے بعد پھر دیکھیں۔
- **میرے دوسرے پروجیکٹس میں PersiAlgo نظر نہیں آتا:** شاید یہ صرف ایک پروجیکٹ کے لیے انسٹال ہوا تھا۔ اسے ہٹائیں، پھر **Install** یا **Install for me** سے دوبارہ انسٹال کریں۔
- **لگتا ہے Claude کچھ بھول گیا:** پوچھیں *"persi/state.md میں کیا لکھا ہے؟"* اگر Claude فائل کھولے بغیر جواب دے، تو PersiAlgo کام کر رہا ہے اور صفحہ بس پرانا ہے۔ کہیں *"state.md کو اپ ڈیٹ کرو کہ ہم کہاں ہیں"*۔
- **اب بھی پھنسے ہیں؟** ‏Claude سے پوچھیں *"کیا اس گفتگو میں PersiAlgo لوڈ ہے؟"* وہ دیکھ سکتا ہے کہ PersiAlgo کی نوٹ بک پہنچی یا نہیں۔

<p align="left"><a href="#readme-top">↑ اوپر واپس جائیں</a></p>

---

## <a name="make-it-yours"></a>اسے اپنا بنائیں

تین قدم ہیں، اور آپ کسی پر بھی رک سکتے ہیں۔

### <a name="1-shape-it-as-you-go-no-setup"></a>1. چلتے چلتے اسے ڈھالیں (کوئی سیٹ اپ نہیں)
- **تجاویز کا جواب دیں۔** ہر **PersiAlgo proposal: … Approve?** کسی ایسی چیز سے آتی ہے جو آپ کے لیے غلط ہوئی۔ اگر آپ ہاں کہیں تو Claude ‏`/persialgo:improve` چلاتا ہے۔ انسٹال شدہ PersiAlgo ہر اپ ڈیٹ پر بدل دیا جاتا ہے، اس لیے وہ خود کو نہیں بدل سکتا۔ اس کے بجائے Claude خیال کو پروجیکٹ کو بھیجنے کی پیشکش کرتا ہے (قدم 2)۔ جب آپ کے پاس اپنی کاپی ہو (قدم 3)، تو ایک ہاں سیدھی آپ کی کاپی بدل دیتی ہے۔
- جن فائلوں پر آپ بار بار لوٹتے ہیں ان کے لیے `CONTEXT-MAP.md` میں **راہنما نشانات جوڑیں**۔
- کبھی کبھار **`/persialgo:scout` چلائیں** تاکہ سن سکیں کہ AI ٹولز میں ایسا نیا کیا ہے جو مدد کر سکے۔

### <a name="2-share-ideas-back"></a>2. خیالات واپس شیئر کریں
جب آپ کوئی تجویز منظور کرتے ہیں، PersiAlgo اسے ایک عوامی خیال (GitHub کا "issue") کے طور پر پروجیکٹ کو بھیج سکتا ہے جسے کوئی بھی پڑھ سکتا ہے۔ یوں ہر کاپی PersiAlgo کو بہتر بنانے میں مدد کرتی ہے۔
- ‏Claude پہلے پوچھتا ہے، اور کچھ بھی جانے سے پہلے بالکل وہی متن دکھاتا ہے۔ ہر ہاں ایک خیال کے لیے ہوتی ہے۔
- متن مسئلے کو صرف عمومی الفاظ میں بیان کرتا ہے۔ ایک اندرونی جانچ فائل پاتھ، پروجیکٹس اور لوگوں کے نام، ای میل پتے، لنکس اور کیز پکڑتی ہے، اور آپ سے پوچھنے سے پہلے انہیں نکال دیا جاتا ہے۔
- بھیجتے آپ خود ہیں: Claude آپ کو پہلے سے بھرے ہوئے GitHub صفحے کا لنک دیتا ہے، اور جب تک آپ **Submit** نہ دبائیں کچھ نہیں بھیجا جاتا۔ آپ کو مفت GitHub اکاؤنٹ چاہیے۔ (اگر آپ GitHub کا کمانڈ لائن ٹول استعمال کرتے ہیں تو آپ کی ہاں کے بعد Claude آپ کی طرف سے بھیج سکتا ہے۔)

### <a name="3-get-your-own-copy"></a>3. اپنی کاپی حاصل کریں
اپنی کاپی کا مطلب ہے کہ کسی تجویز پر ہاں کہتے ہی آپ کا PersiAlgo فوراً بدل جاتا ہے، آپ طے کرتے ہیں کہ اس میں کیا شامل ہو، اور آپ اپنا ورژن دوسروں کے ساتھ شیئر کر سکتے ہیں۔

**کاپی آپ کے کمپیوٹر پر کیوں، صرف GitHub پر کیوں نہیں:** جب آپ کوئی پلگ اِن انسٹال کرتے ہیں تو ایپ اپنی کاپی رکھتی ہے اور ہر اپ ڈیٹ پر اسے بدل دیتی ہے، اس لیے PersiAlgo اس کاپی کو نہیں بدل سکتا۔ خود کو بہتر بنانے کے لیے اسے ایسی کاپی چاہیے جسے ایپ سیدھا آپ کے کسی فولڈر سے لوڈ کرے۔ ‏GitHub پر آپ کا fork وہ جگہ ہے جہاں اس کاپی کا بیک اپ ہوتا ہے اور وہ شیئر ہوتی ہے۔

> [!NOTE]
> **لائسنس سادہ الفاظ میں:** آپ PersiAlgo استعمال کر سکتے ہیں، بدل سکتے ہیں اور شیئر کر سکتے ہیں۔ اگر آپ بدلا ہوا ورژن شیئر کریں تو اسی لائسنس (AGPL-3.0-or-later) کے تحت، اس کے سورس کے ساتھ شیئر کریں۔ اگر آپ بدلا ہوا ورژن دوسروں کے لیے کسی نیٹ ورک پر چلائیں، مثلاً کسی آن لائن سروس کے اندر، تو انہیں بھی اس کا سورس پیش کریں۔

**آپ کو چاہیے** ایک مفت GitHub اکاؤنٹ۔

1. **‏GitHub پر اپنی کاپی بنائیں۔** [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) کھولیں اور **Fork** دبائیں۔ اب آپ کے پاس `github.com/YOUR-NAME/persialgo` ہے۔
2. **‏Claude کو سیٹ اپ کرنے دیں۔** کسی بھی فولڈر میں Code ٹیب کھولیں اور کہیں:
   > *میں نے PersiAlgo کو github.com/YOUR-NAME/persialgo پر fork کیا ہے۔ اسے میرے ہوم فولڈر میں persialgo نام کے فولڈر میں ڈاؤن لوڈ کرو، اور ایسا سیٹ کرو کہ Claude ایپ انسٹال شدہ کے بجائے میری کاپی لوڈ کرے۔ ہر قدم اٹھانے سے پہلے اسے سمجھاؤ۔*

   ‏Claude آپ کی کاپی ڈاؤن لوڈ کرے گا اور اس کے پلگ اِن فولڈر کو `~/.claude/skills/` میں لنک کرے گا، جہاں سے ایپ ہر نئے سیشن میں ذاتی پلگ اِنز اٹھاتی ہے۔ وہ انسٹال شدہ PersiAlgo بھی اَن انسٹال کرے گا: جب تک وہ انسٹال ہے، اسے ترجیح ملتی ہے اور آپ کی کاپی نظرانداز ہوتی ہے۔ <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **جانچیں کہ یہ کام کر گیا۔** نئی گفتگو شروع کریں اور پوچھیں *"PersiAlgo کی کون سی کاپی لوڈ ہے؟"* ‏Claude دیکھ سکتا ہے کہ یہ کس فولڈر سے لوڈ ہوا۔ آپ کی کاپی میں تبدیلیاں آپ کی اگلی نئی گفتگو سے لاگو ہوتی ہیں۔

**اس کے بعد سے:**
- جب آپ کسی تجویز کو ہاں کہتے ہیں، Claude آپ کی کاپی بدلتا ہے اور اسے ایک ایسے قدم کے طور پر محفوظ کرتا ہے جسے آپ واپس لے سکیں۔ آپ کی اگلی گفتگو نیا ورژن استعمال کرتی ہے۔
- اپنی تبدیلیاں GitHub پر رکھنے کے لیے کہیں *"میری PersiAlgo تبدیلیاں میرے fork پر push کرو"*۔
- اصل پروجیکٹ کو کوئی تبدیلی پیش کرنے کے لیے کہیں *"اس تبدیلی کے لیے ایک pull request کھولو"*۔ شیئر کرنے والے ہی رازداری کے اصول لاگو ہوتے ہیں۔
- اصل پروجیکٹ سے تازہ ترین لانے کے لیے کہیں *"kuialek/persialgo سے تازہ ترین تبدیلیاں لاؤ اور بتاؤ کیا بدلا"*۔

<details>
<summary><b>اپنا ورژن دوسروں کے ساتھ شیئر کرنا</b></summary>

وہ `YOUR-NAME/persialgo` کو marketplace کے طور پر جوڑتے ہیں اور اس سے **persialgo** انسٹال کرتے ہیں، بالکل [اسے انسٹال کریں](#1-install-it-once) کی طرح۔ ٹرمینل میں یہ ایک لائن ہے: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`۔

اگر ان کے پاس پہلے سے PersiAlgo ہے تو وہ پہلے **persialgo** marketplace ہٹاتے ہیں، جیسے [اسے بند کرنا](#turning-it-off) میں (یا ٹرمینل میں `/plugin marketplace remove persialgo`)۔ آپ کے marketplace کا نام اصل جیسا ہی ہے، اور Claude Code پہلے سے لیے گئے نام سے دوسرا marketplace نہیں جوڑتا۔ اسے ہٹانے سے PersiAlgo اَن انسٹال ہو جاتا ہے، لیکن ان کے پروجیکٹس اپنے `persi` فولڈر رکھتے ہیں، اس لیے ان کے نوٹس باقی رہتے ہیں۔ بعد میں اصل پر واپس جانے کے لیے وہ `kuialek/persialgo` کے ساتھ یہی کرتے ہیں۔

ہر تبدیلی کے لیے نیا ورژن نمبر چاہیے، ورنہ جنہوں نے آپ کا ورژن انسٹال کیا ہے انہیں وہ نہیں ملے گی۔ <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="left"><a href="#readme-top">↑ اوپر واپس جائیں</a></p>

---

## <a name="for-developers"></a>ڈویلپرز کے لیے

### <a name="layout"></a>ڈھانچہ

<div dir="ltr">

```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```

</div>

یہ کیسے کام کرتا ہے، اور وہ قطبی ستارہ جس سے ہر تبدیلی پرکھی جاتی ہے: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md)۔ ہر باری میں Claude کو کیا بتایا جاتا ہے: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md)۔ وہ اصول جنہیں خود بہتری کبھی نہیں چھو سکتی: [SAFETY.md](../plugins/persialgo/SAFETY.md)۔

### <a name="run-from-a-clone"></a>کلون سے چلائیں

<div dir="ltr">

```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```

</div>

‏`--plugin-dir` صرف ایک سیشن کے لیے ٹرمینل فلیگ ہے۔ ڈیسک ٹاپ ایپ میں، اس کے بجائے پلگ اِن فولڈر کو `~/.claude/skills/` میں لنک کریں: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`۔ یہ ہر نئے سیشن میں `persialgo@skills-dir` کے طور پر لوڈ ہوتا ہے، ایپ اور ٹرمینل دونوں میں۔ دونوں صورتوں میں پہلے marketplace والی کاپی اَن انسٹال کریں: اسی نام کا انسٹال شدہ پلگ اِن ترجیح لیتا ہے، اور دوسری کاپی چھوڑ دی جاتی ہے۔ کلون میں، `/persialgo:improve` منظور شدہ تجاویز کو CHANGELOG اندراج اور پیچ ورژن میں اضافے کے ساتھ commits میں بدلتا ہے۔

### <a name="tests"></a>ٹیسٹ

<div dir="ltr">

```bash
claude plugin test plugins/persialgo
```

</div>


### <a name="releasing"></a>ریلیز کرنا
‏`plugin.json` ایک ورژن طے کرتی ہے، جو انسٹال شدہ کاپیوں کو اس سے باندھ دیتا ہے: کوئی تبدیلی صارفین تک تبھی پہنچتی ہے جب ورژن بڑھے۔ تھرڈ پارٹی marketplaces بطور ڈیفالٹ خود اپ ڈیٹ نہیں ہوتے، اس لیے صارفین اسے خود اپ ڈیٹ کرتے ہیں (ایپ کی Plugins اسکرین میں، یا `claude plugin update persialgo@persialgo`)، پھر `/reload-plugins` چلاتے ہیں یا ری اسٹارٹ کرتے ہیں۔

### <a name="project-memory-layout"></a>پروجیکٹ میموری کا ڈھانچہ
<details>
<summary>‏<code>persi/</code> کی ہر فائل کیا کرتی ہے، اور git کن کو نظرانداز کرتا ہے</summary>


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

### <a name="troubleshooting-technical"></a>مسائل کا حل (تکنیکی)
- ‏v0.2 سے PersiAlgo، Claude Code کے اندر mod کے طور پر چلتا ہے اور اسے Node.js کی ضرورت نہیں، اس لیے "node not found" کی خرابی اس سے نہیں آ سکتی۔
- ٹرمینل سیشن میں، `/clear` کے بعد `/context` دکھاتا ہے کہ دوبارہ لوڈ شدہ میموری کتنی چھوٹی ہے، اور `claude --debug` کسی بھی ناکام PersiAlgo hook کا اندراج کرتا ہے۔

### <a name="translations"></a>تراجم
انگریزی README ہی معیار ہے۔ [`i18n/`](./) کے تراجم اس کے حصوں کی ایک ایک کر کے پیروی کرتے ہیں، اور کمانڈز، فائلوں کے نام اور لنکس بالکل ویسے ہی رکھتے ہیں جیسے وہاں ہیں۔ یہ پیچھے رہ سکتے ہیں: جب دونوں میں فرق ہو تو انگریزی درست مانی جاتی ہے۔ اپنی زبان میں کوئی غلطی دیکھی؟ ایک issue یا pull request کھولیں۔

ہر ترجمے کی صورتِ حال، اور اسے جانچنے یا اپ ڈیٹ کرنے کا طریقہ: [i18n/README.md](README.md)۔

### <a name="contributing"></a>تعاون
‏[CONTRIBUTING.md](../CONTRIBUTING.md) دیکھیں۔ تعاون اسی لائسنس کے تحت آتا ہے، ہر pull request بتاتا ہے کہ وہ کون سی دقت دور کرتا ہے، نئے رویے کو قطبی ستارے (جو اہم ہے اس میں سے کچھ نہ کھوئیں، جو غیر اہم ہے اس میں سے کچھ لوڈ نہ کریں) سے پرکھا جاتا ہے، اور کوئی چیز اس کے خلاف نہیں جا سکتی، اور issues ہی تجاویز کی عوامی فہرست ہیں۔

## <a name="license"></a>لائسنس
‏AGPL-3.0-or-later (GNU Affero General Public License، ورژن 3 یا کوئی بھی بعد کا ورژن)۔ [LICENSE](../LICENSE) دیکھیں۔ 0.2.2 تک کے ورژن GPL-3.0-or-later کے تحت جاری ہوئے تھے، اور اسی کے تحت رہتے ہیں۔

<p align="left"><a href="#readme-top">↑ اوپر واپس جائیں</a></p>

</div>
