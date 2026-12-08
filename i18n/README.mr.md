<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude विसरतो. PersiAlgo त्याला एक वही देतो.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Low confidence, needs a native check](https://img.shields.io/badge/translation-low_confidence-c0392b)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · **मराठी** · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!WARNING]
> ⚠️ **कमी खात्री: मातृभाषकाकडून तपासणी आवश्यक.** इतर भाषांच्या तुलनेत या भाषेबद्दल AI ला कमी खात्री होती, त्यामुळे अधिक चुका असू शकतात. महत्त्वाच्या गोष्टींसाठी, मातृभाषकाने हे तपासेपर्यंत इंग्रजी आवृत्तीवरच अवलंबून राहा.
>
> हे इंग्रजी README वरून AI च्या मदतीने भाषांतरित केले आहे. बटणे आणि स्क्रीनवरील संदेश तुम्हाला दिसतील तसेच इंग्रजीत ठेवले आहेत. इंग्रजी आवृत्तीच प्रमाण आहे, आणि ती अधिक नवीन असू शकते. PersiAlgo 0.2.3 साठी अनुवादित.

Claude सोबतची लांब संभाषणे संथ आणि गोंधळलेली होतात, आणि नवीन संभाषण शून्यापासून सुरू होते. PersiAlgo प्रत्येक प्रकल्पासाठी तुमच्या संगणकावरील एका फोल्डरमध्ये एक छोटी वही ठेवतो: तुम्ही कशावर काम करत आहात, तुम्ही काय ठरवले, पुढे काय आहे. प्रत्येक नवीन संभाषण ती वाचूनच सुरू होते. त्यामुळे तुम्हाला हवे तितक्या वेळा नव्याने सुरुवात करता येते, आणि सगळे पुन्हा समजावून सांगावे लागत नाही.

PersiAlgo मधील सर्व काही एका नियमाने चालते: **महत्त्वाचे काहीही गमावू नका, बिनमहत्त्वाचे काहीही लोड करू नका.** Claude वाचत असलेल्या प्रत्येक शब्दाला वेळ आणि टोकन खर्च होतात, आणि तुम्ही पुन्हा समजावण्यात घालवलेल्या प्रत्येक मिनिटालाही. PersiAlgo तुमचे काम एका संभाषणातून पुढच्या संभाषणात अखंड ठेवतो, आणि एकाच वेळी अनेक उघडी असताना ती एकसुरात ठेवतो, आणि त्याच वेळी Claude शक्य तितके कमी वाचतो. ([तो तुमचे काय वाचवतो](#what-it-saves-you))

काय चुकले हेही तो लक्षात घेतो आणि स्वतःला सुधारण्याचे मार्ग सुचवतो. तुमच्या होकाराशिवाय काहीही बदलत नाही.

> [!NOTE]
> आवृत्ती 0.2, अजून चाचणीत आहे. बदल अपेक्षित ठेवा.

**तुम्हाला कुठून सुरुवात करायची आहे?**
- 👀 [फक्त कुतूहल: हे काय आहे?](#what-it-does)
- ⏱️ [मला हे करून पाहायचे आहे (सुमारे 5 मिनिटे)](#try-it-in-5-minutes)
- 🗂️ [मी हे माझ्या प्रकल्पांवर वापरत आहे](#everyday-use)
- 🍴 [मला PersiAlgo ची माझी स्वतःची आवृत्ती हवी आहे](#make-it-yours)
- 🛠️ [मी डेव्हलपर आहे](#for-developers)

---

## <a name="what-it-does"></a>हे काय करते

<table>
<tr>
<th width="50%">PersiAlgo शिवाय</th>
<th width="50%">PersiAlgo सोबत</th>
</tr>
<tr>
<td valign="top">तुम्ही Claude सोबत एखाद्या गोष्टीवर तासभर काम करता. संभाषण लांबते, Claude धागा हरवू लागतो, आणि प्रत्येक उत्तर महाग होत जाते कारण Claude प्रत्येक वेळी संपूर्ण संभाषण पुन्हा वाचतो. तुम्ही नवीन संभाषण सुरू करता, आणि तुम्ही काय करत होता याची Claude ला काहीच कल्पना नसते.</td>
<td valign="top">तुम्ही काम करत असताना, Claude गोष्टी कुठे आहेत याचा एका पानाचा सारांश आणि सोबत निर्णयांची दैनंदिनी ठेवतो. एखादे काम पूर्ण झाले की Claude म्हणतो <b>"↻ Good reset point"</b>. तुम्ही नवीन संभाषण सुरू करता, आणि तुम्ही जिथे थांबला होता तिथूनच Claude पुढे सुरू करतो, कारण तो जुन्या संभाषणाऐवजी वहीपासून सुरुवात करतो.</td>
</tr>
</table>

### <a name="how-it-works"></a>हे कसे काम करते

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 तुम्ही Claude शी गप्पा मारता"] --> B["📓 Claude काम करता करता<br/>वही अद्ययावत ठेवतो"]
    B --> C{"काम पूर्ण झाले, की<br/>संभाषण लांबले?"}
    C -- "अजून नाही" --> A
    C -- "हो" --> D["↻ Good reset point:<br/>तुम्ही /clear टाइप करता"]
    D --> E["✨ नवीन संभाषण वही<br/>आणि तुमच्या शेवटच्या तीन<br/>देवाणघेवाणी वाचते"]
    E --> A
```

### <a name="what-it-saves-you"></a>तो तुमचे काय वाचवतो
- **पुन्हा समजावणे.** नवीन संभाषण वहीपासून सुरू होते, त्यामुळे तुम्हाला प्रकल्प पुन्हा सांगावा लागत नाही, आणि गोष्टी कुठे आहेत हे शोधण्यात Claude आपली पहिली उत्तरे खर्च करत नाही.
- **फुगलेली संभाषणे.** प्रत्येक उत्तरापूर्वी Claude संपूर्ण संभाषण पुन्हा वाचतो, त्यामुळे लांब संभाषण प्रत्येक वेळी जास्त महाग पडते आणि गोंधळते. PersiAlgo तुम्हाला सांगतो कधी नव्याने सुरुवात करायची, आणि तसे करताना महत्त्वाचे काहीही हरवत नाही.
- **कॉम्पॅक्टिंग जे फेकून देते.** संभाषण भरले की Claude Code ते कॉम्पॅक्ट करतो: आधीच्या गोष्टींचा स्वतःचा सारांश लिहितो, आणि तुम्हाला हवे असलेले तपशील गायब होऊ शकतात. PersiAlgo सोबत तुम्ही त्याऐवजी योग्य क्षणी नव्याने सुरुवात करता, आणि पुढे जे जाते ते हेतुपुरस्सर लिहिलेले असते, अशा जागी जिथे तुम्ही ते वाचू आणि दुरुस्त करू शकता. तरीही कॉम्पॅक्टिंग झाले, तर तुमच्या पुढच्या संदेशासोबत Claude वही पुन्हा वाचतो.
- **जास्त वाचणे.** Claude काही छोट्या फाइल्सपासून सुरुवात करतो आणि तुमच्या प्रश्नाला गरज असेल तेव्हाच दुसरे काही उघडतो. तो दैनंदिनी संपूर्ण वाचण्याऐवजी तिच्यात शोधतो.
- **ताळमेळ नसलेली संभाषणे.** एकाच प्रकल्पावर उघडी असलेली अनेक संभाषणे एकच वही वापरतात, ती आळीपाळीने अद्ययावत करतात आणि एकमेकांचे ताजे काम पाहतात, त्यामुळे सर्व एकाच पानावर राहतात.

तो दोन्ही बाजू तोलतो: पुन्हा समजावण्यापासून वाचवत असतील तर काही टोकन खर्च करणे योग्यच, आणि "उगाच असू दे" म्हणून काहीही लोड केले जात नाही.

### <a name="how-is-this-different-from-claudes-own-memory"></a>हे Claude च्या स्वतःच्या मेमरीपेक्षा वेगळे कसे?

Claude ला आधीपासूनच काही गोष्टी आठवतात. PersiAlgo वेगळे काम करतो, आणि इतरांच्या सोबतीने चालतो. तुम्हाला काहीही बंद करायची गरज नाही.

|  | Claude ॲपची मेमरी (Chat) | Claude Code ची स्वतःची मेमरी | PersiAlgo |
|---|---|---|---|
| **कशासाठी** | Claude ॲपमध्ये गप्पा मारण्यासाठी | Claude Code, तुमच्या सर्व प्रकल्पांमध्ये | Claude Code, एका वेळी एक प्रकल्प |
| **काय ठेवते** | तुमच्याबद्दलचे विषय: तुमची भूमिका, तुमच्या आवडी, तुमचे चालू काम | तुम्ही Claude साठी लिहिलेले नियम (CLAUDE.md), आणि तुमच्याबद्दल व तुमच्या प्रकल्पांबद्दल Claude ठेवत असलेल्या नोंदी | हा प्रकल्प आत्ता कुठे आहे, निर्णय आणि त्यांची कारणे, काय चुकले, आणि प्रत्येक देवाणघेवाणीची शब्दशः दैनंदिनी |
| **कुठे ठेवले जाते** | तुमच्या Claude खात्यात | CLAUDE.md तुमच्या प्रकल्पात असते. Claude च्या स्वतःच्या नोंदी तुमच्या होम फोल्डरमधील एका लपवलेल्या फोल्डरमध्ये असतात | तुमच्या प्रकल्पाच्या आत, तुमच्या कामाशेजारी एक `persi` फोल्डर |
| **नवीन संभाषण याने सुरू होते** | तुमच्याबद्दल तिला जे आठवते ते | तुमचे नियम आणि Claude च्या नोंदी | प्रकल्पाची सध्याची स्थिती, आणि तुमच्या शेवटच्या तीन देवाणघेवाणी |
| **नव्याने कधी सुरुवात करायची ते सांगते** | ❌ नाही | ❌ नाही | ✅ हो |
| **स्वतःला सुधारते** | ❌ नाही | ❌ नाही | ✅ तो स्वतःत बदल सुचवतो, आणि तुम्ही प्रत्येकाला मंजुरी देता |

थोडक्यात: Claude ची मेमरी **तुमच्याबद्दल** आहे. PersiAlgo **प्रकल्पाबद्दल** आहे: तो आज कुठे आहे, काय ठरले आणि पुढे काय आहे.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>आणि इतर मेमरी टूल्सपेक्षा हे वेगळे कसे?

AI सहाय्यकांना मेमरी देण्याचे अनेक मार्ग लोकांनी शोधले आहेत. बहुतेक चार प्रकारांपैकी एकात बसतात.

<details>
<summary><b>चारही प्रकारांची तुलना करा</b></summary>

| प्रकार | उदाहरणे | हे कसे काम करते | PersiAlgo शी तुलना |
|---|---|---|---|
| **तुम्ही लिहिलेल्या नियमांच्या फाइल्स** | CLAUDE.md, AGENTS.md, Cursor चे नियम | सूचनांची एक टेक्स्ट फाइल जी सहाय्यक सुरुवातीला वाचतो | "always reply in British English" सारख्या कायमच्या नियमांसाठी उत्तम. पण तुम्ही स्वतः पुन्हा लिहिल्याशिवाय तुमचे काम कुठवर आले याचा माग ते ठेवत नाही. PersiAlgo CLAUDE.md मध्ये एक ओळ जोडतो आणि बदलणारा भाग `persi` मध्ये ठेवतो |
| **तुम्ही अद्ययावत करायला सांगता त्या वहीच्या फाइल्स** | Cline ची Memory Bank | मूठभर टेक्स्ट फाइल्स. त्या ताज्या करायच्या असतील तेव्हा तुम्ही "update memory bank" म्हणता | PersiAlgo चा सर्वात जवळचा नातेवाईक: तुम्ही वाचू शकता अशा साध्या फाइल्स. फरक हा: PersiAlgo न सांगता काम करता करता आपली वही अद्ययावत करतो, दैनंदिनी स्वतःच लिहितो, आणि नव्याने कधी सुरुवात करायची ते सांगतो |
| **सहाय्यक स्वतःहून ठेवतो त्या नोंदी** | Claude Code ची ऑटो मेमरी | काय जतन करायचे ते सहाय्यक ठरवतो, तुमच्या प्रकल्पाबाहेरील एका लपवलेल्या फोल्डरमध्ये | काहीच देखभाल नाही, पण नजरेआड. PersiAlgo ची वही प्रकल्पातच असते, जिथे तुम्ही ती पाहू, संपादित करू आणि सोबत नेऊ शकता |
| **मेमरी डेटाबेस** | claude-mem प्लगइन. ॲप्स बनवणाऱ्या डेव्हलपर्ससाठी: Mem0, Zep, Letta | जे घडते ते डेटाबेसमध्ये नोंदवते आणि नंतर संबंधित तुकडे परत आणते | शक्तिशाली आणि आपोआप चालणारे, पण तुम्ही ते सहज उघडून एखादी ओळ दुरुस्त करू शकत नाही, आणि काहींना पार्श्वभूमीत चालणारे अतिरिक्त सॉफ्टवेअर लागते. PersiAlgo म्हणजे फक्त साध्या टेक्स्ट फाइल्स, बाकी काही नाही |

</details>

PersiAlgo ला वेगळे ठरवते ते हे संयोजन: तुम्ही वाचू शकता अशी वही, तुमच्यासाठी अद्ययावत ठेवलेली, फक्त संबंधित तेच लोड करणारी, नव्याने कधी सुरुवात करायची ते सांगणारी, आणि तुमच्या मंजुरीने सुधारत जाणारी.

**मी हे इतरांसोबत वापरू शकतो का?** नियमांच्या फाइल्स आणि Claude ची स्वतःची मेमरी: हो, PersiAlgo त्यांच्या सोबतीने चालण्यासाठीच बनवला आहे. तो Claude ला प्रकल्पाच्या नोंदी `persi` मध्ये आणि तुमच्याबद्दलची तथ्ये Claude च्या स्वतःच्या मेमरीत ठेवायला सांगतो, त्यामुळे काहीही दोनदा जतन होत नाही. दुसरे मेमरी प्लगइनही शक्य आहे, पण मग प्रत्येक संभाषणाच्या सुरुवातीला दोन प्रणाली नोंदी लोड करतात, म्हणजे Claude साठी जास्त वाचन आणि कदाचित एकच नोंद दोन ठिकाणी. एका वेळी एकच वापरून पहा. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>हे सुरक्षित आहे का? याचा खर्च किती?
- 🔒 **तुमची वही तुमच्या संगणकावरच राहते.** त्या तुमच्या प्रकल्प फोल्डरमधील साध्या टेक्स्ट फाइल्स आहेत. उघडा, वाचा, संपादित करा.
- 📵 **PersiAlgo स्वतःहून कधीही काहीही कुठेही पाठवत नाही.** तुमच्या संगणकाबाहेर जाऊ शकते ती फक्त तुम्ही शेअर करायचे ठरवलेली सुधारणेची कल्पना. तुम्हाला आधी नेमका मजकूर दिसतो, आणि तुमच्या होकाराशिवाय काहीही जात नाही.
- 🆓 **हे मोफत आणि ओपन सोर्स आहे** (AGPL परवाना). तुम्हाला Claude Code लागतो, जो Claude च्या सशुल्क योजनांसोबत (Pro आणि त्याहून वरच्या) येतो. मोफत योजनेत तो नाही.
- 🪶 **हे हलके आहे.** प्रत्येक संभाषणाच्या सुरुवातीला Claude वहीतील जास्तीत जास्त 10,000 अक्षरे वाचतो, सुमारे तीन पाने. दैनंदिनी ठेवायला काहीच खर्च येत नाही, कारण PersiAlgo ती Claude ला न सांगता लिहितो.
- ↩️ **हे परत काढणे सोपे आहे.** `persi` फोल्डर हटवा आणि प्रकल्प पूर्ववत होतो.

<p align="right"><a href="#readme-top">↑ वर परत जा</a></p>

---

## <a name="try-it-in-5-minutes"></a>5 मिनिटांत करून पहा

### <a name="what-you-need"></a>तुम्हाला काय लागेल
- Mac किंवा Windows साठी **Claude डेस्कटॉप ॲप** ([डाउनलोड](https://claude.com/download)), साइन इन केलेले.
- एक **सशुल्क Claude योजना** (Pro किंवा त्याहून वरची). Claude Code मोफत योजनेचा भाग नाही.
- त्या ॲपमधील **Code** टॅब. तोच Claude Code: तुमच्या संगणकावरील एका फोल्डरमधील फाइल्ससोबत काम करणारा Claude चा भाग.

> [!NOTE]
> **फक्त Claude Code मध्ये.** PersiAlgo हे Claude Code प्लगइन आहे, त्यामुळे ते Claude डेस्कटॉप ॲपच्या Code टॅबमध्ये आणि टर्मिनलमधील Claude Code मध्ये चालते. ॲपच्या Chat मध्ये किंवा claude.ai वर ते चालत नाही, कारण तिथे Claude Code प्लगइन्स चालत नाहीत.

### <a name="1-install-it-once"></a>1. इन्स्टॉल करा (एकदाच)
1. Code टॅबमध्ये, संदेश बॉक्सशेजारील **+** वर क्लिक करा, मग **Plugins** वर.
2. **Add marketplace** निवडा आणि `kuialek/persialgo` टाइप करा. (marketplace म्हणजे प्लगइन्सची यादी; या यादीत PersiAlgo आहे.)
3. **persialgo** प्लगइन इन्स्टॉल करा.

> [!IMPORTANT]
> **ते स्वतःसाठी इन्स्टॉल करा.** थेट **Install** दाबा, किंवा त्याच्या मेनूमधून **Install for me** निवडा, म्हणजे PersiAlgo तुमच्या सर्व प्रकल्पांमध्ये असेल. उरलेले दोन पर्याय, **Install for project (shared)** आणि **Install for project (personal)**, PersiAlgo फक्त एका फोल्डरमध्ये ठेवतात, आणि चालू करण्याची पट्टी इतर कुठेही दिसत नाही.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

दुसरे प्लगइन, **appbuildalgo**, सध्या वगळू शकता ([ते काय आहे](#add-on-appbuildalgo)).

<details><summary>टर्मिनलमध्ये Claude Code वापरता?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. सरावाचा प्रकल्प बनवा
प्रकल्प म्हणजे फक्त एक फोल्डर. एक रिकामे फोल्डर बनवा, उदाहरणार्थ तुमच्या Documents मध्ये `trip-planner`. मग Code टॅबमध्ये नवीन सत्र सुरू करा: एन्व्हायर्नमेंट सिलेक्टरशेजारील प्रकल्प फोल्डर कंट्रोलवर क्लिक करा, आणि तुमचे फोल्डर निवडा. (ॲपमध्ये तिथेच निवडा. टर्मिनलमध्ये फोल्डरचा पाथ टाइप केल्याने ते उघडत नाही.) Documents नव्हे, तर `trip-planner` स्वतः निवडा: [हे का महत्त्वाचे आहे](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>3. PersiAlgo चालू करा
संदेश बॉक्सच्या वरच्या पट्टीत लिहिलेले असते **PersiAlgo isn't on in this project**. **Turn on** दाबा.

> [!TIP]
> **काहीच घडले नाही तर:** `/persialgo:init` टाइप करा आणि Enter दाबा. (आवृत्ती 0.2.0 मध्ये असे होत होते, 0.2.1 मध्ये दुरुस्त केले आहे.)

तुम्हाला **Lite** आवृत्ती हवी की **Obsidian**, असे Claude विचारतो. Lite म्हणा ([फरक काय?](#lite-or-obsidian)). मग तो जास्तीत जास्त तीन छोटे प्रश्न विचारतो: प्रकल्प काय आहे, तुम्ही आत्ता काय करत आहात, आणि त्याने कधीच करू नये असे काही आहे का. प्रत्येकासाठी एक वाक्य पुरेसे आहे.

### <a name="4-watch-it-remember"></a>4. त्याला आठवताना पहा
1. Claude ला काहीतरी सांगा, उदाहरणार्थ: *"मी मे महिन्यात लिस्बनमध्ये चार दिवसांची योजना आखत आहे. बजेट €800. मला संग्रहालये आवडत नाहीत."* थोडा वेळ त्यावर गप्पा मारा.
2. `/clear` टाइप करा आणि Enter दाबा. यामुळे नवीन संभाषण सुरू होते: जुने संभाषण Claude च्या नजरेतून जाते.
3. विचारा: *"आपण कुठे होतो?"*

Claude वहीतून उत्तर देतो: लिस्बन, मे, €800, संग्रहालये नाहीत. हेच PersiAlgo चे काम. 🎉

### <a name="what-youll-see"></a>तुम्हाला काय दिसेल

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| कुठे | काय लिहिलेले असते | त्याचा अर्थ |
|---|---|---|
| संदेश बॉक्सच्या वर | **PersiAlgo isn't on in this project**, दोन बटणांसह: **Turn on** आणि **Not in this project** | PersiAlgo इन्स्टॉल झाला आहे पण या फोल्डरमध्ये अजून चालू नाही |
| संदेश बॉक्सच्या वर, तुमच्या पहिल्या संदेशापूर्वी | **PersiAlgo · 2 recent conversations here. Load at start:**, सोबत **Standard**, **All recent** आणि **None** | या प्रकल्पात तुमची इतर संभाषणे आहेत. Standard त्यांची छोटी यादी लोड करतो (आणि `/clear` नंतर, तुम्ही साफ केलेल्या संभाषणाचा शेवट); All recent त्यांच्या सर्वात नवीन देवाणघेवाणी लोड करतो; None काहीच लोड करत नाही. दुर्लक्ष केल्यास Standard लागू होतो |
| संदेश बॉक्सच्या खाली | **PersiAlgo on · 3 since reset · 18% full** | तो चालू आहे. पहिली संख्या तुम्ही शेवटच्या वेळी नव्याने सुरुवात केल्यापासूनच्या देवाणघेवाणी मोजते; दुसरी सांगते हे संभाषण किती भरले आहे |
| उत्तराच्या शेवटी | **↻ Good reset point: type /clear.** | नवीन संभाषण सुरू करण्याची चांगली वेळ |
| उत्तराच्या शेवटी | **PersiAlgo proposal: … Approve?** | PersiAlgo स्वतः सुधारण्याची Claude कडे एक कल्पना आहे. हो किंवा नाही म्हणा |
| तुमच्या प्रकल्प फोल्डरमध्ये | एक नवीन **persi** फोल्डर | वही ([आत काय आहे](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ वर परत जा</a></p>

---

## <a name="everyday-use"></a>रोजचा वापर

### <a name="the-rhythm"></a>लय
1. Code टॅबमध्ये **तुमच्या प्रकल्पाचे फोल्डर उघडा** आणि नेहमीप्रमाणे गप्पा मारा.
2. **Claude ↻ Good reset point म्हणतो तेव्हा `/clear` टाइप करा.** एखादे काम पूर्ण झाल्यावर, तुम्ही विषय बदलल्यावर, किंवा संभाषण लांबल्यावर Claude असे म्हणतो (12 देवाणघेवाणींनंतर, किंवा संभाषण अर्धे भरल्यावर PersiAlgo त्याला आठवण करून देतो). महत्त्वाचे काहीही हरवत नाही.
3. **कधीही परत या,** उद्या किंवा पुढच्या महिन्यात, आणि विचारा *"आपण कुठे होतो?"*

प्रत्येक प्रकल्पासाठी एक फोल्डर ठेवा. प्रत्येकाला स्वतःची वही मिळते.

### <a name="open-the-projects-own-folder"></a>प्रकल्पाचे स्वतःचे फोल्डर उघडा
तुमचे सत्र ज्या फोल्डरसह उघडले त्या फोल्डरमध्ये PersiAlgo काम करतो, आणि वही (`persi`) त्याच्या आतच ठेवतो. म्हणून नेहमी प्रकल्पाचे स्वतःचे फोल्डर उघडा, उदाहरणार्थ `~/Documents/trip-planner`:

```
~/Documents/              ✗ वरचे फोल्डर नाही
└── trip-planner/         ✓ हे उघडा
    ├── persi/            ← वही इथे राहते
    └── photos/           ✗ आतले फोल्डरही नाही
```

- **वरचे फोल्डर नाही** (`~/Documents`). PersiAlgo Documents मधील सगळ्यासाठी एकच वही ठेवेल, तुमचे प्रकल्प एकत्र मिसळेल, आणि `trip-planner` मधील वही त्याला दिसणार नाही.
- **आतले फोल्डरही नाही** (`~/Documents/trip-planner/photos`). PersiAlgo `photos` मध्ये वही शोधतो, ती मिळत नाही, आणि तिथेच चालू होण्याची ऑफर देतो, ज्यामुळे दुसरी वही सुरू होईल. जिथे तो चालू आहे हे तुम्हाला माहीत आहे अशा फोल्डरमध्ये **PersiAlgo isn't on in this project** दिसले, तर बहुधा तुम्ही चुकीचे फोल्डर उघडले आहे.

एकाच प्रकल्पात एकाच वेळी अनेक संभाषणे उघडी ठेवता येतात. प्रत्येक आपली दैनंदिनी आणि मोजणी ठेवते, आणि वही सगळी मिळून वापरतात: ती आळीपाळीने `state.md` बदलतात, आणि दुसऱ्या संभाषणाने ती बदलली की Claude ला कळवले जाते.

### <a name="commands"></a>कमांड्स
या लक्षात ठेवायची गरज नाही. `/clear` आणि `/persialgo:scout` सोडून, तुम्ही साध्या शब्दांतही सांगू शकता, जसे *"इथे PersiAlgo चालू कर"* किंवा *"ती कल्पना PersiAlgo प्रकल्पाला पाठव"*.

| हे टाइप करा | हे काय करते | कधी वापरावे | कोण सुरू करू शकतो |
|---|---|---|---|
| **Turn on** बटण, किंवा `/persialgo:init` | या फोल्डरमध्ये `persi` वही तयार करतो आणि ती भरण्यासाठी काही प्रश्न विचारतो | प्रत्येक प्रकल्पासाठी एकदा | तुम्ही, किंवा तुम्ही सांगितल्यावर Claude |
| **Not in this project** बटण | या फोल्डरमधील चालू करण्याची पट्टी कायमची लपवतो | ज्या फोल्डर्सना वहीची गरज नाही त्यांच्यासाठी. नंतरही तिथे `/persialgo:init` टाइप करता येते | तुम्ही |
| `/clear` | नवीन संभाषण सुरू करतो. वही तशीच राहते | Claude ↻ Good reset point म्हणतो तेव्हा, किंवा तुम्ही नवीन कामाकडे वळता तेव्हा | **फक्त तुम्ही** |
| `/persialgo:improve` | जे चुकले त्याचे PersiAlgo सुधारण्याच्या सूचनांमध्ये रूपांतर करतो, किंवा तुम्ही मंजूर केलेली सूचना अमलात आणतो | एखाद्या **PersiAlgo proposal** ला तुम्ही हो म्हटल्यानंतर, किंवा अधूनमधून काय चुकले याचा आढावा घेण्यासाठी | तुम्ही, किंवा तुम्ही हो म्हटल्यावर Claude |
| `/persialgo:share` | गोपनीयता तपासणी आणि तुमच्या होकारानंतर, सुधारणेची एक कल्पना GitHub वरील PersiAlgo प्रकल्पाला पाठवतो ([तपशील](#2-share-ideas-back)) | सगळ्यांचा PersiAlgo सुधारावा असे तुम्हाला वाटते तेव्हा | तुम्ही, किंवा तुम्ही हो म्हटल्यावर Claude |
| `/persialgo:scout` | AI टूल्समध्ये नवीन काय आहे ते वेबवर शोधतो आणि PersiAlgo त्याचा कसा उपयोग करू शकतो यावर तुमच्याशी चर्चा करतो. तो फक्त सुचवतो; कधीच काहीही बदलत नाही | अधूनमधून, समजा महिन्यातून एकदा | **फक्त तुम्ही**: स्वतः टाइप करा |
| `/appbuildalgo:build` *काय बनवायचे* | वाटेत तपासण्या करत, एखादे फीचर टप्प्याटप्प्याने बनवतो ([ॲड-ऑन](#add-on-appbuildalgo)) | मोठी बांधकामाची कामे, तुम्ही ॲड-ऑन इन्स्टॉल केले असल्यास | तुम्ही, किंवा तुम्ही सांगितल्यावर Claude |

### <a name="whats-in-the-persi-folder"></a>persi फोल्डरमध्ये काय आहे
| फाइल | ती काय आहे | तुम्ही ती संपादित करू शकता का? |
|---|---|---|
| `state.md` | एक पान: प्रकल्प काय आहे, आत्ता काय चालू आहे, पुढे काय, उघडे प्रश्न, टाळायच्या गोष्टी. काम पुढे सरकेल तसे Claude ते अद्ययावत करतो | हो. काही चुकीचे असल्यास दुरुस्त करा, किंवा Claude ला सांगा |
| `CONTEXT-MAP.md` | Claude साठी दिशादर्शक पाट्या: "आपण X बद्दल बोलू तेव्हा Y बघ". पाटी जुळली तरच Claude फाइल उघडतो, त्यामुळे तो प्रत्येक वेळी सगळे वाचत नाही | हो. किंवा म्हणा *"एक पाटी जोड: आपण बजेटबद्दल बोलू तेव्हा budget.md बघ"* |
| `decisions.md` | निर्णय आणि ते का घेतले याची दैनंदिनी. यात फक्त भर घातली जाते | हवे तर भर घाला; जुन्या ओळी पुन्हा लिहू नका |
| `friction-log.md` | ज्या गोष्टी चुकल्या, जसे Claude ने चुकीचे समजणे किंवा काम पुन्हा करणे. PersiAlgo यातून शिकतो | हवे तर भर घाला |
| `thread.md` | इथल्या तुमच्या सर्व संभाषणांमधील सर्वात नवीन तीन देवाणघेवाणी, आपोआप लिहिल्या जातात | राहू द्या: PersiAlgo ते लिहितो |
| `log/` | प्रत्येक देवाणघेवाणीची शब्दशः दैनंदिनी, प्रत्येक संभाषणासाठी आणि प्रत्येक दिवसासाठी एक फाइल | राहू द्या: PersiAlgo ते लिहितो |
| `settings.json` | प्रत्येक संभाषणाच्या सुरुवातीला PersiAlgo किती लोड करतो (`limits`, अक्षरांमध्ये, 500 ते 30,000), आणि तुमच्या इतर संभाषणांमधून काय लोड करतो (`recentAtStart`: `auto`, `all` किंवा `none`). जास्त मर्यादांमुळे प्रत्येक संभाषणात जास्त टोकन लागतात | हो. 0.2.2 पूर्वी सुरू झालेल्या प्रकल्पांमध्ये हे नसते: टेम्पलेटमधून कॉपी करा, किंवा Claude ला सांगा |
| `PRIVATE.md` | ऐच्छिक. ही असल्यास, PersiAlgo या प्रकल्पातून काहीही शेअर करण्याची ऑफर कधीच देत नाही | ती तयार करा किंवा हटवा |
| `OBSIDIAN.md` | ऐच्छिक. Obsidian आवृत्ती चालू करते | ती तयार करा किंवा हटवा |

### <a name="lite-or-obsidian"></a>Lite की Obsidian?
- **Lite** (डीफॉल्ट): साध्या टेक्स्ट फाइल्स. त्या कोणत्याही ॲपमध्ये उघडतात, आणि GitHub त्या छान दाखवतो.
- **Obsidian**: त्याच फाइल्स, आणि सोबत [Obsidian](https://obsidian.md) नोट्स ॲपसाठी तुमच्या दिशादर्शक पाट्यांचा माइंड मॅप (`persi/map.canvas`). प्रत्येक उत्तरानंतर PersiAlgo तो पुन्हा काढतो. बदलण्यासाठी `persi/OBSIDIAN.md` जोडा किंवा हटवा.

दोन्ही आवृत्त्या एकच वही वापरतात, त्यामुळे प्रत्येक सुधारणा दोघांनाही उपयोगी पडते.

### <a name="private-projects"></a>खाजगी प्रकल्प
- PersiAlgo स्वतः तुमची वही कधीही कुठेही पाठवत नाही.
- तुमचा प्रकल्प git मध्ये असेल आणि तुम्ही तो कुठे push केला, तर `state.md`, `decisions.md` आणि वहीची इतर पाने त्यासोबत जातात, कारण ती प्रकल्पाचा भाग आहेत. शब्दशः दैनंदिनी (`log/`, `thread.md`) डीफॉल्टनुसार तुमच्या संगणकावरच राहते.
- एखाद्या प्रकल्पातून शेअर करण्याबद्दल कधीच विचारले जाऊ नये असे वाटते? विचारल्यावर **Never from this project** असे उत्तर द्या, किंवा `persi/PRIVATE.md` तयार करा.

### <a name="add-on-appbuildalgo"></a>ॲड-ऑन: appBuildAlgo
ॲप्स किंवा कोड बनवण्यासाठी. तुम्हाला काय हवे ते तुम्ही सांगता, आणि चार मदतनीस आळीपाळीने काम करतात:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 टीकाकार<br/>योजना तपासतो,<br/>अस्पष्ट असेल ते तुम्हाला विचारतो"] --> B["🔨 बिल्डर<br/>ते बनवतो"]
    B --> V["🧪 पडताळणारा<br/>ते तपासतो"]
    V -- "अपयशी (जास्तीत जास्त 3 फेऱ्या)" --> B
    V -- "यशस्वी" --> D["📝 नोंदकार<br/>काय केले ते लिहितो"]
```

धोकादायक पायऱ्यांपूर्वी तो तुम्हाला विचारतो, `persi/APPROVALS.md` मधील तुम्ही नियंत्रित करता त्या यादीच्या आधारे. त्यासाठी प्रकल्पात PersiAlgo चालू असणे आवश्यक आहे. त्याच marketplace मधून **appbuildalgo** इन्स्टॉल करा, मग `/appbuildalgo:build` टाइप करा आणि काय बनवायचे ते सांगा.

### <a name="turning-it-off"></a>ते बंद करणे
- **एका प्रकल्पात:** `persi` फोल्डर हटवा किंवा त्याचे नाव बदला. PersiAlgo ने `CLAUDE.md` मध्ये वहीकडे निर्देश करणारी एक ओळही जोडली आहे; ती ओळही तुम्ही हटवू शकता.
- **सगळीकडे:** **+** → **Plugins** → **Manage plugins** वर क्लिक करा, persialgo शोधा आणि काढून टाका. काहीही अनइन्स्टॉल करण्यापूर्वी ॲप **Remove plugin?** असे विचारते. **persialgo** marketplace काढून टाकल्याने एकाच पायरीत तेच होते, कारण marketplace काढल्याने त्याचे प्लगइन्सही अनइन्स्टॉल होतात. टर्मिनलमध्ये: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>काही बरोबर वाटत नसेल तर
- **Turn on ने काहीच केले नाही:** `/persialgo:init` टाइप करा आणि Enter दाबा. PersiAlgo 0.2.1 किंवा त्यानंतरच्या आवृत्तीवर अपडेट केल्याने बटण दुरुस्त होते.
- **संदेश बॉक्सखाली "PersiAlgo on" ओळ नाही:** ती फक्त PersiAlgo चालू असलेल्या फोल्डर्समध्येच दिसते. `/clear` टाइप करा आणि Claude च्या पुढच्या उत्तरानंतर पुन्हा पहा.
- **माझ्या इतर प्रकल्पांमध्ये PersiAlgo दिसत नाही:** बहुधा तो फक्त एका प्रकल्पासाठी इन्स्टॉल झाला आहे. तो काढून टाका, मग **Install** किंवा **Install for me** ने पुन्हा इन्स्टॉल करा.
- **Claude काहीतरी विसरला आहे असे वाटते:** विचारा *"persi/state.md मध्ये काय लिहिले आहे?"* फाइल न उघडता Claude ने उत्तर दिले, तर PersiAlgo काम करत आहे आणि ते पान फक्त जुने झाले आहे. म्हणा *"आपण कुठे आहोत त्यानुसार state.md अद्ययावत कर"*.
- **अजूनही अडकलात?** Claude ला विचारा *"या संभाषणात PersiAlgo लोड झाला आहे का?"* PersiAlgo ची वही पोहोचली की नाही हे तो पाहू शकतो.

<p align="right"><a href="#readme-top">↑ वर परत जा</a></p>

---

## <a name="make-it-yours"></a>ते तुमचे बनवा

तीन पायऱ्या आहेत, आणि तुम्ही कोणत्याही पायरीवर थांबू शकता.

### <a name="1-shape-it-as-you-go-no-setup"></a>1. वापरता वापरता त्याला आकार द्या (सेटअप नाही)
- **प्रस्तावांना उत्तर द्या.** प्रत्येक **PersiAlgo proposal: … Approve?** तुमच्यासोबत चुकलेल्या कशातून तरी येतो. तुम्ही हो म्हटले, तर Claude `/persialgo:improve` चालवतो. इन्स्टॉल केलेला PersiAlgo प्रत्येक अपडेटला बदलला जातो, त्यामुळे तो स्वतःला बदलू शकत नाही. त्याऐवजी, Claude ती कल्पना प्रकल्पाला पाठवण्याची ऑफर देतो (पायरी 2). तुमची स्वतःची प्रत आली की (पायरी 3), एक हो थेट तुमची प्रत बदलतो.
- ज्या फाइल्सकडे तुम्ही वारंवार परत जाता त्यांच्यासाठी `CONTEXT-MAP.md` मध्ये **दिशादर्शक पाट्या जोडा**.
- उपयोगी पडू शकेल असे AI टूल्समध्ये नवीन काय आहे ते ऐकण्यासाठी अधूनमधून **`/persialgo:scout` चालवा**.

### <a name="2-share-ideas-back"></a>2. कल्पना परत शेअर करा
तुम्ही एखादा प्रस्ताव मंजूर करता तेव्हा, PersiAlgo तो कोणीही वाचू शकेल अशा सार्वजनिक कल्पनेच्या (GitHub "issue") रूपात प्रकल्पाला पाठवू शकतो. अशा प्रकारे प्रत्येक प्रत PersiAlgo सुधारण्यास मदत करते.
- Claude आधी विचारतो, आणि काहीही जाण्यापूर्वी नेमका मजकूर दाखवतो. प्रत्येक हो फक्त एका कल्पनेसाठी असतो.
- मजकूर समस्या फक्त सर्वसाधारण शब्दांत मांडतो. अंगभूत तपासणी फाइल पाथ, प्रकल्पांची व लोकांची नावे, ईमेल पत्ते, लिंक्स आणि कीज पकडते, आणि तुम्हाला विचारण्यापूर्वीच त्या काढून टाकल्या जातात.
- पाठवता ते तुम्हीच: Claude तुम्हाला आधीच भरलेल्या GitHub पानाची लिंक देतो, आणि तुम्ही **Submit** दाबेपर्यंत काहीही पाठवले जात नाही. तुम्हाला मोफत GitHub खाते लागते. (तुम्ही GitHub चे कमांड-लाइन टूल वापरत असाल, तर तुमच्या होकारानंतर Claude तुमच्या वतीने ते पाठवू शकतो.)

### <a name="3-get-your-own-copy"></a>3. स्वतःची प्रत मिळवा
स्वतःची प्रत म्हणजे प्रस्तावाला हो म्हटल्यावर तुमचा PersiAlgo लगेच बदलतो, त्यात काय जायचे ते तुम्ही ठरवता, आणि तुमची आवृत्ती इतरांसोबत शेअर करू शकता.

**प्रत फक्त GitHub वर नव्हे, तर तुमच्या संगणकावर का:** तुम्ही प्लगइन इन्स्टॉल करता तेव्हा, ॲप स्वतःची प्रत ठेवते आणि प्रत्येक अपडेटला ती बदलते, त्यामुळे PersiAlgo ती प्रत बदलू शकत नाही. स्वतःला सुधारण्यासाठी PersiAlgo ला अशी प्रत हवी जी ॲप थेट तुमच्या फोल्डरमधून लोड करते. GitHub वरील तुमचा fork म्हणजे ती प्रत जिथे बॅकअप होते आणि शेअर होते ती जागा.

> [!NOTE]
> **परवाना सोप्या शब्दांत:** तुम्ही PersiAlgo वापरू शकता, बदलू शकता आणि शेअर करू शकता. बदललेली आवृत्ती शेअर केली, तर ती त्याच परवान्याखाली (AGPL-3.0-or-later), तिच्या सोर्ससह शेअर करा. बदललेली आवृत्ती इतर लोकांसाठी नेटवर्कवर चालवली, उदाहरणार्थ एखाद्या ऑनलाइन सेवेत, तर त्यांनाही तिचा सोर्स उपलब्ध करून द्या.

तुम्हाला मोफत GitHub खाते **लागेल**.

1. **GitHub वर तुमची प्रत बनवा.** [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) उघडा आणि **Fork** दाबा. आता तुमच्याकडे `github.com/YOUR-NAME/persialgo` आहे.
2. **Claude ला ते सेट करू द्या.** कोणत्याही फोल्डरमध्ये Code टॅब उघडा आणि म्हणा:
   > *मी PersiAlgo चा github.com/YOUR-NAME/persialgo वर fork केला आहे. तो माझ्या होम फोल्डरमधील persialgo नावाच्या फोल्डरमध्ये डाउनलोड कर, आणि इन्स्टॉल केलेल्याऐवजी Claude ॲपने माझी प्रत लोड करावी अशी व्यवस्था कर. प्रत्येक पायरी करण्यापूर्वी ती समजावून सांग.*

   Claude तुमची प्रत डाउनलोड करेल आणि तिचे प्लगइन फोल्डर `~/.claude/skills/` मध्ये लिंक करेल, जिथून ॲप प्रत्येक नवीन सत्रात वैयक्तिक प्लगइन्स घेते. तो इन्स्टॉल केलेला PersiAlgo सुद्धा अनइन्स्टॉल करेल: तो इन्स्टॉल असेपर्यंत त्यालाच प्राधान्य मिळते आणि तुमच्या प्रतीकडे दुर्लक्ष होते. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **ते चालले का ते तपासा.** नवीन संभाषण सुरू करा आणि विचारा *"PersiAlgo ची कोणती प्रत लोड झाली आहे?"* तो कोणत्या फोल्डरमधून लोड झाला ते Claude पाहू शकतो. तुमच्या प्रतीतील बदल तुमच्या पुढच्या नवीन संभाषणापासून लागू होतात.

**तेव्हापासून:**
- तुम्ही प्रस्तावाला हो म्हणता तेव्हा, Claude तुमची प्रत बदलतो आणि ती परत घेता येईल अशी पायरी म्हणून जतन करतो. तुमचे पुढचे संभाषण नवीन आवृत्ती वापरते.
- तुमचे बदल GitHub वर ठेवण्यासाठी म्हणा *"माझे PersiAlgo बदल माझ्या fork वर push कर"*.
- मूळ प्रकल्पाला एखादा बदल सुचवण्यासाठी म्हणा *"त्या बदलासाठी एक pull request उघड"*. शेअरिंगचेच गोपनीयता नियम लागू होतात.
- मूळ प्रकल्पातील ताजे बदल आणण्यासाठी म्हणा *"kuialek/persialgo मधील ताजे बदल आण आणि काय बदलले ते सांग"*.

<details>
<summary><b>तुमची आवृत्ती इतरांसोबत शेअर करणे</b></summary>

ते `YOUR-NAME/persialgo` हे marketplace म्हणून जोडतात आणि त्यातून **persialgo** इन्स्टॉल करतात, अगदी [इन्स्टॉल करा](#1-install-it-once) प्रमाणे. टर्मिनलमध्ये ती एक ओळ आहे: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

त्यांच्याकडे आधीच PersiAlgo असेल, तर ते आधी **persialgo** marketplace काढून टाकतात, [ते बंद करणे](#turning-it-off) प्रमाणे (किंवा टर्मिनलमध्ये `/plugin marketplace remove persialgo`). तुमच्या marketplace चे नाव मूळ नावासारखेच आहे, आणि आधीच घेतलेल्या नावाने Claude Code दुसरे marketplace जोडत नाही. ते काढल्याने PersiAlgo अनइन्स्टॉल होतो, पण त्यांचे प्रकल्प आपापले `persi` फोल्डर्स ठेवतात, त्यामुळे त्यांच्या नोंदी राहतात. नंतर मूळकडे परत जाण्यासाठी, ते `kuialek/persialgo` सोबत तेच करतात.

प्रत्येक बदलाला नवीन आवृत्ती क्रमांक लागतो, नाहीतर ज्यांनी तुमची आवृत्ती इन्स्टॉल केली आहे त्यांना तो मिळणार नाही. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ वर परत जा</a></p>

---

## <a name="for-developers"></a>डेव्हलपर्ससाठी

### <a name="layout"></a>रचना
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
हे कसे काम करते, आणि प्रत्येक बदल ज्याने मोजला जातो तो ध्रुवतारा: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). प्रत्येक फेरीत Claude ला काय सांगितले जाते: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). स्व-सुधारणा कधीही हात लावू शकत नाही असे नियम: [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>क्लोनमधून चालवा
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` हा फक्त एका सत्रासाठीचा टर्मिनल फ्लॅग आहे. डेस्कटॉप ॲपमध्ये, त्याऐवजी प्लगइन फोल्डर `~/.claude/skills/` मध्ये लिंक करा: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. ते ॲप आणि टर्मिनल दोन्हीकडे प्रत्येक नवीन सत्रात `persialgo@skills-dir` म्हणून लोड होते. कोणत्याही प्रकारे, आधी marketplace ची प्रत अनइन्स्टॉल करा: त्याच नावाच्या इन्स्टॉल केलेल्या प्लगइनला प्राधान्य मिळते, आणि दुसरी प्रत वगळली जाते. क्लोनमध्ये, `/persialgo:improve` मंजूर प्रस्तावांचे CHANGELOG नोंद आणि पॅच आवृत्ती वाढीसह commits मध्ये रूपांतर करतो.

### <a name="tests"></a>चाचण्या
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>रिलीज करणे
`plugin.json` एक आवृत्ती ठरवते, जी इन्स्टॉल केलेल्या प्रती तिच्याशी बांधून ठेवते: आवृत्ती वाढली तरच बदल वापरकर्त्यांपर्यंत पोहोचतो. थर्ड-पार्टी marketplaces डीफॉल्टनुसार आपोआप अपडेट होत नाहीत, त्यामुळे वापरकर्ते ते स्वतः अपडेट करतात (ॲपच्या Plugins स्क्रीनमध्ये, किंवा `claude plugin update persialgo@persialgo`), मग `/reload-plugins` चालवतात किंवा रीस्टार्ट करतात.

### <a name="project-memory-layout"></a>प्रकल्प मेमरीची रचना
<details>
<summary><code>persi/</code> मधील प्रत्येक फाइल काय करते, आणि git कोणत्या फाइल्सकडे दुर्लक्ष करतो</summary>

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

### <a name="troubleshooting-technical"></a>समस्या निवारण (तांत्रिक)
- v0.2 पासून PersiAlgo, Claude Code मध्ये mod म्हणून चालतो आणि त्याला Node.js लागत नाही, त्यामुळे "node not found" त्रुटी त्याच्याकडून येऊ शकत नाही.
- टर्मिनल सत्रात, `/clear` नंतर `/context` दाखवते की पुन्हा लोड केलेली मेमरी किती लहान आहे, आणि `claude --debug` अयशस्वी झालेल्या कोणत्याही PersiAlgo hook ची नोंद करतो.

### <a name="translations"></a>भाषांतरे
इंग्रजी README हेच प्रमाण आहे. [`i18n/`](./) मधील भाषांतरे त्याचे विभाग एकेक करून अनुसरतात, आणि कमांड्स, फाइल नावे आणि लिंक्स तिथे आहेत तशाच ठेवतात. ती मागे पडू शकतात: दोन्हीत फरक असेल तेव्हा इंग्रजीच बरोबर मानले जाते. तुमच्या भाषेत चूक दिसली? एक issue किंवा pull request उघडा.

प्रत्येक भाषांतराची स्थिती, आणि ते कसे तपासायचे किंवा अद्ययावत करायचे: [i18n/README.md](README.md).

### <a name="contributing"></a>योगदान
[CONTRIBUTING.md](../CONTRIBUTING.md) पहा. योगदान त्याच परवान्याखाली स्वीकारले जाते, प्रत्येक pull request कोणती अडचण दूर करतो ते सांगतो, नवीन वर्तन ध्रुवताऱ्याने (महत्त्वाचे काहीही गमावू नका, बिनमहत्त्वाचे काहीही लोड करू नका) तपासले जाते, आणि त्याच्या विरोधात काहीही जाऊ शकत नाही, आणि issues हीच सार्वजनिक प्रस्तावांची यादी आहे.

## <a name="license"></a>परवाना
AGPL-3.0-or-later (GNU Affero General Public License, आवृत्ती 3 किंवा त्यानंतरची कोणतीही आवृत्ती). [LICENSE](../LICENSE) पहा. 0.2.2 पर्यंतच्या आवृत्त्या GPL-3.0-or-later अंतर्गत प्रसिद्ध झाल्या होत्या, आणि त्या त्याच अंतर्गत राहतात.

<p align="right"><a href="#readme-top">↑ वर परत जा</a></p>
