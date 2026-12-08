<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude ভুলে যায়। PersiAlgo তাকে একটি নোটবুক দেয়।</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Low confidence, needs a native check](https://img.shields.io/badge/translation-low_confidence-c0392b)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · **বাংলা** · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!WARNING]
> ⚠️ **কম আস্থা: মাতৃভাষীর যাচাই দরকার।** অন্য ভাষাগুলোর তুলনায় এই ভাষা নিয়ে AI কম নিশ্চিত ছিল, তাই বেশি ভুল থাকতে পারে। গুরুত্বপূর্ণ কিছুর জন্য, কোনো মাতৃভাষী এটি যাচাই না করা পর্যন্ত ইংরেজি সংস্করণের ওপরই ভরসা করুন।
>
> এটি ইংরেজি README থেকে AI-এর সাহায্যে অনুবাদ করা হয়েছে। বোতাম আর স্ক্রিনের বার্তাগুলো আপনি যেমন দেখবেন তেমনই ইংরেজিতে রাখা হয়েছে। ইংরেজি সংস্করণই মূল, আর সেটি আরও নতুন হতে পারে। PersiAlgo 0.2.3-এর জন্য অনূদিত।

Claude-এর সাথে লম্বা কথোপকথন ধীর আর এলোমেলো হয়ে যায়, আর নতুন কথোপকথন শুরু হয় শূন্য থেকে। PersiAlgo প্রতিটি প্রজেক্টের জন্য আপনার কম্পিউটারের একটি ফোল্ডারে ছোট একটি নোটবুক রাখে: আপনি কী নিয়ে কাজ করছেন, কী ঠিক করেছেন, এরপর কী। প্রতিটি নতুন কথোপকথন সেটি পড়ে শুরু হয়। তাই যতবার খুশি নতুন করে শুরু করতে পারেন, আর কখনও সবকিছু আবার বুঝিয়ে বলতে হয় না।

PersiAlgo-র সবকিছু একটি নিয়ম মেনে চলে: **যা জরুরি তার কিছুই হারাবেন না, যা জরুরি নয় তার কিছুই লোড করবেন না।** Claude যে শব্দই পড়ে তাতে সময় আর টোকেন খরচ হয়, আর আবার বুঝিয়ে বলতে আপনার প্রতিটি মিনিটেও তাই। PersiAlgo আপনার কাজ এক কথোপকথন থেকে পরেরটিতে অবিচ্ছিন্ন রাখে, আর একসাথে কয়েকটি খোলা থাকলে সেগুলোকে মিলিয়ে রাখে, অথচ Claude যতটা সম্ভব কম পড়ে। ([এটি আপনার কী বাঁচায়](#what-it-saves-you))

কী ভুল হলো সেটাও এটি খেয়াল করে, আর নিজেকে উন্নত করার উপায় প্রস্তাব করে। আপনার সম্মতি ছাড়া কিছুই বদলায় না।

> [!NOTE]
> সংস্করণ 0.2, এখনও পরীক্ষাধীন। পরিবর্তনের জন্য প্রস্তুত থাকুন।

**কোথা থেকে শুরু করতে চান?**
- 👀 [শুধু কৌতূহল: এটা কী?](#what-it-does)
- ⏱️ [আমি এটা চেষ্টা করে দেখতে চাই (প্রায় 5 মিনিট)](#try-it-in-5-minutes)
- 🗂️ [আমি আমার প্রজেক্টে এটা ব্যবহার করছি](#everyday-use)
- 🍴 [আমি PersiAlgo-র নিজের একটা সংস্করণ চাই](#make-it-yours)
- 🛠️ [আমি ডেভেলপার](#for-developers)

---

## <a name="what-it-does"></a>এটি কী করে

<table>
<tr>
<th width="50%">PersiAlgo ছাড়া</th>
<th width="50%">PersiAlgo সহ</th>
</tr>
<tr>
<td valign="top">আপনি এক ঘণ্টা ধরে Claude-এর সাথে কিছু একটা নিয়ে কাজ করেন। কথোপকথন লম্বা হয়ে যায়, Claude খেই হারাতে শুরু করে, আর প্রতিটি উত্তরের খরচ বাড়ে কারণ Claude প্রতিবার পুরো কথোপকথন আবার পড়ে। আপনি নতুন কথোপকথন শুরু করেন, আর আপনি কী করছিলেন Claude তার কিছুই জানে না।</td>
<td valign="top">আপনি কাজ করার সময় Claude কাজ কোথায় দাঁড়িয়ে তার এক পাতার সারাংশ রাখে, সাথে সিদ্ধান্তের একটি ডায়েরি। একটি কাজ শেষ হলে Claude বলে <b>"↻ Good reset point"</b>। আপনি নতুন কথোপকথন শুরু করেন, আর যেখানে থেমেছিলেন Claude সেখান থেকেই চালিয়ে যায়, কারণ সে পুরোনো কথোপকথন নয়, নোটবুক থেকে শুরু করে।</td>
</tr>
</table>

### <a name="how-it-works"></a>এটি কীভাবে কাজ করে

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 আপনি Claude-এর সাথে কথা বলেন"] --> B["📓 কাজের সাথে সাথে Claude<br/>নোটবুক হালনাগাদ রাখে"]
    B --> C{"কাজ শেষ, নাকি<br/>কথোপকথন লম্বা হয়ে গেছে?"}
    C -- "এখনও না" --> A
    C -- "হ্যাঁ" --> D["↻ Good reset point:<br/>আপনি /clear লেখেন"]
    D --> E["✨ নতুন কথোপকথন নোটবুক<br/>আর আপনার শেষ তিনটি<br/>আদান-প্রদান পড়ে"]
    E --> A
```

### <a name="what-it-saves-you"></a>এটি আপনার কী বাঁচায়
- **আবার বুঝিয়ে বলা।** নতুন কথোপকথন নোটবুক থেকে শুরু হয়, তাই প্রজেক্টের কথা আবার বলতে হয় না, আর কাজ কোথায় দাঁড়িয়ে তা বুঝতে Claude প্রথম উত্তরগুলো খরচ করে না।
- **ফুলে-ওঠা কথোপকথন।** প্রতিটি উত্তরের আগে Claude পুরো কথোপকথন আবার পড়ে, তাই লম্বা কথোপকথনে প্রতিবার খরচ বাড়ে আর সব জট পাকায়। PersiAlgo জানিয়ে দেয় কখন নতুন করে শুরু করতে হবে, আর তা করলে জরুরি কিছুই হারায় না।
- **সংক্ষেপণ যা ফেলে দেয়।** কথোপকথন ভরে গেলে Claude Code সেটিকে সংক্ষেপ করে: আগের অংশের নিজস্ব সারাংশ লেখে, আর আপনার দরকারি খুঁটিনাটি হারিয়ে যেতে পারে। PersiAlgo-র সাথে বরং আপনি সঠিক মুহূর্তে নতুন করে শুরু করেন, আর যা এগিয়ে যায় তা ইচ্ছাকৃতভাবে লেখা, এমন জায়গায় যেখানে আপনি পড়তে আর ঠিক করতে পারেন। তবুও সংক্ষেপণ হলে, আপনার পরের বার্তার সাথে Claude নোটবুক আবার পড়ে নেয়।
- **বেশি পড়া।** Claude কয়েকটি ছোট ফাইল দিয়ে শুরু করে, আর আপনার প্রশ্নের দরকার হলেই কেবল অন্য কিছু খোলে। ডায়েরি পুরোটা পড়ার বদলে সে তাতে খোঁজে।
- **তাল না মেলা কথোপকথন।** একই প্রজেক্টে খোলা কয়েকটি কথোপকথন একটিই নোটবুক ভাগ করে নেয়, পালা করে হালনাগাদ করে আর একে অপরের সাম্প্রতিক কাজ দেখে, তাই সবাই একই পাতায় থাকে।

এটি দুই দিকই বিবেচনা করে: আবার বুঝিয়ে বলা থেকে বাঁচালে কয়েকটি টোকেন খরচ করা সার্থক, আর "যদি লাগে" ভেবে কিছুই লোড করা হয় না।

### <a name="how-is-this-different-from-claudes-own-memory"></a>এটা Claude-এর নিজস্ব মেমরি থেকে কীভাবে আলাদা?

Claude আগে থেকেই কিছু জিনিস মনে রাখে। PersiAlgo অন্য একটি কাজ করে, আর বাকিগুলোর পাশাপাশি চলে। আপনাকে কিছুই বন্ধ করতে হবে না।

|  | Claude অ্যাপ মেমরি (Chat) | Claude Code-এর নিজস্ব মেমরি | PersiAlgo |
|---|---|---|---|
| **কীসের জন্য তৈরি** | Claude অ্যাপে চ্যাট করা | Claude Code, আপনার সব প্রজেক্ট জুড়ে | Claude Code, একবারে একটি প্রজেক্ট |
| **কী রাখে** | আপনার সম্পর্কে বিষয়: আপনার ভূমিকা, আপনার পছন্দ, আপনার চলমান কাজ | Claude-এর জন্য আপনার লেখা নিয়ম (CLAUDE.md), আর আপনার ও আপনার প্রজেক্ট নিয়ে Claude-এর রাখা নোট | এই প্রজেক্ট এখন কোথায়, সিদ্ধান্তগুলো আর কেন, কী ভুল হয়েছে, আর প্রতিটি আদান-প্রদানের হুবহু ডায়েরি |
| **কোথায় রাখা হয়** | আপনার Claude অ্যাকাউন্টে | CLAUDE.md থাকে আপনার প্রজেক্টে। Claude-এর নিজস্ব নোট থাকে আপনার হোম ফোল্ডারের একটি লুকানো ফোল্ডারে | আপনার প্রজেক্টের ভেতরে, কাজের ঠিক পাশে একটি `persi` ফোল্ডার |
| **নতুন কথোপকথন শুরু হয় যা দিয়ে** | আপনার সম্পর্কে যা মনে রাখে | আপনার নিয়ম আর Claude-এর নোট | প্রজেক্টের বর্তমান অবস্থা, সাথে আপনার শেষ তিনটি আদান-প্রদান |
| **কখন নতুন করে শুরু করবেন তা জানায়** | ❌ না | ❌ না | ✅ হ্যাঁ |
| **নিজেকে উন্নত করে** | ❌ না | ❌ না | ✅ নিজের জন্য পরিবর্তন প্রস্তাব করে, আর আপনি প্রতিটি অনুমোদন করেন |

সংক্ষেপে: Claude-এর মেমরি **আপনার** সম্পর্কে। PersiAlgo **প্রজেক্টের** সম্পর্কে: আজ সেটি কোথায়, কী ঠিক হয়েছে আর এরপর কী।

### <a name="and-how-is-it-different-from-other-memory-tools"></a>আর অন্য মেমরি টুল থেকে এটা কীভাবে আলাদা?

AI সহকারীদের মেমরি দেওয়ার অনেক উপায় মানুষ বের করেছে। বেশিরভাগই চার ধরনের কোনো একটিতে পড়ে।

<details>
<summary><b>চার ধরন তুলনা করুন</b></summary>

| ধরন | উদাহরণ | এটি কীভাবে কাজ করে | PersiAlgo-র তুলনায় |
|---|---|---|---|
| **আপনার লেখা নিয়মের ফাইল** | CLAUDE.md, AGENTS.md, Cursor-এর নিয়ম | নির্দেশনার একটি টেক্সট ফাইল যা সহকারী শুরুতে পড়ে | "always reply in British English"-এর মতো স্থায়ী নিয়মের জন্য দারুণ। আপনি নিজে আবার না লিখলে আপনার কাজ কোথায় দাঁড়িয়ে তা এটি খেয়াল রাখে না। PersiAlgo CLAUDE.md-তে একটি লাইন যোগ করে আর বদলাতে থাকা অংশটি `persi`-তে রাখে |
| **যে নোটবুক ফাইল হালনাগাদ করতে আপনি বলেন** | Cline-এর Memory Bank | হাতেগোনা কয়েকটি টেক্সট ফাইল। সতেজ করতে চাইলে আপনি বলেন "update memory bank" | PersiAlgo-র সবচেয়ে কাছের আত্মীয়: পড়া যায় এমন সাধারণ ফাইল। পার্থক্য হলো: PersiAlgo না বলতেই কাজের সাথে সাথে নিজের নোটবুক হালনাগাদ করে, ডায়েরি নিজেই লেখে, আর কখন নতুন করে শুরু করবেন তা জানায় |
| **সহকারী নিজে থেকে যে নোট রাখে** | Claude Code-এর অটো মেমরি | কী সেভ করবে তা সহকারী ঠিক করে, আপনার প্রজেক্টের বাইরে একটি লুকানো ফোল্ডারে | কোনো রক্ষণাবেক্ষণ লাগে না, কিন্তু চোখের আড়ালে। PersiAlgo-র নোটবুক প্রজেক্টের ভেতরেই থাকে, যেখানে আপনি দেখতে, বদলাতে আর সাথে নিয়ে যেতে পারেন |
| **মেমরি ডেটাবেস** | claude-mem প্লাগইন। অ্যাপ বানানো ডেভেলপারদের জন্য: Mem0, Zep, Letta | যা ঘটে তা একটি ডেটাবেসে ধরে রাখে, আর পরে প্রাসঙ্গিক অংশ ফিরিয়ে আনে | শক্তিশালী আর স্বয়ংক্রিয়, কিন্তু চাইলেই খুলে একটা লাইন ঠিক করা যায় না, আর কিছু কিছুর জন্য পটভূমিতে চলা বাড়তি সফটওয়্যার লাগে। PersiAlgo কেবল সাধারণ টেক্সট ফাইল, আর কিছু নয় |

</details>

PersiAlgo-কে আলাদা করে এই সমন্বয়: পড়া যায় এমন একটি নোটবুক, আপনার হয়ে হালনাগাদ রাখা হয়, কেবল প্রাসঙ্গিকটুকু লোড করে, কখন নতুন করে শুরু করবেন জানায়, আর আপনার অনুমোদনে আরও ভালো হয়।

**অন্যগুলোর সাথে কি এটি ব্যবহার করা যায়?** নিয়মের ফাইল আর Claude-এর নিজস্ব মেমরি: হ্যাঁ, PersiAlgo সেগুলোর পাশাপাশি চলার জন্যই তৈরি। এটি Claude-কে বলে প্রজেক্টের নোট `persi`-তে আর আপনার সম্পর্কে তথ্য Claude-এর নিজস্ব মেমরিতে রাখতে, তাই কিছুই দুবার সেভ হয় না। অন্য একটি মেমরি প্লাগইনও চলতে পারে, কিন্তু তখন প্রতিটি কথোপকথনের শুরুতে দুটি সিস্টেম নোট লোড করে, মানে Claude-এর বেশি পড়া আর হয়তো একই নোট দুই জায়গায়। একবারে একটা চেষ্টা করুন। <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>এটা কি নিরাপদ? খরচ কত?
- 🔒 **আপনার নোটবুক আপনার কম্পিউটারেই থাকে।** এগুলো আপনার প্রজেক্ট ফোল্ডারের সাধারণ টেক্সট ফাইল। খুলুন, পড়ুন, বদলান।
- 📵 **PersiAlgo নিজে থেকে কখনও কিছু কোথাও পাঠায় না।** আপনার কম্পিউটার ছেড়ে যেতে পারে কেবল সেই উন্নতির আইডিয়া, যা আপনি শেয়ার করতে বেছে নেন। আপনি আগে হুবহু লেখাটি দেখেন, আর আপনার সম্মতি ছাড়া কিছুই যায় না।
- 🆓 **এটি বিনামূল্যে আর ওপেন সোর্স** (AGPL লাইসেন্স)। আপনার Claude Code লাগবে, যা Claude-এর পেইড প্ল্যানের (Pro ও তার ওপরে) সাথে আসে। ফ্রি প্ল্যানে এটি নেই।
- 🪶 **এটি হালকা।** প্রতিটি কথোপকথনের শুরুতে Claude নোটবুকের সর্বোচ্চ 10,000 অক্ষর পড়ে, মোটামুটি তিন পাতা। ডায়েরি রাখতে কিছুই খরচ হয় না, কারণ PersiAlgo সেটি Claude-কে না বলেই লেখে।
- ↩️ **সহজেই সরানো যায়।** `persi` ফোল্ডারটি মুছে দিন, প্রজেক্ট আগের মতো হয়ে যাবে।

<p align="right"><a href="#readme-top">↑ উপরে ফিরে যান</a></p>

---

## <a name="try-it-in-5-minutes"></a>5 মিনিটে চেষ্টা করুন

### <a name="what-you-need"></a>আপনার যা লাগবে
- Mac বা Windows-এর জন্য **Claude ডেস্কটপ অ্যাপ** ([ডাউনলোড](https://claude.com/download)), সাইন ইন করা অবস্থায়।
- একটি **পেইড Claude প্ল্যান** (Pro বা তার ওপরে)। Claude Code ফ্রি প্ল্যানের অংশ নয়।
- সেই অ্যাপের **Code** ট্যাব। এটাই Claude Code: Claude-এর সেই অংশ যা আপনার কম্পিউটারের কোনো ফোল্ডারের ফাইল নিয়ে কাজ করে।

> [!NOTE]
> **শুধু Claude Code-এ।** PersiAlgo একটি Claude Code প্লাগইন, তাই এটি Claude ডেস্কটপ অ্যাপের Code ট্যাবে আর টার্মিনালের Claude Code-এ চলে। অ্যাপের Chat-এ বা claude.ai-তে এটি চলে না, কারণ সেখানে Claude Code প্লাগইন চলে না।

### <a name="1-install-it-once"></a>1. ইনস্টল করুন (একবার)
1. Code ট্যাবে মেসেজ বক্সের পাশের **+** ক্লিক করুন, তারপর **Plugins**।
2. **Add marketplace** বেছে নিয়ে `kuialek/persialgo` লিখুন। (marketplace হলো প্লাগইনের তালিকা; এটিতে PersiAlgo আছে।)
3. **persialgo** প্লাগইনটি ইনস্টল করুন।

> [!IMPORTANT]
> **নিজের জন্য ইনস্টল করুন।** সরাসরি **Install** চাপুন, অথবা এর মেনু থেকে **Install for me** বেছে নিন, যাতে PersiAlgo আপনার সব প্রজেক্টে থাকে। বাকি দুটি বিকল্প, **Install for project (shared)** আর **Install for project (personal)**, PersiAlgo-কে কেবল একটি ফোল্ডারে রাখে, আর চালু করার বারটি আর কোথাও দেখা যায় না।

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

অন্য প্লাগইনটি, **appbuildalgo**, আপাতত বাদ দিতে পারেন ([এটা কী](#add-on-appbuildalgo))।

<details><summary>টার্মিনালে Claude Code ব্যবহার করেন?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. একটি অনুশীলনের প্রজেক্ট বানান
প্রজেক্ট মানে শুধু একটি ফোল্ডার। একটি খালি ফোল্ডার বানান, যেমন আপনার Documents-এ `trip-planner`। তারপর Code ট্যাবে নতুন সেশন শুরু করুন: এনভায়রনমেন্ট সিলেক্টরের পাশের প্রজেক্ট ফোল্ডার কন্ট্রোলে ক্লিক করে আপনার ফোল্ডারটি বেছে নিন। (অ্যাপে সেখানেই বেছে নিন। টার্মিনালে ফোল্ডারের পাথ লিখলে সেটি খোলে না।) Documents নয়, `trip-planner` নিজেই বেছে নিন: [এটা কেন জরুরি](#open-the-projects-own-folder)।

### <a name="3-turn-persialgo-on"></a>3. PersiAlgo চালু করুন
মেসেজ বক্সের ওপরের একটি বারে লেখা থাকে **PersiAlgo isn't on in this project**। **Turn on** চাপুন।

> [!TIP]
> **কিছু না ঘটলে:** `/persialgo:init` লিখে Enter চাপুন। (এটি 0.2.0 সংস্করণে ঘটত, 0.2.1-এ ঠিক করা হয়েছে।)

Claude জিজ্ঞেস করে আপনি **Lite** না **Obsidian** সংস্করণ চান। Lite বলুন ([পার্থক্য কী?](#lite-or-obsidian))। তারপর সে সর্বোচ্চ তিনটি ছোট প্রশ্ন করে: প্রজেক্টটি কী, আপনি এখন কী করছেন, আর এমন কিছু যা তার কখনও করা উচিত নয়। প্রতিটির জন্য এক বাক্যই যথেষ্ট।

### <a name="4-watch-it-remember"></a>4. দেখুন কীভাবে মনে রাখে
1. Claude-কে কিছু একটা বলুন, যেমন: *"মে মাসে লিসবনে চার দিনের পরিকল্পনা করছি। বাজেট €800। জাদুঘর আমার পছন্দ নয়।"* এ নিয়ে একটু কথা বলুন।
2. `/clear` লিখে Enter চাপুন। এতে নতুন কথোপকথন শুরু হয়: পুরোনোটি Claude-এর চোখের আড়ালে চলে যায়।
3. জিজ্ঞেস করুন: *"আমরা কোথায় ছিলাম?"*

Claude নোটবুক থেকে উত্তর দেয়: লিসবন, মে, €800, জাদুঘর নয়। এটাই PersiAlgo-র কাজ। 🎉

### <a name="what-youll-see"></a>আপনি যা দেখবেন

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| কোথায় | কী লেখা থাকে | এর মানে |
|---|---|---|
| মেসেজ বক্সের ওপরে | **PersiAlgo isn't on in this project**, দুটি বোতামসহ: **Turn on** আর **Not in this project** | PersiAlgo ইনস্টল করা আছে কিন্তু এই ফোল্ডারে এখনও চালু নয় |
| মেসেজ বক্সের ওপরে, আপনার প্রথম বার্তার আগে | **PersiAlgo · 2 recent conversations here. Load at start:**, সাথে **Standard**, **All recent** আর **None** | এই প্রজেক্টে আপনার আরও কথোপকথন আছে। Standard সেগুলোর একটি ছোট তালিকা লোড করে (আর `/clear`-এর পরে, যেটি মুছেছেন তার শেষ অংশ); All recent সেগুলোর নতুনতম আদান-প্রদান লোড করে; None কিছুই লোড করে না। উপেক্ষা করলে Standard প্রযোজ্য হয় |
| মেসেজ বক্সের নিচে | **PersiAlgo on · 3 since reset · 18% full** | এটি চালু আছে। প্রথম সংখ্যাটি শেষবার নতুন করে শুরু করার পর থেকে আপনার আদান-প্রদান গোনে; দ্বিতীয়টি জানায় এই কথোপকথন কতটা ভরেছে |
| উত্তরের শেষে | **↻ Good reset point: type /clear.** | নতুন কথোপকথন শুরু করার ভালো সময় |
| উত্তরের শেষে | **PersiAlgo proposal: … Approve?** | খোদ PersiAlgo-কে উন্নত করার একটি আইডিয়া Claude-এর আছে। হ্যাঁ বা না বলুন |
| আপনার প্রজেক্ট ফোল্ডারে | একটি নতুন **persi** ফোল্ডার | নোটবুক ([ভেতরে কী আছে](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ উপরে ফিরে যান</a></p>

---

## <a name="everyday-use"></a>প্রতিদিনের ব্যবহার

### <a name="the-rhythm"></a>ছন্দ
1. Code ট্যাবে **আপনার প্রজেক্টের ফোল্ডার খুলুন** আর যেমন কথা বলেন তেমনই বলুন।
2. **Claude যখন ↻ Good reset point বলে, তখন `/clear` লিখুন।** কোনো কাজ শেষ হলে, বিষয় বদলালে, বা কথোপকথন লম্বা হয়ে গেলে Claude এটা বলে (PersiAlgo তাকে 12টি আদান-প্রদানের পরে, বা কথোপকথন অর্ধেক ভরলে মনে করিয়ে দেয়)। জরুরি কিছুই হারায় না।
3. **যেকোনো সময় ফিরে আসুন,** কাল বা আগামী মাসে, আর জিজ্ঞেস করুন *"আমরা কোথায় ছিলাম?"*

প্রতিটি প্রজেক্টের জন্য একটি ফোল্ডার রাখুন। প্রতিটিই নিজের নোটবুক পায়।

### <a name="open-the-projects-own-folder"></a>প্রজেক্টের নিজের ফোল্ডারটি খুলুন
আপনার সেশন যে ফোল্ডার দিয়ে খোলা হয়েছে PersiAlgo সেখানেই কাজ করে, আর নোটবুক (`persi`) ঠিক তার ভেতরেই রাখে। তাই সবসময় প্রজেক্টের নিজের ফোল্ডারটি খুলুন, যেমন `~/Documents/trip-planner`:

```
~/Documents/              ✗ ওপরের ফোল্ডার নয়
└── trip-planner/         ✓ এটি খুলুন
    ├── persi/            ← নোটবুক এখানে থাকে
    └── photos/           ✗ ভেতরের ফোল্ডারও নয়
```

- **ওপরের ফোল্ডার নয়** (`~/Documents`)। PersiAlgo তখন Documents-এর সবকিছুর জন্য একটিই নোটবুক রাখবে, আপনার প্রজেক্টগুলো মিশিয়ে ফেলবে, আর `trip-planner`-এর ভেতরের নোটবুকটি দেখবে না।
- **ভেতরের ফোল্ডারও নয়** (`~/Documents/trip-planner/photos`)। PersiAlgo `photos`-এ নোটবুক খোঁজে, পায় না, আর সেখানেই চালু হওয়ার প্রস্তাব দেয়, যাতে দ্বিতীয় একটি নোটবুক শুরু হয়ে যাবে। যে ফোল্ডারে চালু আছে বলে জানেন সেখানে **PersiAlgo isn't on in this project** দেখলে, সম্ভবত ভুল ফোল্ডার খুলেছেন।

একটি প্রজেক্টে একসাথে কয়েকটি কথোপকথন খোলা রাখতে পারেন। প্রতিটি নিজের ডায়েরি আর গণনা রাখে, আর নোটবুকটি সবাই মিলে ব্যবহার করে: পালা করে `state.md` বদলায়, আর অন্য কোনো কথোপকথন সেটি বদলালে Claude-কে জানানো হয়।

### <a name="commands"></a>কমান্ড
এগুলো মুখস্থ করার দরকার নেই। `/clear` আর `/persialgo:scout` ছাড়া, সাধারণ কথাতেও বলতে পারেন, যেমন *"এখানে PersiAlgo চালু করো"* বা *"এই আইডিয়াটা PersiAlgo প্রজেক্টে পাঠাও"*।

| এটা লিখুন | এটি কী করে | কখন ব্যবহার করবেন | কে শুরু করতে পারে |
|---|---|---|---|
| **Turn on** বোতাম, বা `/persialgo:init` | এই ফোল্ডারে `persi` নোটবুক তৈরি করে আর সেটি ভরাতে কয়েকটি প্রশ্ন করে | প্রতিটি প্রজেক্টে একবার | আপনি, বা আপনি বললে Claude |
| **Not in this project** বোতাম | এই ফোল্ডারে চালু করার বারটি চিরতরে লুকিয়ে দেয় | যেসব ফোল্ডারে নোটবুক লাগে না তাদের জন্য। পরে সেখানে তবুও `/persialgo:init` লিখতে পারেন | আপনি |
| `/clear` | নতুন কথোপকথন শুরু করে। নোটবুক থেকে যায় | Claude যখন ↻ Good reset point বলে, বা আপনি নতুন কিছুতে যান | **শুধু আপনি** |
| `/persialgo:improve` | যা ভুল হয়েছে তাকে PersiAlgo উন্নত করার প্রস্তাবে পরিণত করে, বা আপনার অনুমোদিত একটি কার্যকর করে | কোনো **PersiAlgo proposal**-এ হ্যাঁ বলার পরে, বা মাঝে মাঝে কী ভুল হয়েছে তা পর্যালোচনা করতে | আপনি, বা আপনি হ্যাঁ বললে Claude |
| `/persialgo:share` | গোপনীয়তা যাচাই আর আপনার সম্মতির পর একটি উন্নতির আইডিয়া GitHub-এর PersiAlgo প্রজেক্টে পাঠায় ([বিস্তারিত](#2-share-ideas-back)) | যখন চান সবার PersiAlgo-ও ভালো হোক | আপনি, বা আপনি হ্যাঁ বললে Claude |
| `/persialgo:scout` | AI টুলে নতুন কী এসেছে ওয়েবে খোঁজে, আর PersiAlgo কীভাবে তা কাজে লাগাতে পারে তা নিয়ে আলোচনা করে। এটি শুধু প্রস্তাব দেয়; কখনও কিছু বদলায় না | মাঝে মাঝে, ধরুন মাসে একবার | **শুধু আপনি**: নিজে লিখুন |
| `/appbuildalgo:build` *কী বানাতে হবে* | পথে পথে যাচাই করে, একটি ফিচার ধাপে ধাপে বানায় ([অ্যাড-অন](#add-on-appbuildalgo)) | বড় নির্মাণের কাজ, যদি অ্যাড-অন ইনস্টল করে থাকেন | আপনি, বা আপনি বললে Claude |

### <a name="whats-in-the-persi-folder"></a>persi ফোল্ডারে কী আছে
| ফাইল | এটা কী | আপনি কি এটা বদলাতে পারেন? |
|---|---|---|
| `state.md` | এক পাতা: প্রজেক্টটি কী, এখন কী চলছে, এরপর কী, খোলা প্রশ্ন, যা এড়াতে হবে। কাজ এগোনোর সাথে সাথে Claude এটি হালনাগাদ করে | হ্যাঁ। কিছু ভুল থাকলে ঠিক করুন, বা Claude-কে বলুন |
| `CONTEXT-MAP.md` | Claude-এর জন্য পথনির্দেশক: "যখন X নিয়ে কথা বলি, Y দেখো"। কোনো ফাইলের নির্দেশক মিললে তবেই Claude সেটি খোলে, তাই প্রতিবার সবকিছু পড়ে না | হ্যাঁ। অথবা বলুন *"একটা নির্দেশক যোগ করো: যখন বাজেট নিয়ে কথা বলি, budget.md দেখো"* |
| `decisions.md` | সিদ্ধান্ত আর সেগুলোর কারণের ডায়েরি। এতে কেবল যোগ করা হয় | চাইলে যোগ করুন; পুরোনো লাইন আবার লিখবেন না |
| `friction-log.md` | যা ভুল হয়েছে, যেমন Claude-এর ভুল বোঝা বা কাজ আবার করা। PersiAlgo এখান থেকে শেখে | চাইলে যোগ করুন |
| `thread.md` | এখানকার আপনার সব কথোপকথন মিলিয়ে নতুনতম তিনটি আদান-প্রদান, স্বয়ংক্রিয়ভাবে লেখা | ছেড়ে দিন: PersiAlgo এটি লেখে |
| `log/` | প্রতিটি আদান-প্রদানের হুবহু ডায়েরি, প্রতি কথোপকথন ও দিনে একটি ফাইল | ছেড়ে দিন: PersiAlgo এটি লেখে |
| `settings.json` | প্রতিটি কথোপকথনের শুরুতে PersiAlgo কতটা লোড করে (`limits`, অক্ষরে, 500 থেকে 30,000), আর আপনার অন্য কথোপকথন থেকে কী লোড করে (`recentAtStart`: `auto`, `all` বা `none`)। সীমা বেশি হলে প্রতিটি কথোপকথনে বেশি টোকেন খরচ হয় | হ্যাঁ। 0.2.2-এর আগে শুরু হওয়া প্রজেক্টে এটি নেই: টেমপ্লেট থেকে কপি করুন, বা Claude-কে বলুন |
| `PRIVATE.md` | ঐচ্ছিক। এটি থাকলে PersiAlgo এই প্রজেক্ট থেকে কিছু শেয়ার করার প্রস্তাব কখনও দেয় না | তৈরি করুন বা মুছে দিন |
| `OBSIDIAN.md` | ঐচ্ছিক। Obsidian সংস্করণ চালু করে | তৈরি করুন বা মুছে দিন |

### <a name="lite-or-obsidian"></a>Lite না Obsidian?
- **Lite** (ডিফল্ট): সাধারণ টেক্সট ফাইল। যেকোনো অ্যাপে খোলে, আর GitHub সুন্দরভাবে দেখায়।
- **Obsidian**: একই ফাইল, সাথে [Obsidian](https://obsidian.md) নোট অ্যাপের জন্য আপনার পথনির্দেশকগুলোর একটি মাইন্ড ম্যাপ (`persi/map.canvas`)। প্রতিটি উত্তরের পরে PersiAlgo এটি নতুন করে আঁকে। বদলাতে, `persi/OBSIDIAN.md` যোগ করুন বা মুছে দিন।

দুটি সংস্করণই একই নোটবুক ব্যবহার করে, তাই প্রতিটি উন্নতি দুটিরই কাজে লাগে।

### <a name="private-projects"></a>ব্যক্তিগত প্রজেক্ট
- PersiAlgo নিজে কখনও আপনার নোটবুক কোথাও পাঠায় না।
- আপনার প্রজেক্ট git-এ থাকলে আর আপনি সেটি কোথাও push করলে, `state.md`, `decisions.md` আর নোটবুকের অন্য পাতাগুলো সাথে যায়, কারণ সেগুলো প্রজেক্টের অংশ। হুবহু ডায়েরি (`log/`, `thread.md`) ডিফল্টভাবে আপনার কম্পিউটারেই থাকে।
- কোনো প্রজেক্ট থেকে শেয়ার করা নিয়ে কখনও জিজ্ঞাসিত হতে চান না? জিজ্ঞেস করা হলে উত্তর দিন **Never from this project**, অথবা `persi/PRIVATE.md` তৈরি করুন।

### <a name="add-on-appbuildalgo"></a>অ্যাড-অন: appBuildAlgo
অ্যাপ বা কোড বানানোর জন্য। আপনি কী চান তা বর্ণনা করেন, আর চারজন সহকারী পালা করে কাজ করে:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 সমালোচক<br/>পরিকল্পনা যাচাই করে,<br/>অস্পষ্ট কিছু থাকলে আপনাকে জিজ্ঞেস করে"] --> B["🔨 নির্মাতা<br/>এটি বানায়"]
    B --> V["🧪 যাচাইকারী<br/>এটি পরীক্ষা করে"]
    V -- "ব্যর্থ (সর্বোচ্চ 3 দফা)" --> B
    V -- "সফল" --> D["📝 নথিকার<br/>যা করা হলো তা লেখে"]
```

ঝুঁকিপূর্ণ ধাপের আগে এটি আপনাকে জিজ্ঞেস করে, `persi/APPROVALS.md`-এ আপনার নিয়ন্ত্রিত একটি তালিকা ধরে। এর জন্য প্রজেক্টে PersiAlgo চালু থাকতে হবে। একই marketplace থেকে **appbuildalgo** ইনস্টল করুন, তারপর `/appbuildalgo:build` লিখে বলুন কী বানাতে চান।

### <a name="turning-it-off"></a>বন্ধ করা
- **একটি প্রজেক্টে:** `persi` ফোল্ডারটি মুছে দিন বা নাম বদলান। PersiAlgo `CLAUDE.md`-তে নোটবুকের দিকে নির্দেশ করা একটি লাইনও যোগ করেছিল; সেই লাইনটিও মুছতে পারেন।
- **সব জায়গায়:** **+** → **Plugins** → **Manage plugins** ক্লিক করুন, persialgo খুঁজে সরিয়ে দিন। কিছু আনইনস্টল করার আগে অ্যাপ জিজ্ঞেস করে **Remove plugin?**। **persialgo** marketplace সরালে এক ধাপেই একই কাজ হয়, কারণ marketplace সরালে তার প্লাগইনগুলোও আনইনস্টল হয়ে যায়। টার্মিনালে: `claude plugin uninstall persialgo@persialgo`। <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>কিছু ঠিক না লাগলে
- **Turn on কিছুই করেনি:** `/persialgo:init` লিখে Enter চাপুন। PersiAlgo-কে 0.2.1 বা পরের সংস্করণে আপডেট করলে বোতামটি ঠিক হয়ে যায়।
- **মেসেজ বক্সের নিচে "PersiAlgo on" লাইন নেই:** যেসব ফোল্ডারে PersiAlgo চালু, কেবল সেখানেই এটি দেখা যায়। `/clear` লিখুন আর Claude-এর পরের উত্তরের পরে আবার দেখুন।
- **আমার অন্য প্রজেক্টে PersiAlgo দেখা যাচ্ছে না:** সম্ভবত এটি কেবল একটি প্রজেক্টের জন্য ইনস্টল হয়েছে। সরিয়ে দিন, তারপর **Install** বা **Install for me** দিয়ে আবার ইনস্টল করুন।
- **মনে হচ্ছে Claude কিছু ভুলে গেছে:** জিজ্ঞেস করুন *"persi/state.md-তে কী লেখা আছে?"* ফাইল না খুলেই Claude উত্তর দিলে PersiAlgo কাজ করছে, পাতাটি কেবল পুরোনো হয়ে গেছে। বলুন *"আমরা এখন যেখানে আছি তা দিয়ে state.md হালনাগাদ করো"*।
- **এখনও আটকে আছেন?** Claude-কে জিজ্ঞেস করুন *"এই কথোপকথনে কি PersiAlgo লোড হয়েছে?"* PersiAlgo-র নোটবুক পৌঁছেছে কিনা সে দেখতে পায়।

<p align="right"><a href="#readme-top">↑ উপরে ফিরে যান</a></p>

---

## <a name="make-it-yours"></a>একে নিজের করে নিন

তিনটি ধাপ আছে, আর যেকোনোটিতে থামতে পারেন।

### <a name="1-shape-it-as-you-go-no-setup"></a>1. চলতে চলতে গড়ে নিন (কোনো সেটআপ নেই)
- **প্রস্তাবের উত্তর দিন।** প্রতিটি **PersiAlgo proposal: … Approve?** আসে আপনার ক্ষেত্রে ভুল হওয়া কোনো কিছু থেকে। হ্যাঁ বললে Claude `/persialgo:improve` চালায়। ইনস্টল করা PersiAlgo প্রতিটি আপডেটে বদলে যায়, তাই সে নিজেকে বদলাতে পারে না। বরং Claude আইডিয়াটি প্রজেক্টে পাঠানোর প্রস্তাব দেয় (ধাপ 2)। আপনার নিজের কপি হয়ে গেলে (ধাপ 3), একটি হ্যাঁ সরাসরি আপনার কপি বদলে দেয়।
- যেসব ফাইলে বারবার ফিরে যান সেগুলোর জন্য `CONTEXT-MAP.md`-তে **পথনির্দেশক যোগ করুন**।
- কাজে লাগতে পারে এমন AI টুলের নতুন খবর জানতে মাঝে মাঝে **`/persialgo:scout` চালান**।

### <a name="2-share-ideas-back"></a>2. আইডিয়া ফিরিয়ে দিন
কোনো প্রস্তাব অনুমোদন করলে PersiAlgo সেটিকে একটি পাবলিক আইডিয়া (GitHub "issue") হিসেবে প্রজেক্টে পাঠাতে পারে, যা যে-কেউ পড়তে পারে। এভাবে প্রতিটি কপি PersiAlgo উন্নত করতে সাহায্য করে।
- Claude আগে জিজ্ঞেস করে, আর কিছু যাওয়ার আগে হুবহু লেখাটি দেখায়। প্রতিটি হ্যাঁ একটি আইডিয়ার জন্য।
- লেখাটি সমস্যাটি কেবল সাধারণ ভাষায় বর্ণনা করে। একটি অন্তর্নির্মিত যাচাই ফাইল পাথ, প্রজেক্ট ও মানুষের নাম, ইমেল ঠিকানা, লিংক আর কী ধরে ফেলে, আর আপনাকে জিজ্ঞেস করার আগেই সেগুলো সরিয়ে দেয়।
- পাঠান আপনি নিজেই: Claude আপনাকে আগে থেকে ভরা একটি GitHub পাতার লিংক দেয়, আর আপনি **Submit** না চাপা পর্যন্ত কিছুই পাঠানো হয় না। আপনার একটি বিনামূল্যের GitHub অ্যাকাউন্ট লাগবে। (GitHub-এর কমান্ড-লাইন টুল ব্যবহার করলে, আপনার হ্যাঁ-এর পরে Claude আপনার হয়ে পাঠাতে পারে।)

### <a name="3-get-your-own-copy"></a>3. নিজের কপি নিন
নিজের কপি মানে, কোনো প্রস্তাবে হ্যাঁ বললে সাথে সাথে আপনার PersiAlgo বদলে যায়, কী ঢুকবে তা আপনি ঠিক করেন, আর আপনার সংস্করণ অন্যদের সাথে শেয়ার করতে পারেন।

**শুধু GitHub-এ নয়, আপনার কম্পিউটারে কপি কেন:** প্লাগইন ইনস্টল করলে অ্যাপ নিজের একটি কপি রাখে আর প্রতিটি আপডেটে সেটি বদলে দেয়, তাই PersiAlgo সেই কপি বদলাতে পারে না। নিজেকে উন্নত করতে PersiAlgo-র এমন একটি কপি লাগে যা অ্যাপ সরাসরি আপনার কোনো ফোল্ডার থেকে লোড করে। GitHub-এ আপনার fork হলো সেই কপির ব্যাকআপ আর শেয়ার করার জায়গা।

> [!NOTE]
> **সহজ ভাষায় লাইসেন্স:** আপনি PersiAlgo ব্যবহার করতে, বদলাতে আর শেয়ার করতে পারেন। বদলানো সংস্করণ শেয়ার করলে, একই লাইসেন্সে (AGPL-3.0-or-later), তার সোর্সসহ শেয়ার করুন। বদলানো সংস্করণ নেটওয়ার্কের মাধ্যমে অন্যদের জন্য চালালে, যেমন কোনো অনলাইন সেবার ভেতরে, তাদেরও এর সোর্স দিন।

**আপনার লাগবে** একটি বিনামূল্যের GitHub অ্যাকাউন্ট।

1. **GitHub-এ আপনার কপি বানান।** [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) খুলে **Fork** চাপুন। এখন আপনার আছে `github.com/YOUR-NAME/persialgo`।
2. **Claude-কে সেটআপ করতে দিন।** যেকোনো ফোল্ডারে Code ট্যাব খুলে বলুন:
   > *আমি PersiAlgo-কে github.com/YOUR-NAME/persialgo-তে fork করেছি। এটিকে আমার হোম ফোল্ডারের persialgo নামের একটি ফোল্ডারে ডাউনলোড করো, আর এমনভাবে সেট করো যাতে Claude অ্যাপ ইনস্টল করাটির বদলে আমার কপি লোড করে। প্রতিটি ধাপ করার আগে বুঝিয়ে বলো।*

   Claude আপনার কপি ডাউনলোড করবে আর এর প্লাগইন ফোল্ডারটি `~/.claude/skills/`-এ লিংক করবে, যেখান থেকে অ্যাপ প্রতিটি নতুন সেশনে ব্যক্তিগত প্লাগইন তুলে নেয়। ইনস্টল করা PersiAlgo-ও আনইনস্টল করবে: সেটি ইনস্টল থাকা পর্যন্ত সেটিই অগ্রাধিকার পায়, আর আপনার কপি উপেক্ষিত হয়। <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **কাজ হলো কিনা দেখুন।** নতুন কথোপকথন শুরু করে জিজ্ঞেস করুন *"PersiAlgo-র কোন কপি লোড হয়েছে?"* কোন ফোল্ডার থেকে লোড হয়েছে Claude তা দেখতে পায়। আপনার কপির পরিবর্তন আপনার পরের নতুন কথোপকথন থেকে কার্যকর হয়।

**তারপর থেকে:**
- কোনো প্রস্তাবে হ্যাঁ বললে Claude আপনার কপি বদলায় আর সেটিকে এমন একটি ধাপ হিসেবে সেভ করে যা ফিরিয়ে নেওয়া যায়। আপনার পরের কথোপকথন নতুন সংস্করণ ব্যবহার করে।
- আপনার পরিবর্তনগুলো GitHub-এ রাখতে বলুন *"আমার PersiAlgo-র পরিবর্তনগুলো আমার fork-এ push করো"*।
- মূল প্রজেক্টে কোনো পরিবর্তন প্রস্তাব করতে বলুন *"ওই পরিবর্তনের জন্য একটা pull request খোলো"*। শেয়ার করার একই গোপনীয়তার নিয়ম প্রযোজ্য।
- মূল থেকে সর্বশেষটি আনতে বলুন *"kuialek/persialgo থেকে সর্বশেষ পরিবর্তনগুলো আনো আর কী বদলেছে বলো"*।

<details>
<summary><b>আপনার সংস্করণ অন্যদের সাথে শেয়ার করা</b></summary>

তারা `YOUR-NAME/persialgo`-কে marketplace হিসেবে যোগ করে সেখান থেকে **persialgo** ইনস্টল করে, ঠিক [ইনস্টল করুন](#1-install-it-once)-এর মতো। টার্মিনালে এটি এক লাইন: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`।

তাদের কাছে আগে থেকেই PersiAlgo থাকলে, প্রথমে তারা **persialgo** marketplace সরায়, [বন্ধ করা](#turning-it-off)-এর মতো (বা টার্মিনালে `/plugin marketplace remove persialgo`)। আপনার marketplace-এর নাম মূলটির মতোই, আর আগে থেকে নেওয়া নামে Claude Code দ্বিতীয় marketplace যোগ করে না। এটি সরালে PersiAlgo আনইনস্টল হয়, কিন্তু তাদের প্রজেক্টগুলো নিজেদের `persi` ফোল্ডার রেখে দেয়, তাই তাদের নোট থেকে যায়। পরে মূলটিতে ফিরতে তারা `kuialek/persialgo` দিয়ে একই কাজ করে।

প্রতিটি পরিবর্তনে নতুন সংস্করণ নম্বর লাগে, নইলে যারা আপনার সংস্করণ ইনস্টল করেছে তারা সেটি পাবে না। <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ উপরে ফিরে যান</a></p>

---

## <a name="for-developers"></a>ডেভেলপারদের জন্য

### <a name="layout"></a>বিন্যাস
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
এটি কীভাবে কাজ করে, আর যে ধ্রুবতারা দিয়ে প্রতিটি পরিবর্তন বিচার করা হয়: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md)। প্রতি পালায় Claude-কে কী বলা হয়: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md)। যে নিয়ম আত্ম-উন্নতি কখনও ছুঁতে পারে না: [SAFETY.md](../plugins/persialgo/SAFETY.md)।

### <a name="run-from-a-clone"></a>ক্লোন থেকে চালান
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` কেবল এক সেশনের জন্য একটি টার্মিনাল ফ্ল্যাগ। ডেস্কটপ অ্যাপে বরং প্লাগইন ফোল্ডারটি `~/.claude/skills/`-এ লিংক করুন: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`। এটি অ্যাপ আর টার্মিনাল দুই জায়গাতেই প্রতিটি নতুন সেশনে `persialgo@skills-dir` হিসেবে লোড হয়। যেভাবেই করুন, আগে marketplace-এর কপি আনইনস্টল করুন: একই নামের ইনস্টল করা প্লাগইন অগ্রাধিকার পায়, আর অন্য কপিটি বাদ পড়ে। ক্লোনে, `/persialgo:improve` অনুমোদিত প্রস্তাবগুলোকে CHANGELOG এন্ট্রি আর প্যাচ সংস্করণ বৃদ্ধিসহ commit-এ পরিণত করে।

### <a name="tests"></a>টেস্ট
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>রিলিজ করা
`plugin.json` একটি সংস্করণ ঠিক করে, যা ইনস্টল করা কপিগুলোকে তাতে বেঁধে রাখে: সংস্করণ বাড়লে তবেই পরিবর্তন ব্যবহারকারীদের কাছে পৌঁছায়। তৃতীয় পক্ষের marketplace ডিফল্টভাবে নিজে থেকে আপডেট হয় না, তাই ব্যবহারকারীরা নিজেরাই আপডেট করেন (অ্যাপের Plugins স্ক্রিনে, বা `claude plugin update persialgo@persialgo`), তারপর `/reload-plugins` চালান বা রিস্টার্ট করেন।

### <a name="project-memory-layout"></a>প্রজেক্ট মেমরির বিন্যাস
<details>
<summary><code>persi/</code>-এর প্রতিটি ফাইল কী করে, আর কোনগুলো git উপেক্ষা করে</summary>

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

### <a name="troubleshooting-technical"></a>সমস্যা সমাধান (প্রযুক্তিগত)
- v0.2 থেকে PersiAlgo, Claude Code-এর ভেতরে mod হিসেবে চলে আর এর Node.js লাগে না, তাই "node not found" ত্রুটি এটি থেকে আসতে পারে না।
- টার্মিনাল সেশনে, `/clear`-এর পরে `/context` দেখায় আবার লোড হওয়া মেমরি কত ছোট, আর `claude --debug` ব্যর্থ হওয়া যেকোনো PersiAlgo hook লগ করে।

### <a name="translations"></a>অনুবাদ
ইংরেজি README-ই মূল। [`i18n/`](./)-এর অনুবাদগুলো এর অংশগুলো একে একে অনুসরণ করে, আর কমান্ড, ফাইলের নাম ও লিংক সেখানে যেমন আছে হুবহু তেমনই রাখে। এগুলো পিছিয়ে থাকতে পারে: অমিল হলে ইংরেজিটিই সঠিক। আপনার ভাষায় কোনো ভুল চোখে পড়েছে? একটি issue বা pull request খুলুন।

প্রতিটি অনুবাদের অবস্থা, এবং কীভাবে যাচাই বা হালনাগাদ করবেন: [i18n/README.md](README.md)।

### <a name="contributing"></a>অবদান রাখা
[CONTRIBUTING.md](../CONTRIBUTING.md) দেখুন। অবদান একই লাইসেন্সে গৃহীত হয়, প্রতিটি pull request জানায় কোন অসুবিধা দূর করছে, নতুন আচরণ ধ্রুবতারা (যা জরুরি তার কিছুই হারাবেন না, যা জরুরি নয় তার কিছুই লোড করবেন না) দিয়ে বিচার করা হয়, আর এর বিরুদ্ধে কিছুই যেতে পারে না, আর issue-গুলোই প্রস্তাবের পাবলিক তালিকা।

## <a name="license"></a>লাইসেন্স
AGPL-3.0-or-later (GNU Affero General Public License, সংস্করণ 3 বা পরের যেকোনো সংস্করণ)। [LICENSE](../LICENSE) দেখুন। 0.2.2 পর্যন্ত সংস্করণগুলো GPL-3.0-or-later-এ প্রকাশিত হয়েছিল, আর সেগুলো তার অধীনেই থাকে।

<p align="right"><a href="#readme-top">↑ উপরে ফিরে যান</a></p>
