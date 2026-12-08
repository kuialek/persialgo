<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude husahau. PersiAlgo humpa daftari.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Low confidence, needs a native check](https://img.shields.io/badge/translation-low_confidence-c0392b)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · **Kiswahili** · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!WARNING]
> ⚠️ **Uhakika mdogo: inahitaji kukaguliwa na mzungumzaji asilia.** AI haikuwa na uhakika na lugha hii kama ilivyo kwa lugha nyingine, kwa hivyo tarajia makosa zaidi. Kwa jambo lolote muhimu, tegemea toleo la Kiingereza hadi mzungumzaji asilia atakapoikagua tafsiri hii.
>
> Imetafsiriwa kutoka README ya Kiingereza kwa msaada wa AI. Vitufe na jumbe za kwenye skrini zimeachwa kwa Kiingereza, kama utakavyoziona. Toleo la Kiingereza ndilo rejea, na huenda likawa jipya zaidi. Imetafsiriwa kwa ajili ya PersiAlgo 0.2.3.

Mazungumzo marefu na Claude huwa ya polepole na yenye mkanganyiko, na mazungumzo mapya huanza sifuri. PersiAlgo huweka daftari fupi kwa kila mradi, kwenye folda katika kompyuta yako: unachokifanyia kazi, ulichoamua, na kinachofuata. Kila mazungumzo mapya huanza kwa kulisoma. Kwa hiyo unaweza kuanza upya mara nyingi upendavyo, na hutalazimika kueleza kila kitu tena.

Kila kitu katika PersiAlgo hufuata kanuni moja: **usipoteze chochote muhimu, usipakie chochote kisicho muhimu.** Kila neno analosoma Claude hugharimu muda na tokeni, na vivyo hivyo kila dakika unayotumia kueleza mambo upya. PersiAlgo huifanya kazi yako iendelee bila kukatika kutoka mazungumzo moja hadi jingine, na kwenda sambamba pale mengi yanapokuwa wazi kwa wakati mmoja, huku Claude akisoma kidogo kadiri iwezekanavyo. ([Kinachokuokolea](#what-it-saves-you))

Pia hutambua kinachoharibika na hupendekeza njia za kujiboresha. Hakuna kinachobadilika bila idhini yako.

> [!NOTE]
> Toleo 0.2, bado linajaribiwa. Tarajia mabadiliko.

**Ungependa kuanzia wapi?**
- 👀 [Nina hamu tu: hiki ni nini?](#what-it-does)
- ⏱️ [Nataka kukijaribu (takriban dakika 5)](#try-it-in-5-minutes)
- 🗂️ [Ninakitumia kwenye miradi yangu](#everyday-use)
- 🍴 [Nataka toleo langu mwenyewe la PersiAlgo](#make-it-yours)
- 🛠️ [Mimi ni msanidi programu](#for-developers)

---

## <a name="what-it-does"></a>Kinachofanya

<table>
<tr>
<th width="50%">Bila PersiAlgo</th>
<th width="50%">Na PersiAlgo</th>
</tr>
<tr>
<td valign="top">Unafanya kazi na Claude juu ya jambo fulani kwa saa moja. Mazungumzo yanarefuka, Claude anaanza kupoteza mwelekeo, na kila jibu linagharimu zaidi kwa sababu Claude husoma upya mazungumzo yote kila mara. Unaanzisha mazungumzo mapya, na Claude hajui kabisa ulichokuwa ukifanya.</td>
<td valign="top">Unapofanya kazi, Claude huweka muhtasari wa ukurasa mmoja wa hali ya mambo, pamoja na shajara ya maamuzi. Kazi inapokamilika, Claude husema <b>"↻ Good reset point"</b>. Unaanzisha mazungumzo mapya, na Claude anaendelea pale ulipoishia, kwa sababu anaanzia kwenye daftari badala ya mazungumzo ya zamani.</td>
</tr>
</table>

### <a name="how-it-works"></a>Jinsi kinavyofanya kazi

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 Unazungumza na Claude"] --> B["📓 Claude husasisha daftari<br/>kadiri unavyoendelea"]
    B --> C{"Kazi imekamilika, au<br/>mazungumzo yamerefuka?"}
    C -- "bado" --> A
    C -- "ndiyo" --> D["↻ Good reset point:<br/>unaandika /clear"]
    D --> E["✨ Mazungumzo mapya husoma<br/>daftari na mabadilishano yako<br/>matatu ya mwisho"]
    E --> A
```

### <a name="what-it-saves-you"></a>Kinachokuokolea
- **Kueleza upya.** Mazungumzo mapya huanzia kwenye daftari, kwa hiyo husimulii mradi tena, na Claude hatumii majibu yake ya kwanza kutafuta hali ya mambo ilivyo.
- **Mazungumzo yaliyovimba.** Claude husoma upya mazungumzo yote kabla ya kila jibu, kwa hiyo mazungumzo marefu hugharimu zaidi kila mara na huchanganyikiwa. PersiAlgo hukuambia wakati wa kuanza upya, na hakuna kitu muhimu kinachopotea unapofanya hivyo.
- **Kile ambacho ubanaji hutupa.** Mazungumzo yanapojaa, Claude Code huyabana: huandika muhtasari wake wa yaliyotangulia, na maelezo uliyoyahitaji yanaweza kupotea. Ukiwa na PersiAlgo badala yake unaanza upya wakati mzuri, na kinachohamishwa kiliandikwa kwa makusudi, mahali unapoweza kukisoma na kukirekebisha. Ubanaji ukitokea hata hivyo, Claude husoma daftari tena pamoja na ujumbe wako unaofuata.
- **Kusoma kupita kiasi.** Claude huanza na faili chache ndogo na hufungua kitu kingine tu pale swali lako linapokihitaji. Hutafuta ndani ya shajara badala ya kuisoma yote.
- **Mazungumzo yasiyolingana.** Mazungumzo kadhaa yaliyo wazi kwenye mradi mmoja hushiriki daftari moja, hupokezana kulisasisha na huona kazi mpya ya kila mmoja, kwa hiyo yote huwa na habari sawa.

Hupima pande zote mbili: tokeni chache zinastahili kutumika zikikuokoa na kueleza jambo upya, na hakuna kinachopakiwa "endapo tu".

### <a name="how-is-this-different-from-claudes-own-memory"></a>Hii inatofautianaje na kumbukumbu ya Claude mwenyewe?

Claude tayari hukumbuka baadhi ya mambo. PersiAlgo hufanya kazi tofauti, na hufanya kazi pamoja na hizo nyingine. Huhitaji kuzima chochote.

|  | Kumbukumbu ya programu ya Claude (Chat) | Kumbukumbu ya Claude Code yenyewe | PersiAlgo |
|---|---|---|---|
| **Imeundwa kwa ajili ya** | Kuzungumza kwenye programu ya Claude | Claude Code, katika miradi yako yote | Claude Code, mradi mmoja kwa wakati |
| **Inachohifadhi** | Mada kukuhusu: nafasi yako, mapendeleo yako, kazi yako inayoendelea | Kanuni unazomwandikia Claude (CLAUDE.md), na maelezo ambayo Claude huweka kukuhusu wewe na miradi yako | Mahali mradi huu ulipo sasa hivi, maamuzi na sababu zake, kilichoharibika, na shajara ya neno kwa neno ya kila mabadilishano |
| **Inapohifadhiwa** | Kwenye akaunti yako ya Claude | CLAUDE.md iko kwenye mradi wako. Maelezo ya Claude mwenyewe yako kwenye folda iliyofichwa ndani ya folda yako ya nyumbani | Folda ya `persi` ndani ya mradi wako, kando ya kazi yako |
| **Mazungumzo mapya huanza na** | Inachokumbuka kukuhusu | Kanuni zako na maelezo ya Claude | Hali ya sasa ya mradi, pamoja na mabadilishano yako matatu ya mwisho |
| **Hukuambia wakati wa kuanza upya** | ❌ Hapana | ❌ Hapana | ✅ Ndiyo |
| **Hujiboresha** | ❌ Hapana | ❌ Hapana | ✅ Hupendekeza mabadiliko kwake yenyewe, nawe unaidhinisha kila moja |

Kwa ufupi: kumbukumbu ya Claude ni kuhusu **wewe**. PersiAlgo ni kuhusu **mradi**: ulipo leo, kilichoamuliwa na kinachofuata.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>Na inatofautianaje na zana nyingine za kumbukumbu?

Watu wamebuni njia nyingi za kuwapa wasaidizi wa AI kumbukumbu. Nyingi ziko katika mojawapo ya aina nne.

<details>
<summary><b>Linganisha aina nne</b></summary>

| Aina | Mifano | Jinsi kinavyofanya kazi | Ikilinganishwa na PersiAlgo |
|---|---|---|---|
| **Faili za kanuni unazoandika** | CLAUDE.md, AGENTS.md, kanuni za Cursor | Faili la maandishi lenye maagizo ambalo msaidizi husoma mwanzoni | Nzuri sana kwa kanuni za kudumu kama "always reply in British English". Haifuatilii kazi yako imefika wapi, isipokuwa uiandike upya mwenyewe. PersiAlgo huongeza mstari mmoja kwenye CLAUDE.md na huweka sehemu inayobadilika ndani ya `persi` |
| **Faili za daftari unazoiomba isasishe** | Memory Bank ya Cline | Faili chache za maandishi. Unasema "update memory bank" unapotaka zionyeshwe upya | Ndugu wa karibu zaidi wa PersiAlgo: faili za kawaida unazoweza kusoma. Tofauti ni: PersiAlgo husasisha daftari lake unapoendelea bila kuombwa, huandika shajara yenyewe, na hukuambia wakati wa kuanza upya |
| **Maelezo ambayo msaidizi huweka mwenyewe** | Kumbukumbu ya kiotomatiki ya Claude Code | Msaidizi huamua cha kuhifadhi, kwenye folda iliyofichwa nje ya mradi wako | Hakuna utunzaji kabisa, lakini haionekani. Daftari la PersiAlgo liko ndani ya mradi, mahali unapoweza kuliona, kulihariri na kuondoka nalo |
| **Hifadhidata za kumbukumbu** | Programu-jalizi ya claude-mem. Kwa wasanidi wanaojenga programu: Mem0, Zep, Letta | Hunasa kinachotokea kwenye hifadhidata na baadaye hurudisha vipande vinavyohusika | Zenye nguvu na za kiotomatiki, lakini huwezi kuzifungua tu na kurekebisha mstari, na baadhi zinahitaji programu ya ziada inayoendeshwa chinichini. PersiAlgo ni faili za maandishi ya kawaida tu, hakuna kingine |

</details>

Kinachoitofautisha PersiAlgo ni mchanganyiko huu: daftari unaloweza kusoma, linalosasishwa kwa ajili yako, linalopakia kinachohusika tu, linalokuambia wakati wa kuanza upya, na linaloboreka kwa idhini yako.

**Naweza kuitumia pamoja na nyingine?** Faili za kanuni na kumbukumbu ya Claude mwenyewe: ndiyo, PersiAlgo imeundwa kufanya kazi kando yake. Humwambia Claude aweke maelezo ya mradi ndani ya `persi` na ukweli kukuhusu kwenye kumbukumbu ya Claude mwenyewe, kwa hiyo hakuna kinachohifadhiwa mara mbili. Programu-jalizi nyingine ya kumbukumbu inawezekana, lakini hapo mifumo miwili hupakia maelezo mwanzoni mwa kila mazungumzo, yaani Claude husoma zaidi na huenda dokezo lilelile likawa mahali pawili. Jaribu moja baada ya jingine. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>Je, ni salama? Inagharimu kiasi gani?
- 🔒 **Daftari lako hubaki kwenye kompyuta yako.** Ni faili za maandishi ya kawaida kwenye folda ya mradi wako. Zifungue, zisome, zihariri.
- 📵 **PersiAlgo haitumi chochote popote yenyewe.** Kitu pekee kinachoweza kutoka kwenye kompyuta yako ni wazo la uboreshaji unalochagua kushiriki. Unaona maandishi kamili kwanza, na hakuna kinachoondoka bila idhini yako.
- 🆓 **Ni bure na chanzo huria** (leseni ya AGPL). Unahitaji Claude Code, inayokuja na mipango ya kulipia ya Claude (Pro na zaidi). Mpango wa bure hauijumuishi.
- 🪶 **Ni nyepesi.** Mwanzoni mwa kila mazungumzo, Claude husoma herufi 10,000 tu za daftari kwa upeo, takriban kurasa tatu. Kuandika shajara hakugharimu chochote, kwa sababu PersiAlgo huiandika bila kumwomba Claude.
- ↩️ **Ni rahisi kuiondoa.** Futa folda ya `persi` na mradi unarudi kama ulivyokuwa.

<p align="right"><a href="#readme-top">↑ Rudi juu</a></p>

---

## <a name="try-it-in-5-minutes"></a>Ijaribu kwa dakika 5

### <a name="what-you-need"></a>Unachohitaji
- **Programu ya Claude ya kompyuta** kwa Mac au Windows ([pakua](https://claude.com/download)), ukiwa umeingia kwenye akaunti.
- **Mpango wa Claude wa kulipia** (Pro au zaidi). Claude Code si sehemu ya mpango wa bure.
- Kichupo cha **Code** kwenye programu hiyo. Hiyo ndiyo Claude Code: sehemu ya Claude inayofanya kazi na faili zilizo kwenye folda katika kompyuta yako.

> [!NOTE]
> **Claude Code pekee.** PersiAlgo ni programu-jalizi ya Claude Code, kwa hiyo hufanya kazi kwenye kichupo cha Code cha programu ya Claude ya kompyuta na kwenye Claude Code ndani ya terminal. Haifanyi kazi kwenye Chat ya programu wala kwenye claude.ai, ambazo haziendeshi programu-jalizi za Claude Code.

### <a name="1-install-it-once"></a>1. Isakinishe (mara moja)
1. Kwenye kichupo cha Code, bofya **+** kando ya kisanduku cha ujumbe, kisha **Plugins**.
2. Chagua **Add marketplace** na uandike `kuialek/persialgo`. (Marketplace ni orodha ya programu-jalizi; hii ina PersiAlgo.)
3. Sakinisha programu-jalizi ya **persialgo**.

> [!IMPORTANT]
> **Isakinishe kwa ajili yako mwenyewe.** Bonyeza **Install** yenyewe, au chagua **Install for me** kwenye menyu yake, ili PersiAlgo iwe kwenye miradi yako yote. Chaguo nyingine mbili, **Install for project (shared)** na **Install for project (personal)**, huweka PersiAlgo kwenye folda moja tu, na upau wa kuiwasha hautaonekana mahali pengine popote.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

Unaweza kuruka programu-jalizi nyingine, **appbuildalgo**, kwa sasa ([ni nini](#add-on-appbuildalgo)).

<details><summary>Unatumia Claude Code kwenye terminal?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. Tengeneza mradi wa mazoezi
Mradi ni folda tu. Tengeneza folda tupu, kwa mfano `trip-planner` ndani ya Documents yako. Kisha anzisha kipindi kipya kwenye kichupo cha Code: bofya kidhibiti cha folda ya mradi, kando ya kichagua mazingira, na uchague folda yako. (Ichague hapo kwenye programu. Kuandika njia ya folda kwenye terminal hakuifungui.) Chagua `trip-planner` yenyewe, si Documents: [kwa nini ni muhimu](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>3. Washa PersiAlgo
Upau ulio juu ya kisanduku cha ujumbe unasema **PersiAlgo isn't on in this project**. Bonyeza **Turn on**.

> [!TIP]
> **Kama hakuna kinachotokea:** andika `/persialgo:init` na ubonyeze Enter. (Hili lilitokea kwenye toleo 0.2.0 na limerekebishwa kwenye 0.2.1.)

Claude atakuuliza kama unataka toleo la **Lite** au **Obsidian**. Sema Lite ([tofauti ni nini?](#lite-or-obsidian)). Kisha atauliza maswali mafupi yasiyozidi matatu: mradi ni nini, unafanya nini sasa, na chochote asichopaswa kufanya kamwe. Sentensi moja kwa kila swali inatosha.

### <a name="4-watch-it-remember"></a>4. Mtazame akikumbuka
1. Mwambie Claude jambo fulani, kwa mfano: *"Ninapanga siku nne Lisbon mwezi Mei. Bajeti €800. Sipendi makumbusho."* Zungumzeni kuhusu hilo kidogo.
2. Andika `/clear` na ubonyeze Enter. Hii huanzisha mazungumzo mapya: yale ya zamani yanatoweka machoni mwa Claude.
3. Uliza: *"Tulikuwa tumefika wapi?"*

Claude anajibu kutoka kwenye daftari: Lisbon, Mei, €800, hakuna makumbusho. Hiyo ndiyo PersiAlgo ikifanya kazi. 🎉

### <a name="what-youll-see"></a>Utakachoona

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| Wapi | Kinachosema | Maana yake |
|---|---|---|
| Juu ya kisanduku cha ujumbe | **PersiAlgo isn't on in this project** pamoja na vitufe viwili, **Turn on** na **Not in this project** | PersiAlgo imesakinishwa lakini bado haijawashwa kwenye folda hii |
| Juu ya kisanduku cha ujumbe, kabla ya ujumbe wako wa kwanza | **PersiAlgo · 2 recent conversations here. Load at start:** pamoja na **Standard**, **All recent** na **None** | Una mazungumzo mengine kwenye mradi huu. Standard hupakia orodha fupi yake (na, baada ya `/clear`, mwisho wa yale uliyoyafuta); All recent hupakia mabadilishano yake mapya zaidi; None haipakii chochote. Ukiipuuza, Standard ndiyo hutumika |
| Chini ya kisanduku cha ujumbe | **PersiAlgo on · 3 since reset · 18% full** | Imewashwa. Namba ya kwanza huhesabu mabadilishano yako tangu ulipoanza upya mara ya mwisho; ya pili inaonyesha mazungumzo haya yamejaa kiasi gani |
| Mwishoni mwa jibu | **↻ Good reset point: type /clear.** | Wakati mzuri wa kuanzisha mazungumzo mapya |
| Mwishoni mwa jibu | **PersiAlgo proposal: … Approve?** | Claude ana wazo la kuboresha PersiAlgo yenyewe. Sema ndiyo au hapana |
| Kwenye folda ya mradi wako | Folda mpya ya **persi** | Daftari ([kilicho ndani](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ Rudi juu</a></p>

---

## <a name="everyday-use"></a>Matumizi ya kila siku

### <a name="the-rhythm"></a>Mdundo
1. **Fungua folda ya mradi wako** kwenye kichupo cha Code na uzungumze kama kawaida.
2. **Claude akisema ↻ Good reset point, andika `/clear`.** Claude husema hivyo kazi inapokamilika, unapobadilisha mada, au mazungumzo yanaporefuka (PersiAlgo humkumbusha baada ya mabadilishano 12, au mazungumzo yanapojaa nusu). Hakuna kitu muhimu kinachopotea.
3. **Rudi wakati wowote,** kesho au mwezi ujao, na uulize *"Tulikuwa tumefika wapi?"*

Weka folda moja kwa kila mradi. Kila moja hupata daftari lake.

### <a name="open-the-projects-own-folder"></a>Fungua folda ya mradi wenyewe
PersiAlgo hufanya kazi kwenye folda ambayo kipindi chako kilifunguliwa nayo, na huweka daftari (`persi`) ndani yake moja kwa moja. Kwa hiyo fungua daima folda ya mradi wenyewe, kwa mfano `~/Documents/trip-planner`:

```
~/Documents/              ✗ si folda iliyo juu yake
└── trip-planner/         ✓ fungua hii
    ├── persi/            ← daftari linaishi hapa
    └── photos/           ✗ si folda iliyo ndani yake
```

- **Si folda iliyo juu yake** (`~/Documents`). PersiAlgo ingeweka daftari moja kwa kila kitu kilicho ndani ya Documents, ikichanganya miradi yako, na isingeona daftari lililo ndani ya `trip-planner`.
- **Si folda iliyo ndani yake** (`~/Documents/trip-planner/photos`). PersiAlgo hutafuta daftari ndani ya `photos`, hailioni, na hujitolea kuwashwa hapo, jambo ambalo lingeanzisha daftari la pili. Ukiona **PersiAlgo isn't on in this project** kwenye folda unayojua imewashwa, huenda umefungua folda isiyo sahihi.

Unaweza kuwa na mazungumzo kadhaa yaliyo wazi kwenye mradi mmoja kwa wakati mmoja. Kila moja huweka shajara yake na hesabu yake, na hushiriki daftari: hupokezana kubadilisha `state.md`, na Claude huarifiwa mazungumzo mengine yanapolibadilisha.

### <a name="commands"></a>Amri
Huhitaji kuzikariri. Isipokuwa `/clear` na `/persialgo:scout`, unaweza pia kuomba kwa maneno ya kawaida, kama *"washa PersiAlgo hapa"* au *"tuma wazo hilo kwa mradi wa PersiAlgo"*.

| Andika hiki | Kinachofanya | Wakati wa kukitumia | Nani anaweza kukianzisha |
|---|---|---|---|
| Kitufe cha **Turn on**, au `/persialgo:init` | Huunda daftari la `persi` kwenye folda hii na huuliza maswali machache ili kulijaza | Mara moja kwa kila mradi | Wewe, au Claude unapomwomba |
| Kitufe cha **Not in this project** | Huficha upau wa kuwasha kwenye folda hii kabisa | Kwa folda zisizohitaji daftari. Bado unaweza kuandika `/persialgo:init` hapo baadaye | Wewe |
| `/clear` | Huanzisha mazungumzo mapya. Daftari hubaki | Claude anaposema ↻ Good reset point, au unapohamia jambo jipya | **Wewe tu** |
| `/persialgo:improve` | Hugeuza kilichoharibika kuwa mapendekezo ya kuboresha PersiAlgo, au hutekeleza pendekezo ulilolidhinisha | Baada ya kusema ndiyo kwa **PersiAlgo proposal**, au mara kwa mara kukagua kilichoharibika | Wewe, au Claude unaposema ndiyo |
| `/persialgo:share` | Hutuma wazo moja la uboreshaji kwa mradi wa PersiAlgo kwenye GitHub, baada ya ukaguzi wa faragha na idhini yako ([maelezo](#2-share-ideas-back)) | Unapotaka PersiAlgo ya kila mtu nayo iboreke | Wewe, au Claude unaposema ndiyo |
| `/persialgo:scout` | Hutafuta mtandaoni yaliyo mapya kwenye zana za AI na hujadili jinsi PersiAlgo ingeweza kuyatumia. Hupendekeza tu; haibadilishi chochote kamwe | Mara kwa mara, tuseme mara moja kwa mwezi | **Wewe tu**: iandike mwenyewe |
| `/appbuildalgo:build` *cha kujenga* | Hujenga kipengele hatua kwa hatua, na ukaguzi njiani ([nyongeza](#add-on-appbuildalgo)) | Kazi kubwa zaidi za ujenzi, kama umesakinisha nyongeza | Wewe, au Claude unapomwomba |

### <a name="whats-in-the-persi-folder"></a>Kilichomo kwenye folda ya persi
| Faili | Ni nini | Unaweza kuihariri? |
|---|---|---|
| `state.md` | Ukurasa mmoja: mradi ni nini, kinachoendelea sasa, kinachofuata, maswali yaliyo wazi, mambo ya kuepuka. Claude huusasisha kadiri kazi inavyosonga mbele | Ndiyo. Kama kuna kosa, lirekebishe, au mwambie Claude |
| `CONTEXT-MAP.md` | Vibao vya mwelekeo kwa Claude: "tukizungumza kuhusu X, angalia Y". Claude hufungua faili tu kibao chake kinapolingana, kwa hiyo hasomi kila kitu kila mara | Ndiyo. Au sema *"ongeza kibao: tukizungumza kuhusu bajeti, angalia budget.md"* |
| `decisions.md` | Shajara ya maamuzi na sababu zake. Huongezewa tu | Ongeza ukipenda; usiandike upya mistari ya zamani |
| `friction-log.md` | Mambo yaliyoharibika, kama Claude kuelewa vibaya au kurudia kazi. PersiAlgo hujifunza kutoka kwayo | Ongeza ukipenda |
| `thread.md` | Mabadilishano matatu mapya zaidi katika mazungumzo yako hapa, huandikwa kiotomatiki | Iache: PersiAlgo huiandika |
| `log/` | Shajara ya neno kwa neno ya kila mabadilishano, faili moja kwa kila mazungumzo na kila siku | Iache: PersiAlgo huiandika |
| `settings.json` | Kiasi ambacho PersiAlgo hupakia mwanzoni mwa kila mazungumzo (`limits`, kwa herufi, 500 hadi 30,000), na inachopakia kutoka mazungumzo yako mengine (`recentAtStart`: `auto`, `all` au `none`). Mipaka ya juu zaidi hugharimu tokeni zaidi katika kila mazungumzo | Ndiyo. Miradi iliyoanzishwa kabla ya 0.2.2 haina faili hili: linakili kutoka kwenye kiolezo, au umwombe Claude |
| `PRIVATE.md` | Hiari. Likiwepo, PersiAlgo haitajitolea kamwe kushiriki chochote kutoka kwenye mradi huu | Liunde au ulifute |
| `OBSIDIAN.md` | Hiari. Huwasha toleo la Obsidian | Liunde au ulifute |

### <a name="lite-or-obsidian"></a>Lite au Obsidian?
- **Lite** (chaguo-msingi): faili za maandishi ya kawaida. Hufunguka kwenye programu yoyote, na GitHub huzionyesha vizuri.
- **Obsidian**: faili zilezile, pamoja na ramani ya mawazo ya vibao vyako (`persi/map.canvas`) kwa ajili ya programu ya kumbukumbu [Obsidian](https://obsidian.md). PersiAlgo huichora upya baada ya kila jibu. Kubadilisha, ongeza au futa `persi/OBSIDIAN.md`.

Matoleo yote mawili hutumia daftari moja, kwa hiyo kila uboreshaji husaidia yote mawili.

### <a name="private-projects"></a>Miradi binafsi
- PersiAlgo yenyewe haitumi daftari lako popote kamwe.
- Ikiwa mradi wako uko kwenye git na unausukuma (push) mahali fulani, `state.md`, `decisions.md` na kurasa nyingine za daftari huenda nao, kwa sababu ni sehemu ya mradi. Shajara ya neno kwa neno (`log/`, `thread.md`) hubaki kwenye kompyuta yako kwa chaguo-msingi.
- Hutaki kamwe kuulizwa kuhusu kushiriki kutoka kwenye mradi fulani? Jibu **Never from this project** unapoulizwa, au unda `persi/PRIVATE.md`.

### <a name="add-on-appbuildalgo"></a>Nyongeza: appBuildAlgo
Kwa kujenga programu au msimbo. Unaeleza unachotaka, na wasaidizi wanne hupokezana:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 Mkosoaji<br/>hukagua mpango,<br/>hukuuliza kisichoeleweka"] --> B["🔨 Mjenzi<br/>hukijenga"]
    B --> V["🧪 Mthibitishaji<br/>hukijaribu"]
    V -- "kinashindwa (hadi mizunguko 3)" --> B
    V -- "kinapita" --> D["📝 Mwandishi<br/>huandika kilichofanyika"]
```

Kabla ya hatua zenye hatari hukuuliza, akitumia orodha unayoidhibiti ndani ya `persi/APPROVALS.md`. Inahitaji PersiAlgo iwe imewashwa kwenye mradi. Sakinisha **appbuildalgo** kutoka marketplace hiyohiyo, kisha andika `/appbuildalgo:build` na useme unachotaka kijengwe.

### <a name="turning-it-off"></a>Kuizima
- **Kwenye mradi mmoja:** futa au ubadilishe jina la folda ya `persi`. PersiAlgo pia iliongeza mstari mmoja kwenye `CLAUDE.md` unaoelekeza kwenye daftari; unaweza kuufuta mstari huo pia.
- **Kila mahali:** bofya **+** → **Plugins** → **Manage plugins**, tafuta persialgo na uiondoe. Programu huuliza **Remove plugin?** kabla ya kuondoa chochote. Kuondoa marketplace ya **persialgo** hufanya hivyohivyo kwa hatua moja, kwa sababu kuondoa marketplace huondoa pia programu-jalizi zake. Kwenye terminal: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>Kama kuna kitu kisicho sawa
- **Turn on haikufanya chochote:** andika `/persialgo:init` na ubonyeze Enter. Kusasisha PersiAlgo hadi 0.2.1 au zaidi hurekebisha kitufe.
- **Hakuna mstari wa "PersiAlgo on" chini ya kisanduku cha ujumbe:** huonekana tu kwenye folda ambazo PersiAlgo imewashwa. Andika `/clear` na uangalie tena baada ya jibu linalofuata la Claude.
- **PersiAlgo haionekani kwenye miradi yangu mingine:** huenda ilisakinishwa kwa mradi mmoja tu. Iondoe, kisha uisakinishe tena kwa **Install** au **Install for me**.
- **Claude anaonekana kusahau kitu:** uliza *"persi/state.md inasema nini?"* Claude akijibu bila kufungua faili, PersiAlgo inafanya kazi na ukurasa umepitwa na wakati tu. Sema *"sasisha state.md kwa tulipofika"*.
- **Bado umekwama?** Muulize Claude *"Je, PersiAlgo imepakiwa kwenye mazungumzo haya?"* Anaweza kuona kama daftari la PersiAlgo limefika.

<p align="right"><a href="#readme-top">↑ Rudi juu</a></p>

---

## <a name="make-it-yours"></a>Ifanye iwe yako

Kuna hatua tatu, na unaweza kusimama kwenye yoyote.

### <a name="1-shape-it-as-you-go-no-setup"></a>1. Iunde unapoendelea (bila usanidi)
- **Jibu mapendekezo.** Kila **PersiAlgo proposal: … Approve?** hutokana na kitu kilichoharibika kwako. Ukisema ndiyo, Claude huendesha `/persialgo:improve`. PersiAlgo iliyosakinishwa hubadilishwa kila inaposasishwa, kwa hiyo haiwezi kujibadilisha yenyewe. Badala yake, Claude hujitolea kutuma wazo kwa mradi (hatua ya 2). Ukishapata nakala yako mwenyewe (hatua ya 3), ndiyo moja hubadilisha nakala yako moja kwa moja.
- **Ongeza vibao** kwenye `CONTEXT-MAP.md` kwa faili unazorudia mara kwa mara.
- **Endesha `/persialgo:scout`** mara kwa mara usikie yaliyo mapya kwenye zana za AI yanayoweza kusaidia.

### <a name="2-share-ideas-back"></a>2. Rudisha mawazo
Unapoidhinisha pendekezo, PersiAlgo inaweza kulituma kwa mradi kama wazo la umma ("issue" ya GitHub) ambalo mtu yeyote anaweza kusoma. Kwa njia hiyo kila nakala husaidia kuboresha PersiAlgo.
- Claude huuliza kwanza, na hukuonyesha maandishi kamili kabla chochote hakijaondoka. Kila ndiyo inahusu wazo moja.
- Maandishi huelezea tatizo kwa maneno ya jumla tu. Ukaguzi uliojengewa ndani hunasa njia za faili, majina ya miradi na ya watu, anwani za barua pepe, viungo na funguo, na huziondoa kabla hujaulizwa.
- Unaituma wewe mwenyewe: Claude hukupa kiungo cha ukurasa wa GitHub uliojazwa tayari, na hakuna kinachotumwa hadi ubonyeze **Submit**. Unahitaji akaunti ya bure ya GitHub. (Ukitumia zana ya mstari wa amri ya GitHub, Claude anaweza kukutumia baada ya ndiyo yako.)

### <a name="3-get-your-own-copy"></a>3. Pata nakala yako mwenyewe
Kuwa na nakala yako mwenyewe kunamaanisha ndiyo kwa pendekezo hubadilisha PersiAlgo yako papo hapo, unaamua kinachoingia, na unaweza kushiriki toleo lako na wengine.

**Kwa nini nakala kwenye kompyuta yako, si kwenye GitHub tu:** unaposakinisha programu-jalizi, programu huweka nakala yake na kuibadilisha kila inaposasishwa, kwa hiyo PersiAlgo haiwezi kubadilisha nakala hiyo. Ili kujiboresha, PersiAlgo inahitaji nakala ambayo programu huipakia moja kwa moja kutoka kwenye folda yako. Fork yako kwenye GitHub ndipo nakala hiyo huhifadhiwa na kushirikiwa.

> [!NOTE]
> **Leseni kwa maneno rahisi:** unaweza kutumia PersiAlgo, kuibadilisha na kuishiriki. Ukishiriki toleo lililobadilishwa, lishiriki chini ya leseni ileile (AGPL-3.0-or-later), pamoja na msimbo wake wa chanzo. Ukiendesha toleo lililobadilishwa kwa ajili ya watu wengine kupitia mtandao, kwa mfano ndani ya huduma ya mtandaoni, wape msimbo wake wa chanzo pia.

**Utahitaji** akaunti ya bure ya GitHub.

1. **Tengeneza nakala yako kwenye GitHub.** Fungua [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) na ubonyeze **Fork**. Sasa una `github.com/YOUR-NAME/persialgo`.
2. **Mwache Claude aisanidi.** Fungua kichupo cha Code kwenye folda yoyote na useme:
   > *Nimefanya fork ya PersiAlgo kwenye github.com/YOUR-NAME/persialgo. Ipakue kwenye folda iitwayo persialgo ndani ya folda yangu ya nyumbani, na uweke mambo ili programu ya Claude ipakie nakala yangu badala ya ile iliyosakinishwa. Eleza kila hatua kabla ya kuifanya.*

   Claude atapakua nakala yako na kuunganisha folda yake ya programu-jalizi ndani ya `~/.claude/skills/`, ambapo programu huchukua programu-jalizi binafsi katika kila kipindi kipya. Pia ataondoa PersiAlgo iliyosakinishwa: maadamu hiyo imesakinishwa, inapewa kipaumbele na nakala yako hupuuzwa. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **Hakikisha imefanya kazi.** Anzisha mazungumzo mapya na uulize *"Ni nakala ipi ya PersiAlgo imepakiwa?"* Claude anaweza kuona folda ilikopakiwa kutoka. Mabadiliko kwenye nakala yako huanza kutumika kuanzia mazungumzo yako mapya yanayofuata.

**Kuanzia hapo:**
- Unaposema ndiyo kwa pendekezo, Claude hubadilisha nakala yako na kuihifadhi kama hatua unayoweza kutendua. Mazungumzo yako yanayofuata hutumia toleo jipya.
- Ili kuhifadhi mabadiliko yako kwenye GitHub, sema *"sukuma mabadiliko yangu ya PersiAlgo kwenye fork yangu"*.
- Ili kupendekeza badiliko kwa mradi asilia, sema *"fungua pull request kwa badiliko hilo"*. Kanuni zilezile za faragha za kushiriki zinatumika.
- Ili kupata mapya kutoka kwa asilia, sema *"leta mabadiliko mapya kutoka kuialek/persialgo na uniambie kilichobadilika"*.

<details>
<summary><b>Kushiriki toleo lako na wengine</b></summary>

Wanaongeza `YOUR-NAME/persialgo` kama marketplace na kusakinisha **persialgo** kutoka humo, sawa kabisa na kwenye [Isakinishe](#1-install-it-once). Kwenye terminal, ni mstari mmoja: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

Kama tayari wana PersiAlgo, kwanza wanaondoa marketplace ya **persialgo**, kama kwenye [Kuizima](#turning-it-off) (au `/plugin marketplace remove persialgo` kwenye terminal). Marketplace yako ina jina sawa na la asilia, na Claude Code haitaongeza marketplace ya pili kwa jina ambalo tayari limechukuliwa. Kuiondoa huondoa PersiAlgo, lakini miradi yao hubaki na folda zao za `persi`, kwa hiyo maelezo yao hubaki. Ili kurudi kwenye asilia baadaye, wanafanya hivyohivyo na `kuialek/persialgo`.

Kila badiliko linahitaji namba mpya ya toleo, la sivyo waliosakinisha toleo lako hawatalipata. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ Rudi juu</a></p>

---

## <a name="for-developers"></a>Kwa wasanidi programu

### <a name="layout"></a>Mpangilio
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
Jinsi inavyofanya kazi, na nyota ya kaskazini inayotumika kupima kila badiliko: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). Anachoambiwa Claude kila zamu: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). Kanuni ambazo kujiboresha hakuwezi kuzigusa kamwe: [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>Kuendesha kutoka kwenye clone
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` ni bendera ya terminal kwa kipindi kimoja tu. Kwenye programu ya kompyuta, badala yake unganisha folda ya programu-jalizi ndani ya `~/.claude/skills/`: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. Hupakiwa kama `persialgo@skills-dir` katika kila kipindi kipya, kwenye programu na terminal pia. Kwa njia yoyote, ondoa kwanza nakala ya marketplace: programu-jalizi iliyosakinishwa yenye jina lilelile hupewa kipaumbele, na nakala nyingine hurukwa. Ndani ya clone, `/persialgo:improve` hugeuza mapendekezo yaliyoidhinishwa kuwa commits zenye kipengele cha CHANGELOG na kuongezwa kwa toleo la kiraka.

### <a name="tests"></a>Majaribio
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>Kutoa matoleo
`plugin.json` huweka toleo, linalobana nakala zilizosakinishwa kwenye toleo hilo: badiliko hufika kwa watumiaji tu toleo linapopanda. Marketplace za wahusika wengine hazijisasishi zenyewe kwa chaguo-msingi, kwa hiyo watumiaji huisasisha wenyewe (kwenye skrini ya Plugins ya programu, au `claude plugin update persialgo@persialgo`), kisha huendesha `/reload-plugins` au huwasha upya.

### <a name="project-memory-layout"></a>Mpangilio wa kumbukumbu ya mradi
<details>
<summary>Kila faili ndani ya <code>persi/</code> hufanya nini, na zipi git huzipuuza</summary>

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

### <a name="troubleshooting-technical"></a>Utatuzi wa matatizo (kiufundi)
- Tangu v0.2 PersiAlgo huendeshwa ndani ya Claude Code kama mod na haihitaji Node.js, kwa hiyo hitilafu ya "node not found" haiwezi kutoka kwake.
- Kwenye kipindi cha terminal, `/context` baada ya `/clear` huonyesha jinsi kumbukumbu iliyopakiwa upya ilivyo ndogo, na `claude --debug` hurekodi hook yoyote ya PersiAlgo iliyoshindwa.

### <a name="translations"></a>Tafsiri
README ya Kiingereza ndiyo rejea. Tafsiri zilizo kwenye [`i18n/`](./) hufuata sehemu zake moja baada ya nyingine, na huhifadhi amri, majina ya faili na viungo kama vilivyo huko. Zinaweza kuchelewa: zikitofautiana, Kiingereza ndicho sahihi. Umeona kosa katika lugha yako? Fungua issue au pull request.

Hali ya kila tafsiri, na jinsi ya kuikagua au kuisasisha: [i18n/README.md](README.md).

### <a name="contributing"></a>Kuchangia
Tazama [CONTRIBUTING.md](../CONTRIBUTING.md). Michango huingia chini ya leseni ileile, kila pull request hutaja tatizo inalorekebisha, tabia mpya hupimwa kwa nyota ya kaskazini (usipoteze chochote muhimu, usipakie chochote kisicho muhimu), na hakuna kinachoruhusiwa kwenda kinyume nayo, na issues ndizo orodha ya umma ya mapendekezo.

## <a name="license"></a>Leseni
AGPL-3.0-or-later (GNU Affero General Public License, toleo la 3 au toleo lolote la baadaye). Tazama [LICENSE](../LICENSE). Matoleo hadi 0.2.2 yalitolewa chini ya GPL-3.0-or-later, na yanabaki chini yake.

<p align="right"><a href="#readme-top">↑ Rudi juu</a></p>
