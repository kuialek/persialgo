<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude yana mantawa. PersiAlgo yana ba shi littafin rubutu.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Low confidence, needs a native check](https://img.shields.io/badge/translation-low_confidence-c0392b)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · **Hausa** · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!WARNING]
> ⚠️ **Ba a da tabbas sosai: tana bukatar dubawar mai jin harshen.** AI ba ta da tabbas kan wannan harshe kamar yadda take da shi kan sauran, don haka a yi tsammanin ƙarin kurakurai. Don duk wani abu mai muhimmanci, a dogara da sigar Turanci har sai wanda harshen nasa ne ya duba wannan fassarar.
>
> An fassara wannan daga README na Turanci da taimakon AI. Maɓallai da saƙonnin da ke kan allo an bar su da Turanci, kamar yadda za ka gan su. Sigar Turanci ita ce ma'auni, kuma tana iya zama sabuwa fiye da wannan. An fassara don PersiAlgo 0.2.3.

Dogayen tattaunawa da Claude suna yin jinkiri kuma suna rikicewa, kuma sabuwar tattaunawa tana farawa daga sifili. PersiAlgo yana ajiye ɗan gajeren littafin rubutu ga kowane aiki, a cikin wata folda a kwamfutarka: abin da kake yi, abin da ka yanke shawara, da abin da zai biyo baya. Kowace sabuwar tattaunawa tana farawa ne da karanta shi. Don haka za ka iya sake farawa sau da yawa yadda kake so, kuma ba za ka sake bayyana komai daga farko ba.

Komai a PersiAlgo yana bin doka ɗaya: **kada a rasa abin da yake da muhimmanci, kada a ɗora abin da ba shi da muhimmanci.** Kowace kalma da Claude ya karanta tana cin lokaci da tokens, haka ma kowane minti da kake ɓatawa wajen sake bayani. PersiAlgo yana sa aikinka ya ci gaba ba tare da yankewa ba daga wata tattaunawa zuwa ta gaba, kuma yana daidaita su idan da yawa suna buɗe a lokaci ɗaya, yayin da Claude yake karanta kaɗan gwargwadon iko. ([Abin da yake ceto maka](#what-it-saves-you))

Yana kuma lura da abin da ya lalace, ya ba da shawarar hanyoyin inganta kansa. Babu abin da zai canza sai da amincewarka.

> [!NOTE]
> Siga ta 0.2, har yanzu ana gwada ta. Ka yi tsammanin canje-canje.

**Daga ina kake son farawa?**
- 👀 [Ina son sani ne kawai: menene wannan?](#what-it-does)
- ⏱️ [Ina son gwada shi (kamar minti 5)](#try-it-in-5-minutes)
- 🗂️ [Ina amfani da shi a ayyukana](#everyday-use)
- 🍴 [Ina son sigar PersiAlgo tawa ta kaina](#make-it-yours)
- 🛠️ [Ni mai haɓaka manhaja ne](#for-developers)

---

## <a name="what-it-does"></a>Abin da yake yi

<table>
<tr>
<th width="50%">Ba tare da PersiAlgo ba</th>
<th width="50%">Tare da PersiAlgo</th>
</tr>
<tr>
<td valign="top">Ka yi aiki da Claude kan wani abu na tsawon awa ɗaya. Tattaunawar ta yi tsawo, Claude ya fara rasa zaren magana, kuma kowace amsa tana ƙara tsada saboda Claude yana sake karanta dukan tattaunawar kowane lokaci. Ka fara sabuwar tattaunawa, sai Claude bai san abin da kake yi ba ko kaɗan.</td>
<td valign="top">Yayin da kake aiki, Claude yana ajiye taƙaitaccen bayani na shafi ɗaya game da inda abubuwa suke, da kuma littafin kullum na shawarwari. Idan aiki ya ƙare, Claude yana cewa <b>"↻ Good reset point"</b>. Ka fara sabuwar tattaunawa, sai Claude ya ci gaba daga inda ka tsaya, domin yana farawa daga littafin rubutu ba daga tsohuwar tattaunawa ba.</td>
</tr>
</table>

### <a name="how-it-works"></a>Yadda yake aiki

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 Kana hira da Claude"] --> B["📓 Claude yana sabunta<br/>littafin rubutu yayin aiki"]
    B --> C{"Aiki ya ƙare, ko<br/>tattaunawar ta yi tsawo?"}
    C -- "tukuna" --> A
    C -- "eh" --> D["↻ Good reset point:<br/>ka rubuta /clear"]
    D --> E["✨ Sabuwar tattaunawa tana karanta<br/>littafin rubutu da musaye<br/>uku na ƙarshe naka"]
    E --> A
```

### <a name="what-it-saves-you"></a>Abin da yake ceto maka
- **Sake bayani.** Sabuwar tattaunawa tana farawa daga littafin rubutu, don haka ba za ka sake ba da labarin aikin ba, kuma Claude ba zai ɓata amsoshinsa na farko wajen gano inda abubuwa suke ba.
- **Tattaunawa mai kumbura.** Claude yana sake karanta dukan tattaunawa kafin kowace amsa, don haka doguwar tattaunawa tana ƙara tsada kowane lokaci kuma tana rikicewa. PersiAlgo yana gaya maka lokacin da za ka sake farawa, kuma babu wani abu mai muhimmanci da zai ɓace idan ka yi haka.
- **Abin da matsewa ke zubarwa.** Idan tattaunawa ta cika, Claude Code yana matse ta: yana rubuta nasa taƙaitaccen bayani na abin da ya gabata, kuma bayanan da kake buƙata suna iya ɓacewa. Da PersiAlgo, a maimakon haka za ka sake farawa a lokaci mai kyau, kuma abin da ya wuce zuwa gaba an rubuta shi da gangan, a wurin da za ka iya karantawa ka gyara. Idan matsewa ta faru duk da haka, Claude zai sake karanta littafin rubutu tare da saƙonka na gaba.
- **Karanta abu da yawa.** Claude yana farawa da ƙananan fayiloli kaɗan, kuma yana buɗe wani abu kawai idan tambayarka tana buƙatarsa. Yana bincika cikin littafin kullum maimakon karanta shi gaba ɗaya.
- **Tattaunawa marasa daidaito.** Tattaunawa da yawa da ke buɗe a kan aiki ɗaya suna raba littafin rubutu ɗaya, suna sabunta shi bi da bi, kuma suna ganin sabon aikin juna, don haka dukansu suna kan shafi ɗaya.

Yana auna ɓangarorin biyu: ya cancanci a kashe tokens kaɗan idan za su hana ka sake bayani, kuma babu abin da ake ɗorawa "don kawai a kiyaye".

### <a name="how-is-this-different-from-claudes-own-memory"></a>Ta yaya wannan ya bambanta da ƙwaƙwalwar Claude ta kansa?

Claude yana tuna wasu abubuwa tuni. PersiAlgo yana yin wani aiki daban, kuma yana aiki tare da sauran. Ba sai ka kashe komai ba.

|  | Ƙwaƙwalwar manhajar Claude (Chat) | Ƙwaƙwalwar Claude Code ta kansa | PersiAlgo |
|---|---|---|---|
| **An yi shi don** | Yin hira a manhajar Claude | Claude Code, a duk ayyukanka | Claude Code, aiki ɗaya a lokaci ɗaya |
| **Abin da yake ajiyewa** | Batutuwa game da kai: matsayinka, abubuwan da kake so, aikin da kake yi yanzu | Dokokin da kake rubuta wa Claude (CLAUDE.md), da bayanan da Claude yake ajiyewa game da kai da ayyukanka | Inda wannan aikin yake a yanzu, shawarwari da dalilansu, abin da ya lalace, da littafin kullum na kalma-da-kalma na kowane musaye |
| **Inda ake ajiye shi** | A cikin asusunka na Claude | CLAUDE.md yana cikin aikinka. Bayanan Claude na kansa suna cikin wata ɓoyayyiyar folda a babban foldarka | Wata folda `persi` a cikin aikinka, kusa da aikinka |
| **Sabuwar tattaunawa tana farawa da** | Abin da yake tunawa game da kai | Dokokinka da bayanan Claude | Halin da aikin yake ciki yanzu, da musaye uku na ƙarshe naka |
| **Yana gaya maka lokacin sake farawa** | ❌ A'a | ❌ A'a | ✅ Eh |
| **Yana inganta kansa** | ❌ A'a | ❌ A'a | ✅ Yana ba da shawarar canje-canje a kansa, kai kuma ka amince da kowanne |

A taƙaice: ƙwaƙwalwar Claude tana magana ne game da **kai**. PersiAlgo kuma game da **aikin** ne: inda yake yau, abin da aka yanke shawara, da abin da zai biyo baya.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>To ta yaya ya bambanta da sauran kayan aikin ƙwaƙwalwa?

Mutane sun ƙirƙiro hanyoyi da yawa na ba mataimakan AI ƙwaƙwalwa. Yawancinsu suna cikin ɗaya daga cikin nau'i huɗu.

<details>
<summary><b>Kwatanta nau'i huɗun</b></summary>

| Nau'i | Misalai | Yadda yake aiki | Idan aka kwatanta da PersiAlgo |
|---|---|---|---|
| **Fayilolin dokoki da kake rubutawa** | CLAUDE.md, AGENTS.md, dokokin Cursor | Fayil ɗin rubutu na umarni da mataimaki yake karantawa a farko | Yana da kyau ga dokoki na dindindin kamar "always reply in British English". Ba ya bin inda aikinka ya kai, sai dai idan kai da kanka ka sake rubuta shi. PersiAlgo yana ƙara layi ɗaya a CLAUDE.md, kuma yana ajiye ɓangaren da ke canzawa a `persi` |
| **Fayilolin littafin rubutu da kake roƙonsa ya sabunta** | Memory Bank na Cline | Fayilolin rubutu kaɗan. Kana cewa "update memory bank" idan kana son a sabunta su | Dangi mafi kusa na PersiAlgo: fayiloli masu sauƙi da za ka iya karantawa. Bambancin shi ne: PersiAlgo yana sabunta littafinsa yayin aiki ba tare da an roƙe shi ba, yana rubuta littafin kullum da kansa, kuma yana gaya maka lokacin sake farawa |
| **Bayanan da mataimaki yake ajiyewa da kansa** | Ƙwaƙwalwar atomatik ta Claude Code | Mataimakin ne yake yanke shawarar abin da zai ajiye, a cikin ɓoyayyiyar folda a wajen aikinka | Ba ta buƙatar kulawa ko kaɗan, amma ba a ganinta. Littafin rubutu na PersiAlgo yana cikin aikin, inda za ka iya ganinsa, gyara shi, ka kuma tafi da shi |
| **Rumbun bayanai na ƙwaƙwalwa** | Fulogin claude-mem. Ga masu haɓaka manhajoji: Mem0, Zep, Letta | Yana ɗaukar abin da ke faruwa zuwa rumbun bayanai, daga baya ya dawo da ɓangarorin da suka dace | Masu ƙarfi ne kuma atomatik, amma ba za ka iya buɗe su kawai ka gyara layi ɗaya ba, kuma wasu suna buƙatar ƙarin manhaja da ke aiki a bayan fage. PersiAlgo fayilolin rubutu ne kawai, ba wani abu ba |

</details>

Abin da ya bambanta PersiAlgo shi ne wannan haɗin: littafin rubutu da za ka iya karantawa, ana sabunta maka shi, yana ɗora abin da ya dace kawai, yana gaya maka lokacin sake farawa, kuma yana ƙara kyau da amincewarka.

**Zan iya amfani da shi tare da sauran?** Fayilolin dokoki da ƙwaƙwalwar Claude ta kansa: eh, an gina PersiAlgo don ya yi aiki tare da su. Yana gaya wa Claude ya ajiye bayanan aiki a `persi`, bayanan game da kai kuma a ƙwaƙwalwar Claude ta kansa, don haka babu abin da ake ajiyewa sau biyu. Wani fulogin ƙwaƙwalwa ma yana yiwuwa, amma a lokacin tsarin biyu za su ɗora bayanai a farkon kowace tattaunawa, wato ƙarin karatu ga Claude kuma watakila bayani ɗaya a wurare biyu. Ka gwada ɗaya bayan ɗaya. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>Yana da aminci? Nawa ne kuɗinsa?
- 🔒 **Littafin rubutunka yana zama a kwamfutarka.** Fayilolin rubutu ne masu sauƙi a cikin foldar aikinka. Buɗe su, karanta su, gyara su.
- 📵 **PersiAlgo ba ya taɓa aika komai ko'ina da kansa.** Abin da kawai zai iya fita daga kwamfutarka shi ne ra'ayin ingantawa da ka zaɓi ka raba. Za ka fara ganin ainihin rubutun, kuma babu abin da zai tafi sai da amincewarka.
- 🆓 **Kyauta ne kuma buɗaɗɗen tushe ne** (lasisin AGPL). Kana buƙatar Claude Code, wanda yake zuwa da tsare-tsaren Claude na biya (Pro zuwa sama). Tsarin kyauta bai ƙunshi shi ba.
- 🪶 **Yana da sauƙi.** A farkon kowace tattaunawa, Claude yana karanta haruffa 10,000 a mafi yawa daga littafin rubutu, kusan shafuka uku. Rubuta littafin kullum ba ya cin komai, domin PersiAlgo yana rubuta shi ba tare da ya roƙi Claude ba.
- ↩️ **Yana da sauƙin cirewa.** Goge foldar `persi` sai aikin ya koma yadda yake.

<p align="right"><a href="#readme-top">↑ Koma sama</a></p>

---

## <a name="try-it-in-5-minutes"></a>Gwada shi cikin minti 5

### <a name="what-you-need"></a>Abin da kake buƙata
- **Manhajar Claude ta kwamfuta** don Mac ko Windows ([sauke](https://claude.com/download)), an shiga asusu.
- **Tsarin Claude na biya** (Pro ko sama). Claude Code ba ya cikin tsarin kyauta.
- Shafin **Code** a cikin wannan manhajar. Wannan shi ne Claude Code: ɓangaren Claude da ke aiki da fayiloli a cikin wata folda a kwamfutarka.

> [!NOTE]
> **Claude Code kawai.** PersiAlgo fulogin Claude Code ne, don haka yana aiki a shafin Code na manhajar Claude ta kwamfuta da kuma Claude Code a cikin tasha (terminal). Ba ya aiki a Chat na manhajar ko a claude.ai, waɗanda ba sa gudanar da fulogin Claude Code.

### <a name="1-install-it-once"></a>1. Saka shi (sau ɗaya)
1. A shafin Code, danna **+** kusa da akwatin saƙo, sannan **Plugins**.
2. Zaɓi **Add marketplace** ka rubuta `kuialek/persialgo`. (Marketplace jerin fulogi ne; wannan yana ɗauke da PersiAlgo.)
3. Saka fulogin **persialgo**.

> [!IMPORTANT]
> **Saka shi don kanka.** Danna **Install** kai tsaye, ko zaɓi **Install for me** daga menu nasa, don PersiAlgo ya kasance a duk ayyukanka. Sauran zaɓuɓɓuka biyu, **Install for project (shared)** da **Install for project (personal)**, suna saka PersiAlgo a folda ɗaya kawai, kuma sandar kunnawa ba za ta taɓa bayyana a wani wuri ba.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

Za ka iya tsallake ɗayan fulogin, **appbuildalgo**, a yanzu ([menene shi](#add-on-appbuildalgo)).

<details><summary>Kana amfani da Claude Code a tasha (terminal)?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. Yi aikin gwaji
Aiki folda ce kawai. Ƙirƙiri folda mara komai, misali `trip-planner` a cikin Documents ɗinka. Sannan fara sabon zama a shafin Code: danna maɓallin zaɓar foldar aiki, kusa da maɓallin zaɓar muhalli, ka zaɓi foldarka. (Ka zaɓe ta a can cikin manhajar. Rubuta hanyar folda a tasha ba ya buɗe ta.) Zaɓi `trip-planner` kanta, ba Documents ba: [dalilin da ya sa yake da muhimmanci](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>3. Kunna PersiAlgo
Wata sanda a saman akwatin saƙo tana cewa **PersiAlgo isn't on in this project**. Danna **Turn on**.

> [!TIP]
> **Idan babu abin da ya faru:** rubuta `/persialgo:init` ka danna Enter. (Wannan ya faru a siga ta 0.2.0, kuma an gyara shi a 0.2.1.)

Claude zai tambaye ka ko kana son bugun **Lite** ko **Obsidian**. Ka ce Lite ([menene bambancin?](#lite-or-obsidian)). Sannan zai yi tambayoyi gajeru har uku: menene aikin, me kake yi yanzu, da duk abin da bai kamata ya taɓa yi ba. Jumla ɗaya ga kowanne ta isa.

### <a name="4-watch-it-remember"></a>4. Kalli yadda yake tunawa
1. Gaya wa Claude wani abu, misali: *"Ina shirin kwana huɗu a Lisbon a watan Mayu. Kasafin kuɗi €800. Ba na son gidajen tarihi."* Ku ɗan yi hira a kai.
2. Rubuta `/clear` ka danna Enter. Wannan yana fara sabuwar tattaunawa: tsohuwar ta ɓace daga ganin Claude.
3. Tambaya: *"Ina muka tsaya?"*

Claude yana amsawa daga littafin rubutu: Lisbon, Mayu, €800, babu gidajen tarihi. Wannan shi ne PersiAlgo yana aiki. 🎉

### <a name="what-youll-see"></a>Abin da za ka gani

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| A ina | Abin da yake cewa | Ma'anarsa |
|---|---|---|
| A saman akwatin saƙo | **PersiAlgo isn't on in this project** tare da maɓallai biyu, **Turn on** da **Not in this project** | An saka PersiAlgo amma ba a kunna shi a wannan foldar ba tukuna |
| A saman akwatin saƙo, kafin saƙonka na farko | **PersiAlgo · 2 recent conversations here. Load at start:** tare da **Standard**, **All recent** da **None** | Kana da wasu tattaunawa a wannan aikin. Standard yana ɗora ɗan gajeren jerinsu (kuma, bayan `/clear`, ƙarshen wadda ka share); All recent yana ɗora sababbin musayensu; None ba ya ɗora komai. Idan ka ƙyale shi, Standard ne zai yi aiki |
| A ƙasan akwatin saƙo | **PersiAlgo on · 3 since reset · 18% full** | Yana kunne. Lamba ta farko tana ƙirga musayenka tun lokacin da ka sake farawa na ƙarshe; ta biyu tana nuna yadda tattaunawar nan ta cika |
| A ƙarshen amsa | **↻ Good reset point: type /clear.** | Lokaci mai kyau na fara sabuwar tattaunawa |
| A ƙarshen amsa | **PersiAlgo proposal: … Approve?** | Claude yana da ra'ayin inganta PersiAlgo kansa. Ka ce eh ko a'a |
| A cikin foldar aikinka | Sabuwar foldar **persi** | Littafin rubutu ([abin da ke ciki](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ Koma sama</a></p>

---

## <a name="everyday-use"></a>Amfanin yau da kullum

### <a name="the-rhythm"></a>Tsarin aiki
1. **Buɗe foldar aikinka** a shafin Code ka yi hira kamar yadda ka saba.
2. **Idan Claude ya ce ↻ Good reset point, rubuta `/clear`.** Claude yana faɗin haka idan aiki ya ƙare, idan ka canza batu, ko idan tattaunawar ta yi tsawo (PersiAlgo yana tunatar da shi bayan musaye 12, ko idan tattaunawar ta cika rabi). Babu abin da yake da muhimmanci da zai ɓace.
3. **Ka dawo kowane lokaci,** gobe ko wata mai zuwa, ka tambaya *"Ina muka tsaya?"*

Ka riƙe folda ɗaya ga kowane aiki. Kowace tana samun littafin rubutunta.

### <a name="open-the-projects-own-folder"></a>Buɗe foldar aikin ita kanta
PersiAlgo yana aiki a cikin foldar da aka buɗe zamanka da ita, kuma yana ajiye littafin rubutu (`persi`) a cikinta kai tsaye. Don haka koyaushe ka buɗe foldar aikin ita kanta, misali `~/Documents/trip-planner`:

```
~/Documents/              ✗ ba foldar da ke sama ba
└── trip-planner/         ✓ buɗe wannan
    ├── persi/            ← littafin rubutu yana nan
    └── photos/           ✗ ba folda da ke ciki ba
```

- **Ba foldar da ke sama ba** (`~/Documents`). PersiAlgo zai riƙe littafin rubutu ɗaya ga komai a Documents, ya haɗa ayyukanka wuri ɗaya, kuma ba zai ga littafin rubutun da ke cikin `trip-planner` ba.
- **Ba folda da ke ciki ba** (`~/Documents/trip-planner/photos`). PersiAlgo zai nemi littafin rubutu a `photos`, ba zai same shi ba, sai ya ba da shawarar a kunna shi a can, wanda zai fara littafin rubutu na biyu. Idan ka ga **PersiAlgo isn't on in this project** a foldar da ka san yana kunne, wataƙila ka buɗe foldar da ba ita ba.

Za ka iya buɗe tattaunawa da yawa a aiki ɗaya lokaci guda. Kowacce tana riƙe littafin kullum nata da ƙirgarta, kuma suna raba littafin rubutu: suna canza `state.md` bi da bi, kuma ana sanar da Claude idan wata tattaunawa ta canza shi.

### <a name="commands"></a>Umarni
Ba sai ka haddace su ba. Banda `/clear` da `/persialgo:scout`, za ka iya roƙa da kalmomi na yau da kullum, kamar *"kunna PersiAlgo a nan"* ko *"aika wannan ra'ayin zuwa aikin PersiAlgo"*.

| Rubuta wannan | Abin da yake yi | Lokacin amfani da shi | Wa zai iya fara shi |
|---|---|---|---|
| Maɓallin **Turn on**, ko `/persialgo:init` | Yana ƙirƙirar littafin rubutu `persi` a wannan foldar kuma yana yin 'yan tambayoyi don cike shi | Sau ɗaya ga kowane aiki | Kai, ko Claude idan ka roƙe shi |
| Maɓallin **Not in this project** | Yana ɓoye sandar kunnawa a wannan foldar har abada | Don foldoji da ba sa buƙatar littafin rubutu. Daga baya za ka iya rubuta `/persialgo:init` a can | Kai |
| `/clear` | Yana fara sabuwar tattaunawa. Littafin rubutu yana nan | Idan Claude ya ce ↻ Good reset point, ko idan ka koma kan wani sabon abu | **Kai kaɗai** |
| `/persialgo:improve` | Yana mayar da abin da ya lalace zuwa shawarwarin inganta PersiAlgo, ko ya aiwatar da wadda ka amince da ita | Bayan ka ce eh ga **PersiAlgo proposal**, ko lokaci-lokaci don duba abin da ya lalace | Kai, ko Claude idan ka ce eh |
| `/persialgo:share` | Yana aika ra'ayin ingantawa ɗaya zuwa aikin PersiAlgo a GitHub, bayan binciken sirri da amincewarka ([ƙarin bayani](#2-share-ideas-back)) | Idan kana so PersiAlgo na kowa ma ya inganta | Kai, ko Claude idan ka ce eh |
| `/persialgo:scout` | Yana bincika yanar gizo don sabbin abubuwa a kayan aikin AI kuma yana tattauna yadda PersiAlgo zai iya amfani da su. Shawara kawai yake bayarwa; ba ya canza komai | Lokaci-lokaci, a ce sau ɗaya a wata | **Kai kaɗai**: rubuta shi da kanka |
| `/appbuildalgo:build` *abin da za a gina* | Yana gina wani fasali mataki-mataki, tare da bincike a kan hanya ([ƙari](#add-on-appbuildalgo)) | Manyan ayyukan gini, idan ka saka ƙarin | Kai, ko Claude idan ka roƙe shi |

### <a name="whats-in-the-persi-folder"></a>Abin da ke cikin foldar persi
| Fayil | Menene shi | Za ka iya gyara shi? |
|---|---|---|
| `state.md` | Shafi ɗaya: menene aikin, me ke faruwa yanzu, me zai biyo baya, tambayoyin da ba a amsa ba, abubuwan da za a guje wa. Claude yana sabunta shi yayin da aiki ke ci gaba | Eh. Idan wani abu ba daidai ba ne, gyara shi, ko ka gaya wa Claude |
| `CONTEXT-MAP.md` | Alamun hanya ga Claude: "idan muna magana game da X, duba Y". Claude yana buɗe fayil kawai idan alamarsa ta dace, don haka ba ya karanta komai kowane lokaci | Eh. Ko ka ce *"ƙara alamar hanya: idan muna magana game da kasafin kuɗi, duba budget.md"* |
| `decisions.md` | Littafin kullum na shawarwari da dalilansu. Ana ƙara masa kawai | Ka ƙara idan kana so; kada ka sake rubuta tsofaffin layuka |
| `friction-log.md` | Abubuwan da suka lalace, kamar Claude ya yi kuskuren fahimta ko ya sake yin aiki. PersiAlgo yana koyo daga gare su | Ka ƙara idan kana so |
| `thread.md` | Musaye uku mafi sabo daga tattaunawarka a nan, ana rubuta su ta atomatik | Ka bar shi: PersiAlgo ne yake rubuta shi |
| `log/` | Littafin kullum na kalma-da-kalma na kowane musaye, fayil ɗaya ga kowace tattaunawa da kowace rana | Ka bar shi: PersiAlgo ne yake rubuta shi |
| `settings.json` | Yawan abin da PersiAlgo yake ɗorawa a farkon kowace tattaunawa (`limits`, da haruffa, daga 500 zuwa 30,000), da abin da yake ɗorawa daga sauran tattaunawarka (`recentAtStart`: `auto`, `all` ko `none`). Iyakoki masu girma suna cin ƙarin tokens a kowace tattaunawa | Eh. Ayyukan da aka fara kafin 0.2.2 ba su da shi: kwafo shi daga samfuri, ko ka roƙi Claude |
| `PRIVATE.md` | Na zaɓi. Idan yana nan, PersiAlgo ba zai taɓa ba da shawarar raba komai daga wannan aikin ba | Ƙirƙira shi ko goge shi |
| `OBSIDIAN.md` | Na zaɓi. Yana kunna bugun Obsidian | Ƙirƙira shi ko goge shi |

### <a name="lite-or-obsidian"></a>Lite ko Obsidian?
- **Lite** (na asali): fayilolin rubutu masu sauƙi. Suna buɗewa a kowace manhaja, kuma GitHub yana nuna su da kyau.
- **Obsidian**: fayiloli iri ɗaya, da taswirar tunani ta alamun hanyarka (`persi/map.canvas`) don manhajar rubutu [Obsidian](https://obsidian.md). PersiAlgo yana sake zana ta bayan kowace amsa. Don canzawa, ƙara ko goge `persi/OBSIDIAN.md`.

Bugu biyun suna amfani da littafin rubutu ɗaya, don haka kowane ingantawa yana amfanar dukansu.

### <a name="private-projects"></a>Ayyuka na sirri
- PersiAlgo kansa ba ya taɓa aika littafin rubutunka ko'ina.
- Idan aikinka yana cikin git kuma ka tura shi (push) wani wuri, `state.md`, `decisions.md` da sauran shafukan littafin rubutu suna tafiya tare da shi, domin suna cikin aikin. Littafin kullum na kalma-da-kalma (`log/`, `thread.md`) yana zama a kwamfutarka a matsayin asali.
- Ba ka son a taɓa tambayarka game da raba wani abu daga wani aiki? Ka amsa **Never from this project** idan aka tambaye ka, ko ka ƙirƙiri `persi/PRIVATE.md`.

### <a name="add-on-appbuildalgo"></a>Ƙari: appBuildAlgo
Don gina manhajoji ko lambobi. Kana bayyana abin da kake so, kuma mataimaka huɗu suna aiki bi da bi:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 Mai suka<br/>yana duba shirin,<br/>yana tambayarka abin da bai bayyana ba"] --> B["🔨 Mai gini<br/>yana gina shi"]
    B --> V["🧪 Mai tabbatarwa<br/>yana gwada shi"]
    V -- "ya kasa (har zagaye 3)" --> B
    V -- "ya ci" --> D["📝 Marubuci<br/>yana rubuta abin da aka yi"]
```

Kafin matakai masu haɗari yana tambayarka, ta amfani da jerin da kake sarrafawa a `persi/APPROVALS.md`. Yana buƙatar a kunna PersiAlgo a cikin aikin. Saka **appbuildalgo** daga marketplace ɗin nan, sannan rubuta `/appbuildalgo:build` ka faɗi abin da kake so a gina.

### <a name="turning-it-off"></a>Kashe shi
- **A aiki ɗaya:** goge ko canza sunan foldar `persi`. PersiAlgo ya kuma ƙara layi ɗaya a `CLAUDE.md` da ke nuna littafin rubutu; za ka iya goge wannan layin ma.
- **A ko'ina:** danna **+** → **Plugins** → **Manage plugins**, nemo persialgo ka cire shi. Manhajar tana tambaya **Remove plugin?** kafin ta cire komai. Cire marketplace ɗin **persialgo** yana yin abu ɗaya a mataki ɗaya, domin cire marketplace yana cire fulogin sa ma. A tasha: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>Idan wani abu bai yi daidai ba
- **Turn on bai yi komai ba:** rubuta `/persialgo:init` ka danna Enter. Sabunta PersiAlgo zuwa 0.2.1 ko sama yana gyara maɓallin.
- **Babu layin "PersiAlgo on" a ƙasan akwatin saƙo:** yana bayyana ne kawai a foldojin da PersiAlgo yake kunne. Rubuta `/clear` ka sake dubawa bayan amsar Claude ta gaba.
- **PersiAlgo ba ya bayyana a sauran ayyukana:** wataƙila an saka shi ga aiki ɗaya kawai. Cire shi, sannan ka sake saka shi da **Install** ko **Install for me**.
- **Kamar Claude ya manta wani abu:** tambaya *"Me persi/state.md yake cewa?"* Idan Claude ya amsa ba tare da buɗe fayil ɗin ba, PersiAlgo yana aiki kuma shafin ne kawai ya tsufa. Ka ce *"sabunta state.md da inda muke yanzu"*.
- **Har yanzu ka maƙale?** Tambayi Claude *"An ɗora PersiAlgo a wannan tattaunawar?"* Yana iya ganin ko littafin rubutu na PersiAlgo ya iso.

<p align="right"><a href="#readme-top">↑ Koma sama</a></p>

---

## <a name="make-it-yours"></a>Mai da shi naka

Akwai matakai uku, kuma za ka iya tsayawa a kowanne.

### <a name="1-shape-it-as-you-go-no-setup"></a>1. Siffata shi yayin amfani (ba tare da saiti ba)
- **Amsa shawarwari.** Kowace **PersiAlgo proposal: … Approve?** ta samo asali ne daga wani abu da ya lalace maka. Idan ka ce eh, Claude yana gudanar da `/persialgo:improve`. Ana maye gurbin PersiAlgo da aka saka a kowane sabuntawa, don haka ba zai iya canza kansa ba. A maimakon haka, Claude yana ba da shawarar aika ra'ayin zuwa aikin (mataki na 2). Da zarar kana da kwafinka (mataki na 3), eh ɗaya tana canza kwafinka kai tsaye.
- **Ƙara alamun hanya** a `CONTEXT-MAP.md` don fayilolin da kake yawan komawa gare su.
- **Gudanar da `/persialgo:scout`** lokaci-lokaci don jin sabbin abubuwa a kayan aikin AI da za su iya taimakawa.

### <a name="2-share-ideas-back"></a>2. Raba ra'ayoyi
Idan ka amince da shawara, PersiAlgo zai iya aika ta zuwa aikin a matsayin ra'ayi na jama'a (GitHub "issue") da kowa zai iya karantawa. Ta haka kowane kwafi yana taimakawa inganta PersiAlgo.
- Claude yana fara tambaya, kuma yana nuna maka ainihin rubutun kafin komai ya tafi. Kowane eh na ra'ayi ɗaya ne.
- Rubutun yana bayyana matsalar da kalmomi na gama-gari kawai. Bincike na ciki yana kama hanyoyin fayiloli, sunayen ayyuka da na mutane, adiresoshin imel, hanyoyin haɗi da maɓallai, kuma ana cire su kafin a tambaye ka.
- Kai ne za ka aika: Claude yana ba ka hanyar haɗi zuwa shafin GitHub da aka cike, kuma babu abin da za a aika har sai ka danna **Submit**. Kana buƙatar asusun GitHub na kyauta. (Idan kana amfani da kayan aikin layin umarni na GitHub, Claude zai iya aika maka bayan ka ce eh.)

### <a name="3-get-your-own-copy"></a>3. Samu kwafinka
Samun kwafinka yana nufin eh ga shawara tana canza PersiAlgo naka nan take, kai ne ke yanke shawarar abin da zai shiga, kuma za ka iya raba sigarka da wasu.

**Dalilin samun kwafi a kwamfutarka, ba kawai a GitHub ba:** idan ka saka fulogi, manhajar tana riƙe nata kwafin kuma tana maye gurbinsa a kowane sabuntawa, don haka PersiAlgo ba zai iya canza wannan kwafin ba. Don inganta kansa, PersiAlgo yana buƙatar kwafin da manhajar take ɗorawa kai tsaye daga foldarka. Fork ɗinka a GitHub shi ne wurin da ake ajiye wannan kwafin ana kuma raba shi.

> [!NOTE]
> **Lasisin a sauƙaƙe:** za ka iya amfani da PersiAlgo, canza shi, ka raba shi. Idan ka raba sigar da aka canza, ka raba ta a ƙarƙashin lasisi ɗaya (AGPL-3.0-or-later), tare da tushenta. Idan ka gudanar da sigar da aka canza don wasu mutane ta hanyar sadarwa, misali a cikin sabis na kan layi, ka ba su tushenta ma.

**Za ka buƙaci** asusun GitHub na kyauta.

1. **Yi kwafinka a GitHub.** Buɗe [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) ka danna **Fork**. Yanzu kana da `github.com/YOUR-NAME/persialgo`.
2. **Bari Claude ya saita shi.** Buɗe shafin Code a kowace folda ka ce:
   > *Na yi fork na PersiAlgo zuwa github.com/YOUR-NAME/persialgo. Sauke shi zuwa wata folda mai suna persialgo a babban foldata, ka saita abubuwa don manhajar Claude ta ɗora kwafina maimakon wanda aka saka. Bayyana kowane mataki kafin ka yi shi.*

   Claude zai sauke kwafinka ya haɗa foldar fulogin sa zuwa `~/.claude/skills/`, inda manhajar take ɗaukar fulogin kai a kowane sabon zama. Zai kuma cire PersiAlgo da aka saka: muddin yana nan a saka, shi ne yake da fifiko kuma ana watsi da kwafinka. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **Duba ko ya yi aiki.** Fara sabuwar tattaunawa ka tambaya *"Wane kwafin PersiAlgo aka ɗora?"* Claude yana iya ganin foldar da aka ɗora shi daga ciki. Canje-canje ga kwafinka suna aiki daga sabuwar tattaunawarka ta gaba.

**Daga nan gaba:**
- Idan ka ce eh ga shawara, Claude yana canza kwafinka kuma yana ajiye shi a matsayin mataki da za ka iya warwarewa. Tattaunawarka ta gaba tana amfani da sabuwar sigar.
- Don ajiye canje-canjenka a GitHub, ka ce *"tura canje-canjen PersiAlgo na zuwa fork ɗina"*.
- Don ba da wani canji ga ainihin aikin, ka ce *"buɗe pull request don wannan canjin"*. Dokokin sirri iri ɗaya da na raba suna aiki.
- Don samun sabbin abubuwa daga na asali, ka ce *"kawo sabbin canje-canje daga kuialek/persialgo ka gaya min abin da ya canza"*.

<details>
<summary><b>Raba sigarka da wasu</b></summary>

Suna ƙara `YOUR-NAME/persialgo` a matsayin marketplace, suna saka **persialgo** daga gare shi, kamar a [Saka shi](#1-install-it-once). A tasha, layi ɗaya ne: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

Idan suna da PersiAlgo tuni, suna fara cire marketplace ɗin **persialgo**, kamar a [Kashe shi](#turning-it-off) (ko `/plugin marketplace remove persialgo` a tasha). Marketplace ɗinka yana da suna ɗaya da na asali, kuma Claude Code ba zai ƙara marketplace na biyu da sunan da aka riga aka ɗauka ba. Cire shi yana cire PersiAlgo, amma ayyukansu suna riƙe foldojinsu na `persi`, don haka bayanansu suna nan. Don komawa na asali daga baya, suna yin haka da `kuialek/persialgo`.

Kowane canji yana buƙatar sabuwar lambar siga, in ba haka ba waɗanda suka saka sigarka ba za su samu ba. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ Koma sama</a></p>

---

## <a name="for-developers"></a>Ga masu haɓaka manhaja

### <a name="layout"></a>Tsari
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
Yadda yake aiki, da tauraron arewa da ake auna kowane canji da shi: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). Abin da ake gaya wa Claude a kowane zagaye: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). Dokokin da inganta kai ba zai taɓa taɓa su ba: [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>Gudanarwa daga clone
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` tutar tasha ce don zama ɗaya kawai. A manhajar kwamfuta, maimakon haka ka haɗa foldar fulogin zuwa `~/.claude/skills/`: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. Yana ɗorawa a matsayin `persialgo@skills-dir` a kowane sabon zama, a manhaja da tasha duka. Ko ta yaya, fara cire kwafin marketplace: fulogin da aka saka mai suna ɗaya shi yake da fifiko, kuma ana tsallake ɗayan kwafin. A cikin clone, `/persialgo:improve` yana mayar da shawarwarin da aka amince da su zuwa commits tare da shigarwa a CHANGELOG da ƙara lambar siga ta gyara.

### <a name="tests"></a>Gwaje-gwaje
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>Fitarwa
`plugin.json` yana saita siga, wadda take ɗaure kwafin da aka saka a kanta: canji yana isa ga masu amfani ne kawai idan siga ta hau. Marketplace na ɓangare na uku ba sa sabunta kansu ta atomatik a asali, don haka masu amfani suna sabunta shi da kansu (a allon Plugins na manhajar, ko `claude plugin update persialgo@persialgo`), sannan su gudanar da `/reload-plugins` ko su sake kunnawa.

### <a name="project-memory-layout"></a>Tsarin ƙwaƙwalwar aiki
<details>
<summary>Abin da kowane fayil a <code>persi/</code> yake yi, da waɗanda git yake watsi da su</summary>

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

### <a name="troubleshooting-technical"></a>Magance matsaloli (na fasaha)
- Tun v0.2 PersiAlgo yana gudana a cikin Claude Code a matsayin mod kuma ba ya buƙatar Node.js, don haka kuskuren "node not found" ba zai iya fitowa daga gare shi ba.
- A zaman tasha, `/context` bayan `/clear` yana nuna yadda ƙwaƙwalwar da aka sake ɗorawa ta ke ƙanƙanta, kuma `claude --debug` yana rubuta duk wani hook na PersiAlgo da ya kasa.

### <a name="translations"></a>Fassarori
README na Turanci shi ne ma'auni. Fassarorin da ke cikin [`i18n/`](./) suna bin sassansa ɗaya bayan ɗaya, kuma suna riƙe umarni, sunayen fayiloli da hanyoyin haɗi daidai yadda suke a can. Suna iya zama a baya: idan sun bambanta, Turancin ne daidai. Ka ga kuskure a harshenka? Buɗe issue ko pull request.

Matsayin kowace fassara, da yadda ake dubawa ko sabunta ta: [i18n/README.md](README.md).

### <a name="contributing"></a>Bayar da gudummawa
Duba [CONTRIBUTING.md](../CONTRIBUTING.md). Gudummawa tana shigowa a ƙarƙashin lasisi ɗaya, kowane pull request yana faɗin matsalar da yake magancewa, ana auna sabon hali da tauraron arewa (kada a rasa abin da yake da muhimmanci, kada a ɗora abin da ba shi da muhimmanci), kuma babu abin da zai iya saɓa masa, kuma issues su ne jerin shawarwari na jama'a.

## <a name="license"></a>Lasisi
AGPL-3.0-or-later (GNU Affero General Public License, siga ta 3 ko kowace siga ta baya). Duba [LICENSE](../LICENSE). Sigogi har zuwa 0.2.2 an fitar da su a ƙarƙashin GPL-3.0-or-later, kuma suna nan a ƙarƙashinsa.

<p align="right"><a href="#readme-top">↑ Koma sama</a></p>
