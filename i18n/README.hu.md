<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude felejt. A PersiAlgo ad neki egy jegyzetfüzetet.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Needs a native check](https://img.shields.io/badge/translation-needs_native_check-e3a008)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · **Magyar** · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!NOTE]
> 🔍 **Anyanyelvi ellenőrzésre vár.** Ezt a fordítást még egyetlen anyanyelvi beszélő sem ellenőrizte. Ha valami furcsán hangzik, nyiss egy issue-t vagy pull requestet.
>
> Az angol README-ből fordítva, MI segítségével. A gombok és a képernyőn megjelenő üzenetek angolul maradtak, ahogy látni fogod őket. Az angol változat az irányadó, és frissebb is lehet. A PersiAlgo 0.2.3 verziójához fordítva.

A hosszú beszélgetések Claude-dal lelassulnak és összekuszálódnak, egy új beszélgetés pedig nulláról indul. A PersiAlgo minden projekthez rövid jegyzetfüzetet vezet egy mappában a gépeden: min dolgozol, mit döntöttél el, mi jön ezután. Minden új beszélgetés azzal kezdődik, hogy elolvassa. Így bármilyen gyakran kezdhetsz újra, és soha többé nem kell mindent elölről elmagyaráznod.

A PersiAlgóban minden egyetlen szabályt követ: **semmit ne veszíts el, ami számít, semmit ne tölts be, ami nem.** Minden szó, amit Claude elolvas, időbe és tokenbe kerül, és ugyanígy minden perc, amit az újbóli magyarázkodással töltesz. A PersiAlgo egyik beszélgetésből a másikba folytonosan viszi a munkádat, és összhangban tartja, ha egyszerre több is nyitva van, miközben Claude a lehető legkevesebbet olvas. ([Mit spórol meg neked](#what-it-saves-you))

Azt is észreveszi, mi megy félre, és javaslatokat tesz arra, hogyan fejlesztheti önmagát. A beleegyezésed nélkül semmi sem változik.

> [!NOTE]
> 0.2-es verzió, még tesztelés alatt. Változásokra számíts.

**Hol szeretnéd kezdeni?**
- 👀 [Csak kíváncsi vagyok: mi ez?](#what-it-does)
- ⏱️ [Ki akarom próbálni (kb. 5 perc)](#try-it-in-5-minutes)
- 🗂️ [A projektjeimben használom](#everyday-use)
- 🍴 [Saját PersiAlgo-változatot szeretnék](#make-it-yours)
- 🛠️ [Fejlesztő vagyok](#for-developers)

---

## <a name="what-it-does"></a>Mit csinál

<table>
<tr>
<th width="50%">PersiAlgo nélkül</th>
<th width="50%">PersiAlgóval</th>
</tr>
<tr>
<td valign="top">Egy órán át dolgozol Claude-dal valamin. A beszélgetés hosszúra nyúlik, Claude kezdi elveszíteni a fonalat, és minden válasz többe kerül, mert Claude minden alkalommal újraolvassa az egész beszélgetést. Új beszélgetést kezdesz, és Claude-nak fogalma sincs, min dolgoztál.</td>
<td valign="top">Miközben dolgozol, Claude egyoldalas összefoglalót vezet arról, hol tartanak a dolgok, és mellé egy döntésnaplót. Amikor egy feladat elkészül, Claude azt mondja: <b>"↻ Good reset point"</b>. Új beszélgetést kezdesz, és Claude ott folytatja, ahol abbahagytad, mert a jegyzetfüzetből indul, nem a régi beszélgetésből.</td>
</tr>
</table>

### <a name="how-it-works"></a>Hogyan működik

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 Beszélgetsz Claude-dal"] --> B["📓 Claude menet közben<br/>naprakészen tartja a füzetet"]
    B --> C{"Kész a feladat, vagy<br/>túl hosszú a beszélgetés?"}
    C -- "még nem" --> A
    C -- "igen" --> D["↻ Good reset point:<br/>beírod: /clear"]
    D --> E["✨ Egy új beszélgetés elolvassa<br/>a füzetet és az utolsó<br/>három váltásodat"]
    E --> A
```

### <a name="what-it-saves-you"></a>Mit spórol meg neked
- **Az újbóli magyarázkodást.** Az új beszélgetés a jegyzetfüzetből indul, így nem kell újra elmesélned a projektet, és Claude sem az első válaszait tölti azzal, hogy kiderítse, hol tartanak a dolgok.
- **A felfúvódott beszélgetéseket.** Claude minden válasz előtt újraolvassa az egész beszélgetést, így egy hosszú beszélgetés minden alkalommal többe kerül, és összezavarodik. A PersiAlgo szól, mikor érdemes újrakezdeni, és ilyenkor semmi fontos nem vész el.
- **Amit a tömörítés kidob.** Amikor egy beszélgetés megtelik, a Claude Code tömöríti: saját összefoglalót ír az addigiakról, és a szükséges részletek elveszhetnek. A PersiAlgóval ehelyett jó pillanatban kezdesz újra, és ami átkerül, azt szándékosan írták le, olyan helyre, ahol elolvashatod és kijavíthatod. Ha a tömörítés mégis megtörténik, Claude a következő üzeneteddel újra elolvassa a jegyzetfüzetet.
- **A túl sok olvasást.** Claude néhány kis fájllal kezd, és mást csak akkor nyit meg, ha a kérdésed megkívánja. A naplóban keres, ahelyett hogy végigolvasná.
- **Az elcsúszó beszélgetéseket.** Egy projektben nyitott több beszélgetés egy közös jegyzetfüzetet használ, felváltva frissítik, és látják egymás legfrissebb munkáját, így mind ugyanott tartanak.

Mindkét oldalt mérlegeli: megéri pár tokent elkölteni, ha megkímél egy újabb magyarázattól, és semmi sem töltődik be „biztos, ami biztos” alapon.

### <a name="how-is-this-different-from-claudes-own-memory"></a>Miben más ez, mint Claude saját memóriája?

Claude már most is megjegyez néhány dolgot. A PersiAlgo más munkát végez, és a többiek mellett működik. Semmit sem kell kikapcsolnod.

|  | A Claude alkalmazás memóriája (Chat) | A Claude Code saját memóriája | PersiAlgo |
|---|---|---|---|
| **Mire készült** | Csevegésre a Claude alkalmazásban | Claude Code, az összes projektedben | Claude Code, egyszerre egy projekt |
| **Mit őriz meg** | Rólad szóló témákat: a szerepedet, a beállításaidat, a folyamatban lévő munkádat | A Claude-nak írt szabályaidat (CLAUDE.md), és a jegyzeteket, amelyeket Claude rólad és a projektjeidről vezet | Hol tart most ez a projekt, a döntéseket és az okaikat, mi ment félre, és minden váltás szó szerinti naplóját |
| **Hol tárolódik** | A Claude-fiókodban | A CLAUDE.md a projektedben van. Claude saját jegyzetei a saját mappád egy rejtett mappájában vannak | Egy `persi` mappa a projekteden belül, közvetlenül a munkád mellett |
| **Egy új beszélgetés ezzel indul** | Amit rólad megjegyzett | A szabályaid és Claude jegyzetei | A projekt jelenlegi állapota, plusz az utolsó három váltásod |
| **Szól, mikor kezdj újra** | ❌ Nem | ❌ Nem | ✅ Igen |
| **Fejleszti önmagát** | ❌ Nem | ❌ Nem | ✅ Változtatásokat javasol önmagán, és te mindegyiket külön jóváhagyod |

Röviden: Claude memóriája **rólad** szól. A PersiAlgo **a projektről**: hol tart ma, mit döntöttek el, és mi jön ezután.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>És miben más, mint a többi memóriaeszköz?

Sokféle módot kitaláltak már arra, hogy az MI-asszisztenseknek memóriát adjanak. A legtöbb négy fajta valamelyikébe tartozik.

<details>
<summary><b>A négy fajta összehasonlítása</b></summary>

| Fajta | Példák | Hogyan működik | A PersiAlgóhoz képest |
|---|---|---|---|
| **Szabályfájlok, amelyeket te írsz** | CLAUDE.md, AGENTS.md, Cursor-szabályok | Egy utasításokat tartalmazó szövegfájl, amelyet az asszisztens az elején elolvas | Kiváló tartós szabályokhoz, például "always reply in British English". Nem követi, hol tart a munkád, hacsak magad át nem írod. A PersiAlgo egy sort ad hozzá a CLAUDE.md-hez, a változó részt pedig a `persi` mappában tartja |
| **Jegyzetfüzet-fájlok, amelyeket frissíttetsz** | A Cline Memory Bankje | Néhány szövegfájl. Azt mondod: "update memory bank", amikor frissíteni szeretnéd őket | A PersiAlgo legközelebbi rokona: egyszerű fájlok, amelyeket elolvashatsz. A különbség: a PersiAlgo kérés nélkül, menet közben frissíti a jegyzetfüzetét, maga vezeti a naplót, és szól, mikor kezdj újra |
| **Jegyzetek, amelyeket az asszisztens magától vezet** | A Claude Code automatikus memóriája | Az asszisztens dönti el, mit ment, egy rejtett mappába a projekteden kívül | Semmi karbantartás, de szem elől rejtve. A PersiAlgo jegyzetfüzete a projektben van, ahol láthatod, szerkesztheted és magaddal viheted |
| **Memória-adatbázisok** | A claude-mem bővítmény. Alkalmazásokat építő fejlesztőknek: Mem0, Zep, Letta | Adatbázisba rögzíti, ami történik, és később visszahozza a releváns részeket | Erős és automatikus, de nem tudod csak úgy megnyitni és kijavítani egy sorát, és némelyikhez háttérben futó extra szoftver kell. A PersiAlgo csak egyszerű szövegfájl, semmi más |

</details>

A PersiAlgót a kombináció teszi különlegessé: egy olvasható jegyzetfüzet, amelyet helyetted naprakészen tartanak, csak a lényeget tölti be, szól, mikor kezdj újra, és a jóváhagyásoddal egyre jobb lesz.

**Használhatom a többiekkel együtt?** Szabályfájlok és Claude saját memóriája: igen, a PersiAlgo úgy készült, hogy mellettük működjön. Azt mondja Claude-nak, hogy a projektjegyzeteket a `persi` mappában, a rólad szóló tényeket pedig Claude saját memóriájában tartsa, így semmi sem mentődik kétszer. Egy másik memóriabővítmény is lehetséges, de akkor két rendszer tölt be jegyzeteket minden beszélgetés elején, ami több olvasást jelent Claude-nak, és talán ugyanaz a jegyzet két helyen lesz. Egyszerre egyet próbálj ki. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>Biztonságos? Mennyibe kerül?
- 🔒 **A jegyzetfüzeted a gépeden marad.** Egyszerű szövegfájlok a projektmappádban. Nyisd meg, olvasd, szerkeszd őket.
- 📵 **A PersiAlgo soha nem küld magától semmit sehova.** Csak egy olyan fejlesztési ötlet hagyhatja el a gépedet, amelyet te választasz megosztásra. Előbb látod a pontos szöveget, és a beleegyezésed nélkül semmi sem megy el.
- 🆓 **Ingyenes és nyílt forráskódú** (AGPL licenc). Claude Code kell hozzá, amely a fizetős Claude-csomagokkal jár (Pro és afölött). Az ingyenes csomag nem tartalmazza.
- 🪶 **Könnyű.** Minden beszélgetés elején Claude legfeljebb 10 000 karakternyi jegyzetfüzetet olvas, nagyjából három oldalt. A napló vezetése semmibe sem kerül, mert a PersiAlgo úgy írja, hogy nem kéri meg rá Claude-ot.
- ↩️ **Könnyű visszacsinálni.** Töröld a `persi` mappát, és a projekt olyan lesz, mint régen.

<p align="right"><a href="#readme-top">↑ Vissza az elejére</a></p>

---

## <a name="try-it-in-5-minutes"></a>Próbáld ki 5 perc alatt

### <a name="what-you-need"></a>Amire szükséged van
- A **Claude asztali alkalmazás** Macre vagy Windowsra ([letöltés](https://claude.com/download)), bejelentkezve.
- Egy **fizetős Claude-csomag** (Pro vagy magasabb). A Claude Code nem része az ingyenes csomagnak.
- Az alkalmazás **Code** lapja. Ez a Claude Code: a Claude-nak az a része, amely a géped egy mappájában lévő fájlokkal dolgozik.

> [!NOTE]
> **Csak Claude Code-ban.** A PersiAlgo egy Claude Code-bővítmény, így a Claude asztali alkalmazás Code lapján és a terminálban futó Claude Code-ban működik. Az alkalmazás Chat részében és a claude.ai-on nem működik, mert ott nem futnak Claude Code-bővítmények.

### <a name="1-install-it-once"></a>1. Telepítsd (egyszer)
1. A Code lapon kattints az üzenetmező melletti **+** gombra, majd a **Plugins** elemre.
2. Válaszd az **Add marketplace** lehetőséget, és írd be: `kuialek/persialgo`. (A marketplace bővítmények listája; ez tartalmazza a PersiAlgót.)
3. Telepítsd a **persialgo** bővítményt.

> [!IMPORTANT]
> **Saját magadnak telepítsd.** Nyomd meg magát az **Install** gombot, vagy válaszd a menüjéből az **Install for me** lehetőséget, hogy a PersiAlgo az összes projektedben ott legyen. A másik két lehetőség, az **Install for project (shared)** és az **Install for project (personal)**, csak egyetlen mappába teszi a PersiAlgót, és a bekapcsoló sáv máshol sosem jelenik meg.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

A másik bővítményt, az **appbuildalgo**-t egyelőre kihagyhatod ([mi ez](#add-on-appbuildalgo)).

<details><summary>Terminálban használod a Claude Code-ot?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. Készíts egy gyakorlóprojektet
A projekt egyszerűen egy mappa. Hozz létre egy üres mappát, például `trip-planner` néven a Dokumentumok között. Aztán indíts új munkamenetet a Code lapon: kattints a projektmappa-választóra a környezetválasztó mellett, és válaszd ki a mappádat. (Ott válaszd ki, az alkalmazásban. Ha beírod egy mappa útvonalát egy terminálba, attól még nem nyílik meg.) Magát a `trip-planner` mappát válaszd, ne a Dokumentumokat: [miért fontos ez](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>3. Kapcsold be a PersiAlgót
Az üzenetmező fölötti sávon ez áll: **PersiAlgo isn't on in this project**. Nyomd meg a **Turn on** gombot.

> [!TIP]
> **Ha semmi sem történik:** írd be, hogy `/persialgo:init`, és nyomj Entert. (Ez a 0.2.0-s verzióban fordult elő, a 0.2.1-ben javítva.)

Claude megkérdezi, hogy a **Lite** vagy az **Obsidian** kiadást szeretnéd. Mondd, hogy Lite ([mi a különbség?](#lite-or-obsidian)). Utána legfeljebb három rövid kérdést tesz fel: miről szól a projekt, mit csinálsz most, és mit nem szabad soha megtennie. Mindegyikre elég egy mondat.

### <a name="4-watch-it-remember"></a>4. Nézd, ahogy emlékszik
1. Mondj Claude-nak valamit, például: *"Négy napot tervezek Lisszabonban májusban. A keret 800 €. Nem szeretem a múzeumokat."* Beszélgessetek erről egy kicsit.
2. Írd be, hogy `/clear`, és nyomj Entert. Ezzel új beszélgetés indul: a régi eltűnik Claude szeme elől.
3. Kérdezd meg: *"Hol tartottunk?"*

Claude a jegyzetfüzetből válaszol: Lisszabon, május, 800 €, múzeumok nélkül. Így dolgozik a PersiAlgo. 🎉

### <a name="what-youll-see"></a>Amit látni fogsz

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| Hol | Mi áll ott | Mit jelent |
|---|---|---|
| Az üzenetmező fölött | **PersiAlgo isn't on in this project** két gombbal: **Turn on** és **Not in this project** | A PersiAlgo telepítve van, de ebben a mappában még nincs bekapcsolva |
| Az üzenetmező fölött, az első üzeneted előtt | **PersiAlgo · 2 recent conversations here. Load at start:** a **Standard**, **All recent** és **None** lehetőségekkel | Más beszélgetéseid is vannak ebben a projektben. A Standard egy rövid listát tölt be róluk (és `/clear` után a törölt beszélgetés végét); az All recent a legfrissebb váltásaikat tölti be; a None semmit. Ha nem foglalkozol vele, a Standard érvényes |
| Az üzenetmező alatt | **PersiAlgo on · 3 since reset · 18% full** | Be van kapcsolva. Az első szám a legutóbbi újrakezdés óta lezajlott váltásaidat számolja; a második azt mutatja, mennyire telt meg ez a beszélgetés |
| Egy válasz végén | **↻ Good reset point: type /clear.** | Jó pillanat egy új beszélgetés indítására |
| Egy válasz végén | **PersiAlgo proposal: … Approve?** | Claude-nak van egy ötlete magának a PersiAlgónak a fejlesztésére. Mondj igent vagy nemet |
| A projektmappádban | Egy új **persi** mappa | A jegyzetfüzet ([mi van benne](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ Vissza az elejére</a></p>

---

## <a name="everyday-use"></a>Mindennapi használat

### <a name="the-rhythm"></a>A ritmus
1. **Nyisd meg a projekted mappáját** a Code lapon, és beszélgess a szokásos módon.
2. **Amikor Claude azt mondja, ↻ Good reset point, írd be: `/clear`.** Claude akkor mondja ezt, amikor egy feladat elkészült, amikor témát váltasz, vagy amikor a beszélgetés hosszúra nyúlt (a PersiAlgo 12 váltás után, vagy amikor a beszélgetés félig megtelt, emlékezteti erre). Semmi fontos nem vész el.
3. **Térj vissza bármikor,** holnap vagy jövő hónapban, és kérdezd meg: *"Hol tartottunk?"*

Projektenként egy mappát használj. Mindegyik saját jegyzetfüzetet kap.

### <a name="open-the-projects-own-folder"></a>A projekt saját mappáját nyisd meg
A PersiAlgo abban a mappában dolgozik, amellyel a munkamenetet megnyitották, és a jegyzetfüzetet (`persi`) közvetlenül abban tartja. Ezért mindig a projekt saját mappáját nyisd meg, például `~/Documents/trip-planner`:

```
~/Documents/              ✗ ne a fölötte lévő mappát
└── trip-planner/         ✓ ezt nyisd meg
    ├── persi/            ← itt lakik a jegyzetfüzet
    └── photos/           ✗ és ne egy benne lévő mappát
```

- **Ne a fölötte lévő mappát** (`~/Documents`). A PersiAlgo egyetlen jegyzetfüzetet vezetne mindenről, ami a Dokumentumokban van, összekeverné a projektjeidet, és nem látná a `trip-planner` mappában lévő jegyzetfüzetet.
- **És ne egy benne lévő mappát** (`~/Documents/trip-planner/photos`). A PersiAlgo a `photos` mappában keresi a jegyzetfüzetet, nem találja, és felajánlja, hogy ott kapcsol be, amivel egy második jegyzetfüzet indulna. Ha a **PersiAlgo isn't on in this project** üzenetet egy olyan mappában látod, ahol biztosan be van kapcsolva, valószínűleg rossz mappát nyitottál meg.

Egy projektben egyszerre több beszélgetés is nyitva lehet. Mindegyik saját naplót és számlálót vezet, a jegyzetfüzetet pedig közösen használják: felváltva módosítják a `state.md` fájlt, és Claude értesül, ha egy másik beszélgetés módosította.

### <a name="commands"></a>Parancsok
Nem kell megjegyezned őket. A `/clear` és a `/persialgo:scout` kivételével egyszerű szavakkal is kérheted, például *"kapcsold be itt a PersiAlgót"* vagy *"küldd el ezt az ötletet a PersiAlgo projektnek"*.

| Ezt írd be | Mit csinál | Mikor használd | Ki indíthatja |
|---|---|---|---|
| **Turn on** gomb, vagy `/persialgo:init` | Létrehozza a `persi` jegyzetfüzetet ebben a mappában, és feltesz néhány kérdést, hogy kitöltse | Projektenként egyszer | Te, vagy Claude, ha megkéred |
| **Not in this project** gomb | Végleg elrejti a bekapcsoló sávot ebben a mappában | Olyan mappákhoz, amelyeknek nem kell jegyzetfüzet. Később ott is beírhatod a `/persialgo:init` parancsot | Te |
| `/clear` | Új beszélgetést indít. A jegyzetfüzet megmarad | Amikor Claude azt mondja, ↻ Good reset point, vagy amikor valami újba kezdesz | **Csak te** |
| `/persialgo:improve` | A félresikerült dolgokból javaslatokat készít a PersiAlgo fejlesztésére, vagy végrehajt egy általad jóváhagyott javaslatot | Miután igent mondtál egy **PersiAlgo proposal** javaslatra, vagy időnként, hogy átnézd, mi ment félre | Te, vagy Claude, ha igent mondasz |
| `/persialgo:share` | Egy fejlesztési ötletet elküld a PersiAlgo projektnek a GitHubon, adatvédelmi ellenőrzés és a beleegyezésed után ([részletek](#2-share-ideas-back)) | Ha szeretnéd, hogy mindenki PersiAlgója is jobb legyen | Te, vagy Claude, ha igent mondasz |
| `/persialgo:scout` | Az MI-eszközök újdonságai után kutat a weben, és megbeszéli veled, hogyan használhatná őket a PersiAlgo. Csak javasol; soha semmit nem változtat | Időnként, mondjuk havonta egyszer | **Csak te**: írd be magad |
| `/appbuildalgo:build` *mit kell megépíteni* | Lépésről lépésre épít meg egy funkciót, menet közbeni ellenőrzésekkel ([kiegészítő](#add-on-appbuildalgo)) | Nagyobb építési munkákhoz, ha telepítetted a kiegészítőt | Te, vagy Claude, ha megkéred |

### <a name="whats-in-the-persi-folder"></a>Mi van a persi mappában
| Fájl | Mi ez | Szerkesztheted? |
|---|---|---|
| `state.md` | Egy oldal: miről szól a projekt, mi történik most, mi jön ezután, nyitott kérdések, kerülendő dolgok. Claude a munka haladtával frissíti | Igen. Ha valami nem stimmel, javítsd ki, vagy szólj Claude-nak |
| `CONTEXT-MAP.md` | Útjelző táblák Claude-nak: "ha X-ről beszélünk, nézd meg Y-t". Claude csak akkor nyit meg egy fájlt, ha az útjelzője illik, így nem olvas el mindent minden alkalommal | Igen. Vagy mondd azt: *"adj hozzá egy útjelzőt: ha a költségvetésről beszélünk, nézd meg a budget.md-t"* |
| `decisions.md` | A döntések és okaik naplója. Csak hozzáírni lehet | Írj hozzá, ha szeretnél; a régi sorokat ne írd át |
| `friction-log.md` | Ami félresikerült, például ha Claude félreértett valamit, vagy újra elvégzett egy munkát. A PersiAlgo tanul belőle | Írj hozzá, ha szeretnél |
| `thread.md` | Az itteni beszélgetéseid legfrissebb három váltása, automatikusan írva | Hagyd: a PersiAlgo írja |
| `log/` | Minden váltás szó szerinti naplója, beszélgetésenként és naponként egy fájl | Hagyd: a PersiAlgo írja |
| `settings.json` | Mennyit tölt be a PersiAlgo minden beszélgetés elején (`limits`, karakterben, 500 és 30 000 között), és mit tölt be a többi beszélgetésedből (`recentAtStart`: `auto`, `all` vagy `none`). A magasabb korlátok minden beszélgetésben több tokenbe kerülnek | Igen. A 0.2.2 előtt indított projektekben nincs ilyen: másold át a sablonból, vagy kérd meg Claude-ot |
| `PRIVATE.md` | Nem kötelező. Ha létezik, a PersiAlgo soha nem ajánlja fel, hogy bármit megosszon ebből a projektből | Hozd létre vagy töröld |
| `OBSIDIAN.md` | Nem kötelező. Bekapcsolja az Obsidian kiadást | Hozd létre vagy töröld |

### <a name="lite-or-obsidian"></a>Lite vagy Obsidian?
- **Lite** (alapértelmezett): egyszerű szövegfájlok. Bármelyik alkalmazásban megnyílnak, és a GitHub is szépen megjeleníti őket.
- **Obsidian**: ugyanezek a fájlok, plusz az útjelzőid gondolattérképe (`persi/map.canvas`) az [Obsidian](https://obsidian.md) jegyzetalkalmazáshoz. A PersiAlgo minden válasz után újrarajzolja. Váltáshoz add hozzá vagy töröld a `persi/OBSIDIAN.md` fájlt.

Mindkét kiadás ugyanazt a jegyzetfüzetet használja, így minden fejlesztés mindkettőnek jót tesz.

### <a name="private-projects"></a>Privát projektek
- Maga a PersiAlgo soha nem küldi sehova a jegyzetfüzetedet.
- Ha a projekted gitben van, és valahová pusholod, a `state.md`, a `decisions.md` és a jegyzetfüzet többi oldala is vele megy, mert a projekt részei. A szó szerinti napló (`log/`, `thread.md`) alapértelmezés szerint a gépeden marad.
- Soha nem szeretnéd, hogy egy projektből való megosztásról kérdezzenek? Amikor rákérdez, válaszold azt, hogy **Never from this project**, vagy hozd létre a `persi/PRIVATE.md` fájlt.

### <a name="add-on-appbuildalgo"></a>Kiegészítő: appBuildAlgo
Alkalmazások vagy kód építéséhez. Leírod, mit szeretnél, és négy segítő váltja egymást:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 Kritikus<br/>ellenőrzi a tervet,<br/>rákérdez, ami nem világos"] --> B["🔨 Építő<br/>megépíti"]
    B --> V["🧪 Ellenőr<br/>teszteli"]
    V -- "elbukik (legfeljebb 3 kör)" --> B
    V -- "átmegy" --> D["📝 Dokumentáló<br/>leírja, mi készült el"]
```

Kockázatos lépések előtt rákérdez, egy általad kezelt lista alapján a `persi/APPROVALS.md` fájlban. Kell hozzá, hogy a PersiAlgo be legyen kapcsolva a projektben. Telepítsd az **appbuildalgo** bővítményt ugyanabból a marketplace-ből, majd írd be: `/appbuildalgo:build`, és mondd meg, mit szeretnél megépíteni.

### <a name="turning-it-off"></a>Kikapcsolás
- **Egy projektben:** töröld vagy nevezd át a `persi` mappát. A PersiAlgo egy sort is hozzáadott a `CLAUDE.md` fájlhoz, amely a jegyzetfüzetre mutat; azt is törölheted.
- **Mindenhol:** kattints a **+** → **Plugins** → **Manage plugins** elemekre, keresd meg a persialgo bővítményt, és távolítsd el. Az alkalmazás megkérdezi: **Remove plugin?**, mielőtt bármit eltávolítana. A **persialgo** marketplace eltávolítása egy lépésben ugyanezt teszi, mert egy marketplace eltávolításával a bővítményei is törlődnek. Terminálban: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>Ha valami nem stimmel
- **A Turn on nem csinált semmit:** írd be, hogy `/persialgo:init`, és nyomj Entert. A PersiAlgo 0.2.1-es vagy újabb verzióra frissítése megjavítja a gombot.
- **Nincs "PersiAlgo on" sor az üzenetmező alatt:** csak olyan mappákban jelenik meg, ahol a PersiAlgo be van kapcsolva. Írd be, hogy `/clear`, és nézd meg újra Claude következő válasza után.
- **A PersiAlgo nem jelenik meg a többi projektemben:** valószínűleg csak egy projekthez telepítették. Távolítsd el, majd telepítsd újra az **Install** vagy az **Install for me** lehetőséggel.
- **Úgy tűnik, Claude elfelejtett valamit:** kérdezd meg: *"Mi áll a persi/state.md fájlban?"* Ha Claude a fájl megnyitása nélkül válaszol, a PersiAlgo működik, és az oldal csak elavult. Mondd azt: *"frissítsd a state.md-t azzal, hol tartunk"*.
- **Még mindig elakadtál?** Kérdezd meg Claude-ot: *"Be van töltve a PersiAlgo ebben a beszélgetésben?"* Látja, hogy megérkezett-e a PersiAlgo jegyzetfüzete.

<p align="right"><a href="#readme-top">↑ Vissza az elejére</a></p>

---

## <a name="make-it-yours"></a>Tedd a sajátoddá

Három lépés van, és bármelyiknél megállhatsz.

### <a name="1-shape-it-as-you-go-no-setup"></a>1. Formáld menet közben (beállítás nélkül)
- **Válaszolj a javaslatokra.** Minden **PersiAlgo proposal: … Approve?** valamiből fakad, ami nálad félrement. Ha igent mondasz, Claude lefuttatja a `/persialgo:improve` parancsot. A telepített PersiAlgo minden frissítéskor lecserélődik, így önmagát nem tudja megváltoztatni. Ehelyett Claude felajánlja, hogy elküldi az ötletet a projektnek (2. lépés). Ha már van saját példányod (3. lépés), egy igen közvetlenül a példányodat változtatja meg.
- **Adj hozzá útjelzőket** a `CONTEXT-MAP.md` fájlhoz azokhoz a fájlokhoz, amelyekhez újra meg újra visszatérsz.
- **Futtasd időnként a `/persialgo:scout` parancsot**, hogy megtudd, milyen újdonságok segíthetnek az MI-eszközök világából.

### <a name="2-share-ideas-back"></a>2. Oszd meg az ötleteidet
Amikor jóváhagysz egy javaslatot, a PersiAlgo nyilvános ötletként (GitHub „issue”-ként) elküldheti a projektnek, amelyet bárki elolvashat. Így minden példány segít jobbá tenni a PersiAlgót.
- Claude előbb rákérdez, és megmutatja a pontos szöveget, mielőtt bármi elmenne. Minden igen egy ötletre vonatkozik.
- A szöveg csak általánosságban írja le a problémát. Egy beépített ellenőrzés kiszűri a fájlútvonalakat, a projekt- és személyneveket, az e-mail-címeket, a linkeket és a kulcsokat, és ezeket eltávolítja, mielőtt téged megkérdezne.
- Te magad küldöd el: Claude ad egy linket egy kitöltött GitHub-oldalra, és semmi sem megy el, amíg meg nem nyomod a **Submit** gombot. Ingyenes GitHub-fiók kell hozzá. (Ha a GitHub parancssori eszközét használod, Claude a beleegyezésed után el is küldheti helyetted.)

### <a name="3-get-your-own-copy"></a>3. Legyen saját példányod
Saját példánnyal egy javaslatra mondott igen azonnal megváltoztatja a PersiAlgódat, te döntöd el, mi kerül bele, és megoszthatod a változatodat másokkal.

**Miért kell példány a gépeden, nem csak a GitHubon:** amikor telepítesz egy bővítményt, az alkalmazás saját példányt tart belőle, és minden frissítéskor lecseréli, így a PersiAlgo azt a példányt nem tudja megváltoztatni. Ahhoz, hogy fejlessze önmagát, a PersiAlgónak olyan példány kell, amelyet az alkalmazás közvetlenül egy saját mappádból tölt be. A GitHubon lévő forkod az a hely, ahol ez a példány biztonsági mentésként tárolódik, és ahonnan megosztod.

> [!NOTE]
> **A licenc egyszerűen:** használhatod, módosíthatod és megoszthatod a PersiAlgót. Ha módosított változatot osztasz meg, ugyanazzal a licenccel (AGPL-3.0-or-later) és a forráskóddal együtt tedd. Ha módosított változatot futtatsz mások számára hálózaton keresztül, például egy online szolgáltatásban, nekik is ajánld fel a forráskódot.

**Szükséged lesz** egy ingyenes GitHub-fiókra.

1. **Készítsd el a példányodat a GitHubon.** Nyisd meg a [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) oldalt, és nyomd meg a **Fork** gombot. Most már van egy `github.com/YOUR-NAME/persialgo` tárolód.
2. **Hagyd, hogy Claude beállítsa.** Nyisd meg a Code lapot bármelyik mappában, és mondd:
   > *Forkoltam a PersiAlgót ide: github.com/YOUR-NAME/persialgo. Töltsd le egy persialgo nevű mappába a saját mappámban, és állíts be mindent úgy, hogy a Claude alkalmazás a telepített helyett az én példányomat töltse be. Mielőtt bármit megtennél, magyarázd el az egyes lépéseket.*

   Claude letölti a példányodat, és a bővítménymappáját a `~/.claude/skills/` alá linkeli, ahonnan az alkalmazás minden új munkamenetben betölti a személyes bővítményeket. A telepített PersiAlgót is eltávolítja: amíg az telepítve van, elsőbbséget élvez, és a te példányodat figyelmen kívül hagyja. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **Ellenőrizd, hogy működik-e.** Indíts egy új beszélgetést, és kérdezd meg: *"Melyik PersiAlgo-példány van betöltve?"* Claude látja, melyik mappából töltötték be. A példányodon végzett módosítások a következő új beszélgetéstől érvényesek.

**Innentől:**
- Amikor igent mondasz egy javaslatra, Claude módosítja a példányodat, és visszavonható lépésként menti. A következő beszélgetésed már az új változatot használja.
- Hogy a módosításaid a GitHubon is meglegyenek, mondd: *"pushold a PersiAlgo-módosításaimat a forkomba"*.
- Ha módosítást szeretnél felajánlani az eredeti projektnek, mondd: *"nyiss egy pull requestet ehhez a módosításhoz"*. Ugyanazok az adatvédelmi szabályok érvényesek, mint a megosztásnál.
- Az eredeti legfrissebb változásainak behúzásához mondd: *"hozd be a kuialek/persialgo legújabb módosításait, és mondd el, mi változott"*.

<details>
<summary><b>A változatod megosztása másokkal</b></summary>

Hozzáadják a `YOUR-NAME/persialgo` tárolót marketplace-ként, és onnan telepítik a **persialgo** bővítményt, pont úgy, mint a [Telepítsd](#1-install-it-once) részben. Terminálban ez egyetlen sor: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

Ha már van PersiAlgójuk, előbb eltávolítják a **persialgo** marketplace-t, ahogy a [Kikapcsolás](#turning-it-off) részben (vagy terminálban: `/plugin marketplace remove persialgo`). A te marketplace-ed neve ugyanaz, mint az eredetié, és a Claude Code nem ad hozzá második marketplace-t egy már foglalt néven. Az eltávolítás törli a PersiAlgót, de a projektjeik megtartják a `persi` mappájukat, így a jegyzeteik megmaradnak. Ha később vissza akarnak térni az eredetihez, ugyanezt teszik a `kuialek/persialgo` tárolóval.

Minden módosításhoz új verziószám kell, különben akik a te változatodat telepítették, nem kapják meg. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ Vissza az elejére</a></p>

---

## <a name="for-developers"></a>Fejlesztőknek

### <a name="layout"></a>Felépítés
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
Hogyan működik, és a sarkcsillag, amelyhez minden változtatást mérnek: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). Amit Claude minden körben megkap: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). Szabályok, amelyekhez az önfejlesztés sosem nyúlhat: [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>Futtatás klónból
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
A `--plugin-dir` egy csak egy munkamenetre szóló terminálkapcsoló. Az asztali alkalmazásban inkább linkeld a bővítménymappát a `~/.claude/skills/` alá: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. Minden új munkamenetben `persialgo@skills-dir` néven töltődik be, az alkalmazásban és a terminálban egyaránt. Mindkét esetben először távolítsd el a marketplace-ből telepített példányt: az azonos nevű telepített bővítmény élvez elsőbbséget, a másik példány kimarad. Klónban a `/persialgo:improve` a jóváhagyott javaslatokból commitokat készít, CHANGELOG-bejegyzéssel és a javítási verziószám növelésével.

### <a name="tests"></a>Tesztek
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>Kiadás
A `plugin.json` megad egy verziót, amelyhez a telepített példányok rögzülnek: egy változtatás csak akkor jut el a felhasználókhoz, ha a verzió nő. A külső marketplace-ek alapértelmezés szerint nem frissülnek maguktól, ezért a felhasználók maguk frissítik (az alkalmazás Plugins képernyőjén vagy a `claude plugin update persialgo@persialgo` paranccsal), majd lefuttatják a `/reload-plugins` parancsot vagy újraindítanak.

### <a name="project-memory-layout"></a>A projektmemória felépítése
<details>
<summary>Mit csinál a <code>persi/</code> egyes fájljai, és melyeket hagyja figyelmen kívül a git</summary>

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

### <a name="troubleshooting-technical"></a>Hibaelhárítás (technikai)
- A v0.2 óta a PersiAlgo modként fut a Claude Code-on belül, és nincs szüksége Node.js-re, így egy "node not found" hiba nem származhat tőle.
- Terminálos munkamenetben a `/clear` utáni `/context` megmutatja, milyen kicsi az újratöltött memória, a `claude --debug` pedig naplózza a PersiAlgo minden sikertelen hookját.

### <a name="translations"></a>Fordítások
Az angol README az irányadó. Az [`i18n/`](./) mappában lévő fordítások szakaszról szakaszra követik, és a parancsokat, fájlneveket és linkeket pontosan úgy tartják meg, ahogy ott vannak. Lemaradhatnak: ha eltérnek, az angolnak van igaza. Hibát találtál a nyelveden? Nyiss egy issue-t vagy pull requestet.

Hol tartanak az egyes fordítások, és hogyan lehet ellenőrizni vagy frissíteni őket: [i18n/README.md](README.md).

### <a name="contributing"></a>Közreműködés
Lásd: [CONTRIBUTING.md](../CONTRIBUTING.md). A hozzájárulások ugyanazzal a licenccel érkeznek, minden pull request megnevezi, milyen súrlódást szüntet meg, az új viselkedést a sarkcsillaghoz mérik (semmit ne veszíts el, ami számít, semmit ne tölts be, ami nem), és semmi sem mehet szembe vele, az issue-k pedig a nyilvános javaslatlistát alkotják.

## <a name="license"></a>Licenc
AGPL-3.0-or-later (GNU Affero General Public License, 3-as vagy bármely későbbi verzió). Lásd: [LICENSE](../LICENSE). A 0.2.2-ig terjedő verziók GPL-3.0-or-later licenccel jelentek meg, és ezalatt is maradnak.

<p align="right"><a href="#readme-top">↑ Vissza az elejére</a></p>
