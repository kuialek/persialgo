<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude भूल जाता है। PersiAlgo उसे एक नोटबुक देता है।</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Needs a native check](https://img.shields.io/badge/translation-needs_native_check-e3a008)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · **हिन्दी** · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!NOTE]
> 🔍 **मूल भाषी से जाँच ज़रूरी है।** इस अनुवाद को अभी तक किसी मूल भाषी ने नहीं जाँचा है। अगर कुछ ग़लत लगे, तो एक issue या pull request खोलें।
>
> यह अंग्रेज़ी README से AI की मदद से अनुवादित है। बटन और स्क्रीन पर दिखने वाले संदेश अंग्रेज़ी में ही रखे गए हैं, जैसे वे आपको दिखेंगे। आधिकारिक संस्करण अंग्रेज़ी वाला है, और वह ज़्यादा नया हो सकता है। PersiAlgo 0.2.3 के लिए अनूदित।

Claude के साथ लंबी बातचीत धीमी और उलझी हुई हो जाती है, और नई बातचीत शून्य से शुरू होती है। PersiAlgo हर प्रोजेक्ट के लिए एक छोटी नोटबुक रखता है, आपके कंप्यूटर के एक फ़ोल्डर में: आप किस पर काम कर रहे हैं, आपने क्या तय किया, आगे क्या है। हर नई बातचीत इसे पढ़कर शुरू होती है। इसलिए आप जितनी बार चाहें नए सिरे से शुरू कर सकते हैं, और आपको कभी भी सब कुछ दोबारा नहीं समझाना पड़ता।

PersiAlgo में सब कुछ एक नियम पर चलता है: **जो ज़रूरी है वह कुछ न खोए, जो ज़रूरी नहीं वह कुछ न लोड करे।** Claude जो भी शब्द पढ़ता है उसमें समय और टोकन लगते हैं, और उसी तरह हर वह मिनट भी जो आप चीज़ें दोबारा समझाने में लगाते हैं। PersiAlgo आपके काम को एक बातचीत से अगली तक जोड़े रखता है, और जब कई बातचीत एक साथ खुली हों तो उन्हें एक सुर में रखता है, जबकि Claude कम से कम पढ़ता है। ([यह आपका क्या बचाता है](#what-it-saves-you))

यह यह भी देखता है कि क्या गड़बड़ हुई, और खुद को बेहतर बनाने के तरीके सुझाता है। आपकी हाँ के बिना कुछ नहीं बदलता।

> [!NOTE]
> संस्करण 0.2, अभी परीक्षण में है। बदलावों की उम्मीद रखें।

**आप कहाँ से शुरू करना चाहते हैं?**
- 👀 [बस जिज्ञासा है: यह क्या है?](#what-it-does)
- ⏱️ [मैं इसे आज़माना चाहता/चाहती हूँ (लगभग 5 मिनट)](#try-it-in-5-minutes)
- 🗂️ [मैं इसे अपने प्रोजेक्ट्स पर इस्तेमाल कर रहा/रही हूँ](#everyday-use)
- 🍴 [मुझे PersiAlgo का अपना संस्करण चाहिए](#make-it-yours)
- 🛠️ [मैं डेवलपर हूँ](#for-developers)

---

## <a name="what-it-does"></a>यह क्या करता है

<table>
<tr>
<th width="50%">PersiAlgo के बिना</th>
<th width="50%">PersiAlgo के साथ</th>
</tr>
<tr>
<td valign="top">आप Claude के साथ किसी चीज़ पर एक घंटे तक काम करते हैं। बातचीत लंबी हो जाती है, Claude सूत्र खोने लगता है, और हर जवाब महँगा होता जाता है क्योंकि Claude हर बार पूरी बातचीत दोबारा पढ़ता है। आप नई बातचीत शुरू करते हैं, और Claude को पता ही नहीं होता कि आप क्या कर रहे थे।</td>
<td valign="top">आपके काम करते समय, Claude एक पेज का सारांश रखता है कि चीज़ें कहाँ हैं, साथ में फ़ैसलों की एक डायरी। जब कोई काम पूरा होता है, Claude कहता है <b>"↻ Good reset point"</b>। आप नई बातचीत शुरू करते हैं, और Claude वहीं से आगे बढ़ता है जहाँ आपने छोड़ा था, क्योंकि वह पुरानी बातचीत की जगह नोटबुक से शुरू करता है।</td>
</tr>
</table>

### <a name="how-it-works"></a>यह कैसे काम करता है

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 आप Claude से बात करते हैं"] --> B["📓 Claude साथ-साथ नोटबुक<br/>अपडेट रखता है"]
    B --> C{"काम पूरा हुआ, या<br/>बातचीत लंबी हो गई?"}
    C -- "अभी नहीं" --> A
    C -- "हाँ" --> D["↻ Good reset point:<br/>आप /clear टाइप करते हैं"]
    D --> E["✨ नई बातचीत नोटबुक<br/>और आपके पिछले तीन<br/>आदान-प्रदान पढ़ती है"]
    E --> A
```

### <a name="what-it-saves-you"></a>यह आपका क्या बचाता है
- **दोबारा समझाना।** नई बातचीत नोटबुक से शुरू होती है, इसलिए आपको प्रोजेक्ट फिर से नहीं सुनाना पड़ता, और Claude अपने पहले जवाब यह समझने में नहीं लगाता कि चीज़ें कहाँ हैं।
- **फूली हुई बातचीत।** Claude हर जवाब से पहले पूरी बातचीत दोबारा पढ़ता है, इसलिए लंबी बातचीत हर बार ज़्यादा महँगी पड़ती है और उलझ जाती है। PersiAlgo बताता है कि कब नए सिरे से शुरू करें, और ऐसा करने पर कुछ भी ज़रूरी नहीं खोता।
- **जो कॉम्पैक्ट करने में फेंक दिया जाता है।** जब बातचीत भर जाती है, Claude Code उसे कॉम्पैक्ट करता है: पहले की बातों का अपना सारांश लिखता है, और जो बारीकियाँ आपको चाहिए थीं वे गायब हो सकती हैं। PersiAlgo के साथ आप सही समय पर नए सिरे से शुरू करते हैं, और जो आगे जाता है वह जान-बूझकर लिखा गया होता है, ऐसी जगह जहाँ आप उसे पढ़ और ठीक कर सकें। अगर फिर भी कॉम्पैक्ट हो जाए, तो Claude आपके अगले संदेश के साथ नोटबुक दोबारा पढ़ लेता है।
- **बहुत ज़्यादा पढ़ना।** Claude कुछ छोटी फ़ाइलों से शुरू करता है और बाकी कुछ तभी खोलता है जब आपके सवाल को उसकी ज़रूरत हो। वह डायरी को पूरा पढ़ने की बजाय उसमें खोजता है।
- **बेमेल बातचीत।** एक प्रोजेक्ट पर खुली कई बातचीत एक ही नोटबुक साझा करती हैं, बारी-बारी से उसे अपडेट करती हैं और एक-दूसरे का ताज़ा काम देखती हैं, इसलिए सब एक ही पन्ने पर रहती हैं।

यह दोनों पहलू तौलता है: कुछ टोकन खर्च करना ठीक है अगर वे आपको कुछ दोबारा समझाने से बचाएँ, और "बस यूँ ही" कुछ भी लोड नहीं किया जाता।

### <a name="how-is-this-different-from-claudes-own-memory"></a>यह Claude की अपनी मेमोरी से कैसे अलग है?

Claude पहले से कुछ बातें याद रखता है। PersiAlgo एक अलग काम करता है, और बाकियों के साथ-साथ चलता है। आपको कुछ भी बंद करने की ज़रूरत नहीं है।

|  | Claude ऐप मेमोरी (Chat) | Claude Code की अपनी मेमोरी | PersiAlgo |
|---|---|---|---|
| **किसके लिए बना** | Claude ऐप में चैट करना | Claude Code, आपके सभी प्रोजेक्ट्स में | Claude Code, एक बार में एक प्रोजेक्ट |
| **क्या रखता है** | आपके बारे में विषय: आपकी भूमिका, आपकी पसंद, आपका चल रहा काम | आपके द्वारा Claude के लिए लिखे नियम (CLAUDE.md), और वे नोट्स जो Claude आपके और आपके प्रोजेक्ट्स के बारे में रखता है | यह प्रोजेक्ट अभी कहाँ खड़ा है, फ़ैसले और उनकी वजह, क्या गड़बड़ हुई, और हर आदान-प्रदान की शब्दशः डायरी |
| **कहाँ रखा जाता है** | आपके Claude अकाउंट में | CLAUDE.md आपके प्रोजेक्ट में रहती है। Claude के अपने नोट्स आपके होम फ़ोल्डर के एक छिपे फ़ोल्डर में रहते हैं | आपके प्रोजेक्ट के अंदर एक `persi` फ़ोल्डर, आपके काम के ठीक बगल में |
| **नई बातचीत किससे शुरू होती है** | जो उसे आपके बारे में याद है | आपके नियम और Claude के नोट्स | प्रोजेक्ट की मौजूदा स्थिति, साथ में आपके पिछले तीन आदान-प्रदान |
| **बताता है कि कब नए सिरे से शुरू करें** | ❌ नहीं | ❌ नहीं | ✅ हाँ |
| **खुद को बेहतर बनाता है** | ❌ नहीं | ❌ नहीं | ✅ यह खुद में बदलाव सुझाता है, और आप हर एक को मंज़ूरी देते हैं |

संक्षेप में: Claude की मेमोरी **आपके** बारे में है। PersiAlgo **प्रोजेक्ट** के बारे में है: आज वह कहाँ है, क्या तय हुआ और आगे क्या है।

### <a name="and-how-is-it-different-from-other-memory-tools"></a>और यह दूसरे मेमोरी टूल्स से कैसे अलग है?

लोगों ने AI असिस्टेंट्स को मेमोरी देने के कई तरीके निकाले हैं। ज़्यादातर चार तरह में से किसी एक में आते हैं।

<details>
<summary><b>चारों तरह की तुलना करें</b></summary>

| तरह | उदाहरण | यह कैसे काम करता है | PersiAlgo से तुलना |
|---|---|---|---|
| **आपके लिखे नियम-फ़ाइलें** | CLAUDE.md, AGENTS.md, Cursor नियम | निर्देशों वाली एक टेक्स्ट फ़ाइल जिसे असिस्टेंट शुरुआत में पढ़ता है | "always reply in British English" जैसे स्थायी नियमों के लिए बढ़िया। यह इस बात का हिसाब नहीं रखती कि आपका काम कहाँ तक पहुँचा, जब तक आप खुद उसे दोबारा न लिखें। PersiAlgo CLAUDE.md में एक लाइन जोड़ता है और बदलने वाला हिस्सा `persi` में रखता है |
| **नोटबुक फ़ाइलें जिन्हें अपडेट करने को आप कहते हैं** | Cline का Memory Bank | कुछ टेक्स्ट फ़ाइलें। जब आप उन्हें ताज़ा करना चाहें तो आप "update memory bank" कहते हैं | PersiAlgo का सबसे क़रीबी रिश्तेदार: सादी फ़ाइलें जिन्हें आप पढ़ सकते हैं। फ़र्क यह है: PersiAlgo बिना कहे साथ-साथ अपनी नोटबुक अपडेट करता है, डायरी खुद रखता है, और बताता है कि कब नए सिरे से शुरू करें |
| **नोट्स जो असिस्टेंट खुद रखता है** | Claude Code की ऑटो मेमोरी | असिस्टेंट तय करता है कि क्या सहेजना है, आपके प्रोजेक्ट के बाहर एक छिपे फ़ोल्डर में | कोई देखभाल नहीं, पर नज़र से ओझल। PersiAlgo की नोटबुक प्रोजेक्ट में रहती है, जहाँ आप उसे देख सकते हैं, बदल सकते हैं और साथ ले जा सकते हैं |
| **मेमोरी डेटाबेस** | claude-mem प्लगइन। ऐप बनाने वाले डेवलपर्स के लिए: Mem0, Zep, Letta | जो होता है उसे एक डेटाबेस में दर्ज करता है और बाद में काम के हिस्से वापस लाता है | ताक़तवर और स्वचालित, पर आप उसे यूँ ही खोलकर एक लाइन ठीक नहीं कर सकते, और कुछ को बैकग्राउंड में अतिरिक्त सॉफ़्टवेयर चलाना पड़ता है। PersiAlgo सादी टेक्स्ट फ़ाइलें हैं, और कुछ नहीं |

</details>

PersiAlgo को अलग बनाता है यह मेल: एक नोटबुक जिसे आप पढ़ सकें, जो आपके लिए अपडेट रहती है, सिर्फ़ ज़रूरी चीज़ें लोड करती है, बताती है कि कब नए सिरे से शुरू करें, और आपकी मंज़ूरी से बेहतर होती जाती है।

**क्या मैं इसे बाकियों के साथ इस्तेमाल कर सकता/सकती हूँ?** नियम-फ़ाइलें और Claude की अपनी मेमोरी: हाँ, PersiAlgo इन्हीं के साथ चलने के लिए बना है। यह Claude से कहता है कि प्रोजेक्ट के नोट्स `persi` में रखे और आपके बारे में तथ्य Claude की अपनी मेमोरी में, ताकि कुछ भी दो बार न सहेजा जाए। कोई दूसरा मेमोरी प्लगइन भी चल सकता है, पर तब हर बातचीत की शुरुआत में दो सिस्टम नोट्स लोड करते हैं, यानी Claude के लिए ज़्यादा पढ़ना और शायद एक ही नोट दो जगह। एक बार में एक आज़माएँ। <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>क्या यह सुरक्षित है? इसकी कीमत क्या है?
- 🔒 **आपकी नोटबुक आपके कंप्यूटर पर रहती है।** ये आपके प्रोजेक्ट फ़ोल्डर में सादी टेक्स्ट फ़ाइलें हैं। इन्हें खोलें, पढ़ें, बदलें।
- 📵 **PersiAlgo अपने आप कहीं कुछ नहीं भेजता।** आपके कंप्यूटर से बाहर सिर्फ़ वही सुधार-विचार जा सकता है जिसे आप साझा करना चुनें। आप पहले सटीक टेक्स्ट देखते हैं, और आपकी हाँ के बिना कुछ नहीं जाता।
- 🆓 **यह मुफ़्त और ओपन सोर्स है** (AGPL लाइसेंस)। आपको Claude Code चाहिए, जो Claude के पेड प्लान (Pro और ऊपर) के साथ आता है। फ़्री प्लान में यह शामिल नहीं है।
- 🪶 **यह हल्का है।** हर बातचीत की शुरुआत में Claude ज़्यादा से ज़्यादा 10,000 अक्षर की नोटबुक पढ़ता है, लगभग तीन पेज। डायरी रखने में कुछ खर्च नहीं होता, क्योंकि PersiAlgo उसे Claude से कहे बिना लिखता है।
- ↩️ **इसे हटाना आसान है।** `persi` फ़ोल्डर हटा दें और प्रोजेक्ट पहले जैसा हो जाता है।

<p align="right"><a href="#readme-top">↑ ऊपर जाएँ</a></p>

---

## <a name="try-it-in-5-minutes"></a>5 मिनट में आज़माएँ

### <a name="what-you-need"></a>आपको क्या चाहिए
- Mac या Windows के लिए **Claude डेस्कटॉप ऐप** ([डाउनलोड](https://claude.com/download)), साइन इन किया हुआ।
- एक **पेड Claude प्लान** (Pro या ऊपर)। Claude Code फ़्री प्लान का हिस्सा नहीं है।
- उस ऐप का **Code** टैब। वही Claude Code है: Claude का वह हिस्सा जो आपके कंप्यूटर के किसी फ़ोल्डर की फ़ाइलों के साथ काम करता है।

> [!NOTE]
> **सिर्फ़ Claude Code में।** PersiAlgo एक Claude Code प्लगइन है, इसलिए यह Claude डेस्कटॉप ऐप के Code टैब में और टर्मिनल वाले Claude Code में चलता है। यह ऐप के Chat में या claude.ai पर नहीं चलता, क्योंकि वहाँ Claude Code प्लगइन नहीं चलते।

### <a name="1-install-it-once"></a>1. इसे इंस्टॉल करें (एक बार)
1. Code टैब में, मैसेज बॉक्स के बगल वाले **+** पर क्लिक करें, फिर **Plugins** पर।
2. **Add marketplace** चुनें और `kuialek/persialgo` टाइप करें। (marketplace प्लगइन्स की एक सूची है; इसमें PersiAlgo है।)
3. **persialgo** प्लगइन इंस्टॉल करें।

> [!IMPORTANT]
> **इसे अपने लिए इंस्टॉल करें।** सीधे **Install** दबाएँ, या उसके मेनू से **Install for me** चुनें, ताकि PersiAlgo आपके सभी प्रोजेक्ट्स में मौजूद रहे। बाकी दो विकल्प, **Install for project (shared)** और **Install for project (personal)**, PersiAlgo को सिर्फ़ एक फ़ोल्डर में डालते हैं, और इसे चालू करने वाली पट्टी कहीं और कभी नहीं दिखती।

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

दूसरा प्लगइन, **appbuildalgo**, अभी छोड़ सकते हैं ([यह क्या है](#add-on-appbuildalgo))।

<details><summary>टर्मिनल में Claude Code इस्तेमाल करते हैं?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. एक अभ्यास प्रोजेक्ट बनाएँ
प्रोजेक्ट बस एक फ़ोल्डर है। एक खाली फ़ोल्डर बनाएँ, जैसे आपके Documents में `trip-planner`। फिर Code टैब में एक नया सेशन शुरू करें: एनवायरनमेंट सिलेक्टर के बगल वाले प्रोजेक्ट फ़ोल्डर कंट्रोल पर क्लिक करें, और अपना फ़ोल्डर चुनें। (ऐप में वहीं चुनें। टर्मिनल में फ़ोल्डर का पाथ टाइप करने से वह नहीं खुलता।) खुद `trip-planner` चुनें, Documents नहीं: [यह क्यों मायने रखता है](#open-the-projects-own-folder)।

### <a name="3-turn-persialgo-on"></a>3. PersiAlgo चालू करें
मैसेज बॉक्स के ऊपर एक पट्टी लिखती है **PersiAlgo isn't on in this project**। **Turn on** दबाएँ।

> [!TIP]
> **अगर कुछ न हो:** `/persialgo:init` टाइप करें और Enter दबाएँ। (ऐसा संस्करण 0.2.0 में होता था और 0.2.1 में ठीक कर दिया गया है।)

Claude पूछता है कि आपको **Lite** संस्करण चाहिए या **Obsidian**। Lite कहें ([क्या फ़र्क है?](#lite-or-obsidian))। फिर वह ज़्यादा से ज़्यादा तीन छोटे सवाल पूछता है: प्रोजेक्ट क्या है, आप अभी क्या कर रहे हैं, और कोई भी चीज़ जो उसे कभी नहीं करनी चाहिए। हर एक के लिए एक वाक्य काफ़ी है।

### <a name="4-watch-it-remember"></a>4. इसे याद रखते देखें
1. Claude को कुछ बताएँ, जैसे: *"मैं मई में लिस्बन में चार दिन की योजना बना रहा हूँ। बजट €800। मुझे म्यूज़ियम पसंद नहीं।"* थोड़ी देर इस पर बात करें।
2. `/clear` टाइप करें और Enter दबाएँ। इससे नई बातचीत शुरू होती है: पुरानी बातचीत Claude की नज़र से हट जाती है।
3. पूछें: *"हम कहाँ थे?"*

Claude नोटबुक से जवाब देता है: लिस्बन, मई, €800, कोई म्यूज़ियम नहीं। यही PersiAlgo का काम है। 🎉

### <a name="what-youll-see"></a>आपको क्या दिखेगा

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| कहाँ | क्या लिखा होता है | इसका मतलब |
|---|---|---|
| मैसेज बॉक्स के ऊपर | **PersiAlgo isn't on in this project**, दो बटनों के साथ: **Turn on** और **Not in this project** | PersiAlgo इंस्टॉल है पर इस फ़ोल्डर में अभी चालू नहीं है |
| मैसेज बॉक्स के ऊपर, आपके पहले संदेश से पहले | **PersiAlgo · 2 recent conversations here. Load at start:**, साथ में **Standard**, **All recent** और **None** | इस प्रोजेक्ट में आपकी दूसरी बातचीत भी हैं। Standard उनकी एक छोटी सूची लोड करता है (और `/clear` के बाद, जिस बातचीत को आपने साफ़ किया उसका आख़िरी हिस्सा); All recent उनके सबसे नए आदान-प्रदान लोड करता है; None कुछ लोड नहीं करता। इसे अनदेखा करें तो Standard लागू होता है |
| मैसेज बॉक्स के नीचे | **PersiAlgo on · 3 since reset · 18% full** | यह चालू है। पहली संख्या गिनती है कि पिछली बार नए सिरे से शुरू करने के बाद आपके कितने आदान-प्रदान हुए; दूसरी बताती है कि यह बातचीत कितनी भरी है |
| जवाब के अंत में | **↻ Good reset point: type /clear.** | नई बातचीत शुरू करने का अच्छा मौक़ा |
| जवाब के अंत में | **PersiAlgo proposal: … Approve?** | Claude के पास खुद PersiAlgo को बेहतर बनाने का एक विचार है। हाँ या ना कहें |
| आपके प्रोजेक्ट फ़ोल्डर में | एक नया **persi** फ़ोल्डर | नोटबुक ([इसमें क्या है](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ ऊपर जाएँ</a></p>

---

## <a name="everyday-use"></a>रोज़ का इस्तेमाल

### <a name="the-rhythm"></a>लय
1. Code टैब में **अपने प्रोजेक्ट का फ़ोल्डर खोलें** और हमेशा की तरह बात करें।
2. **जब Claude कहे ↻ Good reset point, तो `/clear` टाइप करें।** Claude ऐसा तब कहता है जब कोई काम पूरा हो, जब आप विषय बदलें, या जब बातचीत लंबी हो जाए (PersiAlgo उसे 12 आदान-प्रदान के बाद, या बातचीत आधी भरने पर याद दिलाता है)। कुछ भी ज़रूरी नहीं खोता।
3. **कभी भी वापस आएँ,** कल या अगले महीने, और पूछें *"हम कहाँ थे?"*

हर प्रोजेक्ट के लिए एक फ़ोल्डर रखें। हर एक को अपनी नोटबुक मिलती है।

### <a name="open-the-projects-own-folder"></a>प्रोजेक्ट का अपना फ़ोल्डर खोलें
PersiAlgo उसी फ़ोल्डर में काम करता है जिसमें आपका सेशन खोला गया था, और नोटबुक (`persi`) ठीक उसी के अंदर रखता है। इसलिए हमेशा प्रोजेक्ट का अपना फ़ोल्डर खोलें, जैसे `~/Documents/trip-planner`:

```
~/Documents/              ✗ ऊपर वाला फ़ोल्डर नहीं
└── trip-planner/         ✓ यह वाला खोलें
    ├── persi/            ← नोटबुक यहाँ रहती है
    └── photos/           ✗ अंदर का फ़ोल्डर नहीं
```

- **ऊपर वाला फ़ोल्डर नहीं** (`~/Documents`)। PersiAlgo Documents की हर चीज़ के लिए एक ही नोटबुक रखेगा, आपके प्रोजेक्ट्स को मिलाकर, और उसे `trip-planner` के अंदर वाली नोटबुक नहीं दिखेगी।
- **अंदर का फ़ोल्डर नहीं** (`~/Documents/trip-planner/photos`)। PersiAlgo `photos` में नोटबुक ढूँढता है, नहीं पाता, और वहीं चालू होने की पेशकश करता है, जिससे दूसरी नोटबुक शुरू हो जाएगी। अगर किसी ऐसे फ़ोल्डर में आपको **PersiAlgo isn't on in this project** दिखे जहाँ आप जानते हैं कि यह चालू है, तो शायद आपने ग़लत फ़ोल्डर खोला है।

आप एक प्रोजेक्ट में एक साथ कई बातचीत खोल सकते हैं। हर एक अपनी डायरी और गिनती रखती है, और नोटबुक सब साझा करती हैं: वे बारी-बारी से `state.md` बदलती हैं, और जब कोई दूसरी बातचीत उसे बदलती है तो Claude को बताया जाता है।

### <a name="commands"></a>कमांड
इन्हें याद करने की ज़रूरत नहीं। `/clear` और `/persialgo:scout` के अलावा, आप सादे शब्दों में भी कह सकते हैं, जैसे *"यहाँ PersiAlgo चालू करो"* या *"यह विचार PersiAlgo प्रोजेक्ट को भेज दो"*।

| यह टाइप करें | यह क्या करता है | कब इस्तेमाल करें | कौन शुरू कर सकता है |
|---|---|---|---|
| **Turn on** बटन, या `/persialgo:init` | इस फ़ोल्डर में `persi` नोटबुक बनाता है और उसे भरने के लिए कुछ सवाल पूछता है | हर प्रोजेक्ट में एक बार | आप, या आपके कहने पर Claude |
| **Not in this project** बटन | इस फ़ोल्डर में चालू करने वाली पट्टी हमेशा के लिए छिपा देता है | उन फ़ोल्डरों के लिए जिन्हें नोटबुक नहीं चाहिए। आप बाद में भी वहाँ `/persialgo:init` टाइप कर सकते हैं | आप |
| `/clear` | नई बातचीत शुरू करता है। नोटबुक बनी रहती है | जब Claude कहे ↻ Good reset point, या जब आप कुछ नया शुरू करें | **सिर्फ़ आप** |
| `/persialgo:improve` | जो गड़बड़ हुआ उसे PersiAlgo सुधारने के सुझावों में बदलता है, या आपका मंज़ूर किया सुझाव लागू करता है | किसी **PersiAlgo proposal** को हाँ कहने के बाद, या कभी-कभार यह देखने के लिए कि क्या गड़बड़ हुई | आप, या आपकी हाँ के बाद Claude |
| `/persialgo:share` | निजता जाँच और आपकी हाँ के बाद, एक सुधार-विचार GitHub पर PersiAlgo प्रोजेक्ट को भेजता है ([विवरण](#2-share-ideas-back)) | जब आप चाहें कि सबका PersiAlgo भी बेहतर हो | आप, या आपकी हाँ के बाद Claude |
| `/persialgo:scout` | वेब पर AI टूल्स में नया क्या है खोजता है और बात करता है कि PersiAlgo उसका कैसे इस्तेमाल कर सकता है। यह सिर्फ़ सुझाता है; कभी कुछ नहीं बदलता | कभी-कभार, मान लीजिए महीने में एक बार | **सिर्फ़ आप**: इसे खुद टाइप करें |
| `/appbuildalgo:build` *क्या बनाना है* | रास्ते में जाँच करते हुए, एक फ़ीचर क़दम-दर-क़दम बनाता है ([ऐड-ऑन](#add-on-appbuildalgo)) | बड़े निर्माण-काम, अगर आपने ऐड-ऑन इंस्टॉल किया है | आप, या आपके कहने पर Claude |

### <a name="whats-in-the-persi-folder"></a>persi फ़ोल्डर में क्या है
| फ़ाइल | यह क्या है | क्या आप इसे बदल सकते हैं? |
|---|---|---|
| `state.md` | एक पेज: प्रोजेक्ट क्या है, अभी क्या हो रहा है, आगे क्या है, खुले सवाल, किन चीज़ों से बचना है। काम आगे बढ़ने के साथ Claude इसे अपडेट करता है | हाँ। अगर कुछ ग़लत है, ठीक कर दें, या Claude को बताएँ |
| `CONTEXT-MAP.md` | Claude के लिए संकेत-चिह्न: "जब हम X की बात करें, Y देखो"। Claude कोई फ़ाइल तभी खोलता है जब उसका संकेत मेल खाए, इसलिए वह हर बार सब कुछ नहीं पढ़ता | हाँ। या कहें *"एक संकेत जोड़ो: जब हम बजट की बात करें, budget.md देखो"* |
| `decisions.md` | फ़ैसलों और उनकी वजहों की डायरी। इसमें सिर्फ़ जोड़ा जाता है | चाहें तो जोड़ें; पुरानी लाइनें दोबारा न लिखें |
| `friction-log.md` | जो चीज़ें गड़बड़ हुईं, जैसे Claude का ग़लत समझना या काम दोबारा करना। PersiAlgo इससे सीखता है | चाहें तो जोड़ें |
| `thread.md` | यहाँ की आपकी सभी बातचीत में से सबसे नए तीन आदान-प्रदान, अपने आप लिखे जाते हैं | छोड़ दें: इसे PersiAlgo लिखता है |
| `log/` | हर आदान-प्रदान की शब्दशः डायरी, हर बातचीत और दिन के लिए एक फ़ाइल | छोड़ दें: इसे PersiAlgo लिखता है |
| `settings.json` | हर बातचीत की शुरुआत में PersiAlgo कितना लोड करता है (`limits`, अक्षरों में, 500 से 30,000), और आपकी दूसरी बातचीत में से क्या लोड करता है (`recentAtStart`: `auto`, `all` या `none`)। ऊँची सीमाओं से हर बातचीत में ज़्यादा टोकन लगते हैं | हाँ। 0.2.2 से पहले शुरू हुए प्रोजेक्ट्स में यह नहीं है: इसे टेम्पलेट से कॉपी करें, या Claude से कहें |
| `PRIVATE.md` | वैकल्पिक। अगर यह मौजूद है, तो PersiAlgo इस प्रोजेक्ट से कुछ भी साझा करने की पेशकश कभी नहीं करता | इसे बनाएँ या हटाएँ |
| `OBSIDIAN.md` | वैकल्पिक। Obsidian संस्करण चालू करता है | इसे बनाएँ या हटाएँ |

### <a name="lite-or-obsidian"></a>Lite या Obsidian?
- **Lite** (डिफ़ॉल्ट): सादी टेक्स्ट फ़ाइलें। ये किसी भी ऐप में खुलती हैं, और GitHub इन्हें अच्छे से दिखाता है।
- **Obsidian**: वही फ़ाइलें, साथ में [Obsidian](https://obsidian.md) नोट्स ऐप के लिए आपके संकेत-चिह्नों का एक माइंड मैप (`persi/map.canvas`)। PersiAlgo हर जवाब के बाद उसे फिर से बनाता है। बदलने के लिए `persi/OBSIDIAN.md` जोड़ें या हटाएँ।

दोनों संस्करण एक ही नोटबुक इस्तेमाल करते हैं, इसलिए हर सुधार दोनों के काम आता है।

### <a name="private-projects"></a>निजी प्रोजेक्ट्स
- PersiAlgo खुद आपकी नोटबुक कहीं नहीं भेजता।
- अगर आपका प्रोजेक्ट git में है और आप उसे कहीं push करते हैं, तो `state.md`, `decisions.md` और नोटबुक के बाकी पेज साथ जाते हैं, क्योंकि वे प्रोजेक्ट का हिस्सा हैं। शब्दशः डायरी (`log/`, `thread.md`) डिफ़ॉल्ट रूप से आपके कंप्यूटर पर ही रहती है।
- किसी प्रोजेक्ट से साझा करने के बारे में कभी नहीं पूछा जाना चाहते? पूछे जाने पर **Never from this project** जवाब दें, या `persi/PRIVATE.md` बनाएँ।

### <a name="add-on-appbuildalgo"></a>ऐड-ऑन: appBuildAlgo
ऐप्स या कोड बनाने के लिए। आप बताते हैं कि आपको क्या चाहिए, और चार सहायक बारी-बारी से काम करते हैं:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 समीक्षक<br/>योजना जाँचता है,<br/>जो साफ़ नहीं वह आपसे पूछता है"] --> B["🔨 निर्माता<br/>उसे बनाता है"]
    B --> V["🧪 परीक्षक<br/>उसे परखता है"]
    V -- "फ़ेल (3 दौर तक)" --> B
    V -- "पास" --> D["📝 लेखक<br/>लिखता है कि क्या किया गया"]
```

जोखिम भरे क़दमों से पहले यह आपसे पूछता है, एक सूची के आधार पर जिसे आप `persi/APPROVALS.md` में नियंत्रित करते हैं। इसके लिए प्रोजेक्ट में PersiAlgo चालू होना चाहिए। उसी marketplace से **appbuildalgo** इंस्टॉल करें, फिर `/appbuildalgo:build` टाइप करें और बताएँ कि आप क्या बनवाना चाहते हैं।

### <a name="turning-it-off"></a>इसे बंद करना
- **एक प्रोजेक्ट में:** `persi` फ़ोल्डर हटा दें या उसका नाम बदल दें। PersiAlgo ने `CLAUDE.md` में नोटबुक की ओर इशारा करने वाली एक लाइन भी जोड़ी थी; आप उसे भी हटा सकते हैं।
- **हर जगह:** **+** → **Plugins** → **Manage plugins** पर क्लिक करें, persialgo ढूँढें और उसे हटाएँ। कुछ भी अनइंस्टॉल करने से पहले ऐप पूछता है **Remove plugin?**। **persialgo** marketplace हटाने से एक ही क़दम में यही होता है, क्योंकि marketplace हटाने से उसके प्लगइन्स भी अनइंस्टॉल हो जाते हैं। टर्मिनल में: `claude plugin uninstall persialgo@persialgo`। <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>अगर कुछ ठीक न लगे
- **Turn on से कुछ नहीं हुआ:** `/persialgo:init` टाइप करें और Enter दबाएँ। PersiAlgo को 0.2.1 या बाद के संस्करण पर अपडेट करने से बटन ठीक हो जाता है।
- **मैसेज बॉक्स के नीचे "PersiAlgo on" वाली लाइन नहीं है:** यह सिर्फ़ उन फ़ोल्डरों में दिखती है जहाँ PersiAlgo चालू है। `/clear` टाइप करें और Claude के अगले जवाब के बाद फिर देखें।
- **PersiAlgo मेरे दूसरे प्रोजेक्ट्स में नहीं दिखता:** शायद यह सिर्फ़ एक प्रोजेक्ट के लिए इंस्टॉल हुआ था। इसे हटाएँ, फिर **Install** या **Install for me** से दोबारा इंस्टॉल करें।
- **लगता है Claude कुछ भूल गया:** पूछें *"persi/state.md में क्या लिखा है?"* अगर Claude फ़ाइल खोले बिना जवाब देता है, तो PersiAlgo काम कर रहा है और पेज बस पुराना है। कहें *"state.md को अपडेट करो कि हम कहाँ हैं"*।
- **अब भी अटके हैं:** Claude से पूछें *"क्या इस बातचीत में PersiAlgo लोड है?"* वह देख सकता है कि PersiAlgo की नोटबुक पहुँची या नहीं।

<p align="right"><a href="#readme-top">↑ ऊपर जाएँ</a></p>

---

## <a name="make-it-yours"></a>इसे अपना बनाएँ

तीन क़दम हैं, और आप किसी पर भी रुक सकते हैं।

### <a name="1-shape-it-as-you-go-no-setup"></a>1. चलते-चलते इसे ढालें (कोई सेटअप नहीं)
- **सुझावों का जवाब दें।** हर **PersiAlgo proposal: … Approve?** किसी ऐसी चीज़ से आता है जो आपके लिए गड़बड़ हुई। अगर आप हाँ कहें, Claude `/persialgo:improve` चलाता है। इंस्टॉल किया गया PersiAlgo हर अपडेट पर बदल दिया जाता है, इसलिए वह खुद को नहीं बदल सकता। इसकी जगह Claude विचार को प्रोजेक्ट को भेजने की पेशकश करता है (क़दम 2)। जब आपके पास अपनी कॉपी हो (क़दम 3), तो एक हाँ सीधे आपकी कॉपी बदल देती है।
- जिन फ़ाइलों पर आप बार-बार लौटते हैं, उनके लिए `CONTEXT-MAP.md` में **संकेत-चिह्न जोड़ें**।
- कभी-कभार **`/persialgo:scout` चलाएँ** ताकि सुन सकें कि AI टूल्स में ऐसा नया क्या है जो मदद कर सके।

### <a name="2-share-ideas-back"></a>2. विचार वापस साझा करें
जब आप कोई सुझाव मंज़ूर करते हैं, PersiAlgo उसे प्रोजेक्ट को एक सार्वजनिक विचार (एक GitHub "issue") के रूप में भेज सकता है जिसे कोई भी पढ़ सकता है। इस तरह हर कॉपी PersiAlgo को बेहतर बनाने में मदद करती है।
- Claude पहले पूछता है, और कुछ भी जाने से पहले सटीक टेक्स्ट दिखाता है। हर हाँ एक विचार के लिए होती है।
- टेक्स्ट समस्या को सिर्फ़ सामान्य शब्दों में बताता है। एक बिल्ट-इन जाँच फ़ाइल पाथ, प्रोजेक्ट और लोगों के नाम, ईमेल पते, लिंक और कुंजियाँ पकड़ती है, और आपसे पूछे जाने से पहले उन्हें हटा देती है।
- भेजते आप खुद हैं: Claude आपको पहले से भरे GitHub पेज का लिंक देता है, और जब तक आप **Submit** न दबाएँ, कुछ नहीं भेजा जाता। आपको एक मुफ़्त GitHub अकाउंट चाहिए। (अगर आप GitHub का कमांड-लाइन टूल इस्तेमाल करते हैं, तो आपकी हाँ के बाद Claude आपके लिए भेज सकता है।)

### <a name="3-get-your-own-copy"></a>3. अपनी कॉपी लें
अपनी कॉपी का मतलब है कि किसी सुझाव पर हाँ कहते ही आपका PersiAlgo तुरंत बदल जाता है, आप तय करते हैं कि क्या शामिल हो, और आप अपना संस्करण दूसरों के साथ साझा कर सकते हैं।

**कॉपी आपके कंप्यूटर पर क्यों, सिर्फ़ GitHub पर क्यों नहीं:** जब आप कोई प्लगइन इंस्टॉल करते हैं, ऐप उसकी अपनी कॉपी रखता है और हर अपडेट पर उसे बदल देता है, इसलिए PersiAlgo उस कॉपी को नहीं बदल सकता। खुद को बेहतर बनाने के लिए PersiAlgo को एक ऐसी कॉपी चाहिए जिसे ऐप सीधे आपके किसी फ़ोल्डर से लोड करे। GitHub पर आपका fork वह जगह है जहाँ उस कॉपी का बैकअप और साझा होता है।

> [!NOTE]
> **लाइसेंस सादे शब्दों में:** आप PersiAlgo इस्तेमाल कर सकते हैं, बदल सकते हैं और साझा कर सकते हैं। अगर आप बदला हुआ संस्करण साझा करें, तो उसे उसी लाइसेंस (AGPL-3.0-or-later) के तहत, उसके सोर्स के साथ साझा करें। अगर आप बदला हुआ संस्करण दूसरों के लिए किसी नेटवर्क पर चलाएँ, जैसे किसी ऑनलाइन सेवा के अंदर, तो उन्हें भी उसका सोर्स दें।

**आपको चाहिए** एक मुफ़्त GitHub अकाउंट।

1. **GitHub पर अपनी कॉपी बनाएँ।** [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) खोलें और **Fork** दबाएँ। अब आपके पास `github.com/YOUR-NAME/persialgo` है।
2. **Claude को सेट करने दें।** किसी भी फ़ोल्डर में Code टैब खोलें और कहें:
   > *मैंने PersiAlgo को github.com/YOUR-NAME/persialgo पर fork किया है। इसे मेरे होम फ़ोल्डर में persialgo नाम के फ़ोल्डर में डाउनलोड करो, और ऐसा सेट करो कि Claude ऐप इंस्टॉल वाले की जगह मेरी कॉपी लोड करे। हर क़दम करने से पहले उसे समझाओ।*

   Claude आपकी कॉपी डाउनलोड करेगा और उसके प्लगइन फ़ोल्डर को `~/.claude/skills/` में लिंक करेगा, जहाँ से ऐप हर नए सेशन में निजी प्लगइन्स उठाता है। वह इंस्टॉल किया हुआ PersiAlgo भी अनइंस्टॉल करेगा: जब तक वह इंस्टॉल है, उसे प्राथमिकता मिलती है और आपकी कॉपी अनदेखी रहती है। <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **जाँचें कि यह काम कर गया।** एक नई बातचीत शुरू करें और पूछें *"PersiAlgo की कौन-सी कॉपी लोड है?"* Claude देख सकता है कि वह किस फ़ोल्डर से लोड हुआ है। आपकी कॉपी में बदलाव आपकी अगली नई बातचीत से लागू होते हैं।

**उसके बाद से:**
- जब आप किसी सुझाव को हाँ कहते हैं, Claude आपकी कॉपी बदलता है और उसे एक ऐसे क़दम के रूप में सहेजता है जिसे आप वापस ले सकें। आपकी अगली बातचीत नया संस्करण इस्तेमाल करती है।
- अपने बदलाव GitHub पर रखने के लिए कहें *"मेरे PersiAlgo बदलाव मेरे fork पर push करो"*।
- मूल प्रोजेक्ट को कोई बदलाव पेश करने के लिए कहें *"उस बदलाव के लिए एक pull request खोलो"*। साझा करने वाले ही निजता नियम लागू होते हैं।
- मूल प्रोजेक्ट से ताज़ा बदलाव लाने के लिए कहें *"kuialek/persialgo से नए बदलाव लाओ और बताओ क्या बदला"*।

<details>
<summary><b>अपना संस्करण दूसरों के साथ साझा करना</b></summary>

वे `YOUR-NAME/persialgo` को marketplace के रूप में जोड़ते हैं और उससे **persialgo** इंस्टॉल करते हैं, बिल्कुल [इंस्टॉल](#1-install-it-once) की तरह। टर्मिनल में यह एक लाइन है: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`।

अगर उनके पास पहले से PersiAlgo है, तो वे पहले **persialgo** marketplace हटाते हैं, जैसे [इसे बंद करना](#turning-it-off) में (या टर्मिनल में `/plugin marketplace remove persialgo`)। आपके marketplace का नाम मूल वाले जैसा ही है, और Claude Code पहले से लिए गए नाम से दूसरा marketplace नहीं जोड़ता। इसे हटाने से PersiAlgo अनइंस्टॉल हो जाता है, पर उनके प्रोजेक्ट्स अपने `persi` फ़ोल्डर रखते हैं, इसलिए उनके नोट्स बने रहते हैं। बाद में मूल पर लौटने के लिए वे `kuialek/persialgo` के साथ यही करते हैं।

हर बदलाव के लिए एक नया संस्करण नंबर चाहिए, वरना जिन्होंने आपका संस्करण इंस्टॉल किया है उन्हें वह नहीं मिलेगा। <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ ऊपर जाएँ</a></p>

---

## <a name="for-developers"></a>डेवलपर्स के लिए

### <a name="layout"></a>ढाँचा
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
यह कैसे काम करता है, और वह ध्रुवतारा जिससे हर बदलाव परखा जाता है: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md)। हर बारी में Claude को क्या बताया जाता है: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md)। वे नियम जिन्हें आत्म-सुधार कभी नहीं छू सकता: [SAFETY.md](../plugins/persialgo/SAFETY.md)।

### <a name="run-from-a-clone"></a>क्लोन से चलाएँ
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` सिर्फ़ एक सेशन के लिए टर्मिनल फ़्लैग है। डेस्कटॉप ऐप में, इसकी जगह प्लगइन फ़ोल्डर को `~/.claude/skills/` में लिंक करें: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`। यह हर नए सेशन में `persialgo@skills-dir` के रूप में लोड होता है, ऐप और टर्मिनल दोनों में। किसी भी तरह, पहले marketplace वाली कॉपी अनइंस्टॉल करें: उसी नाम का इंस्टॉल किया प्लगइन प्राथमिकता लेता है, और दूसरी कॉपी छोड़ दी जाती है। क्लोन में, `/persialgo:improve` मंज़ूर सुझावों को commits में बदलता है, एक CHANGELOG एंट्री और पैच संस्करण बढ़ाने के साथ।

### <a name="tests"></a>टेस्ट
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>रिलीज़ करना
`plugin.json` एक संस्करण तय करता है, जो इंस्टॉल की गई कॉपियों को उससे बाँध देता है: कोई बदलाव उपयोगकर्ताओं तक तभी पहुँचता है जब संस्करण बढ़ता है। थर्ड-पार्टी marketplaces डिफ़ॉल्ट रूप से अपने आप अपडेट नहीं होते, इसलिए उपयोगकर्ता खुद अपडेट करते हैं (ऐप की Plugins स्क्रीन में, या `claude plugin update persialgo@persialgo`), फिर `/reload-plugins` चलाते हैं या रीस्टार्ट करते हैं।

### <a name="project-memory-layout"></a>प्रोजेक्ट मेमोरी का ढाँचा
<details>
<summary><code>persi/</code> की हर फ़ाइल क्या करती है, और कौन-सी git द्वारा अनदेखी की जाती हैं</summary>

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

### <a name="troubleshooting-technical"></a>समस्या निवारण (तकनीकी)
- v0.2 से PersiAlgo, Claude Code के अंदर एक mod के रूप में चलता है और उसे Node.js की ज़रूरत नहीं, इसलिए "node not found" वाली त्रुटि इससे नहीं आ सकती।
- टर्मिनल सेशन में, `/clear` के बाद `/context` दिखाता है कि दोबारा लोड हुई मेमोरी कितनी छोटी है, और `claude --debug` किसी भी विफल PersiAlgo hook को लॉग करता है।

### <a name="translations"></a>अनुवाद
अंग्रेज़ी README ही संदर्भ है। [`i18n/`](./) के अनुवाद उसके हर हिस्से का एक-एक करके पालन करते हैं, और कमांड, फ़ाइल नाम और लिंक ठीक वैसे ही रखते हैं जैसे वहाँ हैं। वे पीछे रह सकते हैं: जब दोनों में अंतर हो, तो अंग्रेज़ी सही मानी जाती है। अपनी भाषा में कोई ग़लती दिखी? एक issue या pull request खोलें।

हर अनुवाद की स्थिति, और उसे जाँचने या अपडेट करने का तरीका: [i18n/README.md](README.md)।

### <a name="contributing"></a>योगदान
[CONTRIBUTING.md](../CONTRIBUTING.md) देखें। योगदान उसी लाइसेंस के तहत आते हैं, हर pull request बताता है कि वह कौन-सी दिक़्क़त ठीक करता है, नए व्यवहार को ध्रुवतारे (जो ज़रूरी है वह कुछ न खोए, जो ज़रूरी नहीं वह कुछ न लोड करे) से परखा जाता है, और कुछ भी उसके ख़िलाफ़ नहीं जा सकता, और issues सार्वजनिक सुझाव-सूची हैं।

## <a name="license"></a>लाइसेंस
AGPL-3.0-or-later (GNU Affero General Public License, संस्करण 3 या उसके बाद का कोई भी संस्करण)। [LICENSE](../LICENSE) देखें। 0.2.2 तक के संस्करण GPL-3.0-or-later के तहत जारी हुए थे, और उसी के तहत रहते हैं।

<p align="right"><a href="#readme-top">↑ ऊपर जाएँ</a></p>
