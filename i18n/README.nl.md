<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude vergeet. PersiAlgo geeft hem een notitieboek.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Needs a native check](https://img.shields.io/badge/translation-needs_native_check-e3a008)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · **Nederlands** · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!NOTE]
> 🔍 **Moet nog worden nagekeken door een moedertaalspreker.** Nog geen moedertaalspreker heeft deze vertaling nagekeken. Klinkt iets niet goed? Open dan een issue of een pull request.
>
> Met hulp van AI vertaald uit de Engelse README. Knoppen en meldingen op het scherm blijven in het Engels, zoals je ze ziet. De Engelse versie is leidend en kan nieuwer zijn. Vertaald voor PersiAlgo 0.2.3.

Lange gesprekken met Claude worden traag en rommelig, en een nieuw gesprek begint bij nul. PersiAlgo houdt voor elk project een kort notitieboek bij, in een map op je computer: waar je aan werkt, wat je hebt besloten, wat er nu komt. Elk nieuw gesprek begint met het lezen ervan. Zo kun je zo vaak opnieuw beginnen als je wilt, en hoef je nooit meer alles opnieuw uit te leggen.

Alles in PersiAlgo volgt één regel: **verlies niets wat ertoe doet, laad niets wat er niet toe doet.** Elk woord dat Claude leest kost tijd en tokens, en dat geldt ook voor elke minuut die jij besteedt aan opnieuw uitleggen. PersiAlgo houdt je werk doorlopend van het ene gesprek naar het volgende, en op één lijn als er meerdere tegelijk open staan, terwijl Claude zo weinig mogelijk leest. ([Wat het je bespaart](#what-it-saves-you))

Het merkt ook op wat er misgaat en stelt manieren voor om zichzelf te verbeteren. Niets verandert zonder jouw ja.

> [!NOTE]
> Versie 0.2, nog in de testfase. Verwacht veranderingen.

**Waar wil je beginnen?**
- 👀 [Gewoon nieuwsgierig: wat is dit?](#what-it-does)
- ⏱️ [Ik wil het proberen (ongeveer 5 minuten)](#try-it-in-5-minutes)
- 🗂️ [Ik gebruik het voor mijn projecten](#everyday-use)
- 🍴 [Ik wil mijn eigen versie van PersiAlgo](#make-it-yours)
- 🛠️ [Ik ben ontwikkelaar](#for-developers)

---

## <a name="what-it-does"></a>Wat het doet

<table>
<tr>
<th width="50%">Zonder PersiAlgo</th>
<th width="50%">Met PersiAlgo</th>
</tr>
<tr>
<td valign="top">Je werkt een uur met Claude aan iets. Het gesprek wordt lang, Claude raakt de draad kwijt, en elk antwoord kost meer omdat Claude elke keer het hele gesprek opnieuw leest. Je begint een nieuw gesprek, en Claude heeft geen idee waar je mee bezig was.</td>
<td valign="top">Terwijl je werkt, houdt Claude een samenvatting van één pagina bij van hoe het ervoor staat, plus een dagboek van beslissingen. Als een taak klaar is, zegt Claude <b>"↻ Good reset point"</b>. Je begint een nieuw gesprek, en Claude gaat verder waar je gebleven was, omdat het begint bij het notitieboek in plaats van bij het oude gesprek.</td>
</tr>
</table>

### <a name="how-it-works"></a>Hoe het werkt

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 Je chat met Claude"] --> B["📓 Claude houdt het notitieboek<br/>onderweg bij"]
    B --> C{"Taak klaar, of het<br/>gesprek wordt lang?"}
    C -- "nog niet" --> A
    C -- "ja" --> D["↻ Good reset point:<br/>je typt /clear"]
    D --> E["✨ Een nieuw gesprek leest<br/>het notitieboek en je laatste<br/>drie uitwisselingen"]
    E --> A
```

### <a name="what-it-saves-you"></a>Wat het je bespaart
- **Opnieuw uitleggen.** Een nieuw gesprek begint bij het notitieboek, dus je hoeft het project niet opnieuw te vertellen, en Claude besteedt zijn eerste antwoorden niet aan uitzoeken hoe het ervoor staat.
- **Opgeblazen gesprekken.** Claude leest vóór elk antwoord het hele gesprek opnieuw, dus een lang gesprek kost elke keer meer en raakt in de war. PersiAlgo vertelt je wanneer je opnieuw moet beginnen, en daarbij gaat niets belangrijks verloren.
- **Wat comprimeren weggooit.** Als een gesprek vol raakt, comprimeert Claude Code het: het schrijft een eigen samenvatting van wat eraan voorafging, en details die je nodig had kunnen verdwijnen. Met PersiAlgo begin je in plaats daarvan op een goed moment opnieuw, en wat wordt meegenomen is bewust opgeschreven, op een plek waar je het kunt lezen en verbeteren. Gebeurt het comprimeren toch, dan leest Claude het notitieboek opnieuw bij je volgende bericht.
- **Te veel lezen.** Claude begint met een paar kleine bestanden en opent iets anders alleen als je vraag erom vraagt. Het doorzoekt het dagboek in plaats van het helemaal te lezen.
- **Gesprekken die uit de pas lopen.** Meerdere gesprekken die open staan in één project delen één notitieboek, werken het om beurten bij en zien elkaars nieuwste werk, zodat ze allemaal op één lijn blijven.

Het weegt beide kanten af: een paar tokens zijn het waard als ze je opnieuw uitleggen besparen, en niets wordt "voor de zekerheid" geladen.

### <a name="how-is-this-different-from-claudes-own-memory"></a>Wat is het verschil met Claudes eigen geheugen?

Claude onthoudt al sommige dingen. PersiAlgo doet een ander werk, en werkt naast de rest. Je hoeft niets uit te zetten.

|  | Geheugen van de Claude-app (Chat) | Claude Codes eigen geheugen | PersiAlgo |
|---|---|---|---|
| **Gemaakt voor** | Chatten in de Claude-app | Claude Code, over al je projecten | Claude Code, één project tegelijk |
| **Wat het bewaart** | Onderwerpen over jou: je rol, je voorkeuren, je lopende werk | Regels die je voor Claude schrijft (CLAUDE.md), en notities die Claude bijhoudt over jou en je projecten | Waar dit project nu staat, de beslissingen en waarom, wat er misging, en een woordelijk dagboek van elke uitwisseling |
| **Waar het staat** | In je Claude-account | CLAUDE.md staat in je project. Claudes eigen notities staan in een verborgen map in je thuismap | Een `persi`-map in je project, naast je werk |
| **Een nieuw gesprek begint met** | Wat het over jou onthoudt | Je regels en Claudes notities | De huidige stand van het project, plus je laatste drie uitwisselingen |
| **Zegt wanneer je opnieuw moet beginnen** | ❌ Nee | ❌ Nee | ✅ Ja |
| **Verbetert zichzelf** | ❌ Nee | ❌ Nee | ✅ Het stelt wijzigingen aan zichzelf voor, en jij keurt ze een voor een goed |

Kortom: Claudes geheugen gaat over **jou**. PersiAlgo gaat over **het project**: waar het vandaag staat, wat er is besloten en wat er nu komt.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>En wat is het verschil met andere geheugentools?

Er zijn veel manieren bedacht om AI-assistenten een geheugen te geven. De meeste vallen in een van vier soorten.

<details>
<summary><b>Vergelijk de vier soorten</b></summary>

| Soort | Voorbeelden | Hoe het werkt | Vergeleken met PersiAlgo |
|---|---|---|---|
| **Regelbestanden die je zelf schrijft** | CLAUDE.md, AGENTS.md, Cursor-regels | Een tekstbestand met instructies dat de assistent aan het begin leest | Prima voor blijvende regels zoals "always reply in British English". Het houdt niet bij waar je werk staat, tenzij je het zelf herschrijft. PersiAlgo voegt één regel toe aan CLAUDE.md en houdt het veranderende deel bij in `persi` |
| **Notitieboekbestanden die je laat bijwerken** | Memory Bank van Cline | Een handvol tekstbestanden. Je zegt "update memory bank" als je ze wilt verversen | PersiAlgo's naaste familielid: gewone bestanden die je kunt lezen. Het verschil: PersiAlgo werkt zijn notitieboek onderweg bij zonder dat iemand erom vraagt, houdt het dagboek zelf bij en zegt wanneer je opnieuw moet beginnen |
| **Notities die de assistent zelf bijhoudt** | Het automatische geheugen van Claude Code | De assistent beslist wat hij bewaart, in een verborgen map buiten je project | Geen onderhoud, maar uit het zicht. Het notitieboek van PersiAlgo staat in het project, waar je het kunt zien, bewerken en meenemen |
| **Geheugendatabases** | De plugin claude-mem. Voor ontwikkelaars die apps bouwen: Mem0, Zep, Letta | Legt vast wat er gebeurt in een database en haalt later de relevante stukken terug | Krachtig en automatisch, maar je kunt het niet zomaar openen en een regel verbeteren, en sommige hebben extra software nodig die op de achtergrond draait. PersiAlgo is gewoon tekstbestanden en verder niets |

</details>

Wat PersiAlgo onderscheidt is de combinatie: een notitieboek dat je kunt lezen, dat voor je wordt bijgehouden, alleen laadt wat relevant is, zegt wanneer je opnieuw moet beginnen en beter wordt met jouw goedkeuring.

**Kan ik het naast de andere gebruiken?** Regelbestanden en Claudes eigen geheugen: ja, PersiAlgo is gemaakt om ernaast te werken. Het zegt Claude om projectnotities in `persi` te bewaren en feiten over jou in Claudes eigen geheugen, zodat niets twee keer wordt opgeslagen. Een andere geheugenplugin kan ook, maar dan laden twee systemen notities aan het begin van elk gesprek: meer leeswerk voor Claude en misschien dezelfde notitie op twee plekken. Probeer er één tegelijk. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>Is het veilig? Wat kost het?
- 🔒 **Je notitieboek blijft op je computer.** Het zijn gewone tekstbestanden in je projectmap. Open ze, lees ze, bewerk ze.
- 📵 **PersiAlgo stuurt nooit uit zichzelf iets ergens heen.** Het enige dat je computer kan verlaten is een verbeteridee dat je zelf kiest te delen. Je ziet eerst de exacte tekst, en niets gaat weg zonder jouw ja.
- 🆓 **Het is gratis en open source** (AGPL-licentie). Je hebt Claude Code nodig, dat bij de betaalde Claude-abonnementen hoort (Pro en hoger). Het gratis abonnement bevat het niet.
- 🪶 **Het is licht.** Aan het begin van elk gesprek leest Claude hooguit 10.000 tekens notitieboek, ongeveer drie pagina's. Het dagboek bijhouden kost niets, omdat PersiAlgo het schrijft zonder het aan Claude te vragen.
- ↩️ **Het is makkelijk ongedaan te maken.** Verwijder de `persi`-map en het project is weer zoals vroeger.

<p align="right"><a href="#readme-top">↑ Terug naar boven</a></p>

---

## <a name="try-it-in-5-minutes"></a>Probeer het in 5 minuten

### <a name="what-you-need"></a>Wat je nodig hebt
- De **Claude-desktopapp** voor Mac of Windows ([downloaden](https://claude.com/download)), ingelogd.
- Een **betaald Claude-abonnement** (Pro of hoger). Claude Code hoort niet bij het gratis abonnement.
- Het tabblad **Code** in die app. Dat is Claude Code: het deel van Claude dat werkt met de bestanden in een map op je computer.

> [!NOTE]
> **Alleen Claude Code.** PersiAlgo is een Claude Code-plugin, dus het werkt in het tabblad Code van de Claude-desktopapp en in Claude Code in een terminal. Het werkt niet in de Chat van de app of op claude.ai, want die draaien geen Claude Code-plugins.

### <a name="1-install-it-once"></a>1. Installeer het (één keer)
1. Klik in het tabblad Code op **+** naast het berichtvak, en dan op **Plugins**.
2. Kies **Add marketplace** en typ `kuialek/persialgo`. (Een marketplace is een lijst met plugins; deze bevat PersiAlgo.)
3. Installeer de plugin **persialgo**.

> [!IMPORTANT]
> **Installeer het voor jezelf.** Druk direct op **Install**, of kies **Install for me** in het menu, zodat PersiAlgo in al je projecten aanwezig is. De andere twee keuzes, **Install for project (shared)** en **Install for project (personal)**, zetten PersiAlgo in maar één map, en de balk om het aan te zetten verschijnt nergens anders.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

De andere plugin, **appbuildalgo**, kun je voorlopig overslaan ([wat het is](#add-on-appbuildalgo)).

<details><summary>Gebruik je Claude Code liever in een terminal?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. Maak een oefenproject
Een project is gewoon een map. Maak een lege map, bijvoorbeeld `trip-planner` in je Documenten. Start dan een nieuwe sessie in het tabblad Code: klik op de projectmapkiezer naast de omgevingskiezer en kies je map. (Kies hem daar, in de app. Het pad van een map in een terminal typen opent hem niet.) Kies `trip-planner` zelf, niet Documenten: [waarom dat ertoe doet](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>3. Zet PersiAlgo aan
Een balk boven het berichtvak meldt **PersiAlgo isn't on in this project**. Druk op **Turn on**.

> [!TIP]
> **Gebeurt er niets?** Typ `/persialgo:init` en druk op Enter. (Dit gebeurde in versie 0.2.0 en is opgelost in 0.2.1.)

Claude vraagt of je de **Lite**- of de **Obsidian**-editie wilt. Zeg Lite ([wat is het verschil?](#lite-or-obsidian)). Daarna stelt het hooguit drie korte vragen: waar het project over gaat, waar je nu mee bezig bent, en wat het nooit mag doen. Eén zin per vraag is genoeg.

### <a name="4-watch-it-remember"></a>4. Kijk hoe het onthoudt
1. Vertel Claude iets, bijvoorbeeld: *"Ik plan vier dagen Lissabon in mei. Budget €800. Ik hou niet van musea."* Praat er even over.
2. Typ `/clear` en druk op Enter. Zo begint een nieuw gesprek: het oude is uit Claudes zicht verdwenen.
3. Vraag: *"Waar waren we gebleven?"*

Claude antwoordt vanuit het notitieboek: Lissabon, mei, €800, geen musea. Zo werkt PersiAlgo. 🎉

### <a name="what-youll-see"></a>Wat je zult zien

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| Waar | Wat er staat | Wat het betekent |
|---|---|---|
| Boven het berichtvak | **PersiAlgo isn't on in this project** met twee knoppen, **Turn on** en **Not in this project** | PersiAlgo is geïnstalleerd maar staat in deze map nog niet aan |
| Boven het berichtvak, vóór je eerste bericht | **PersiAlgo · 2 recent conversations here. Load at start:** met **Standard**, **All recent** en **None** | Je hebt andere gesprekken in dit project. Standard laadt een korte lijst ervan (en na `/clear` het einde van het gesprek dat je hebt gewist); All recent laadt hun nieuwste uitwisselingen; None laadt niets. Negeer je het, dan geldt Standard |
| Onder het berichtvak | **PersiAlgo on · 3 since reset · 18% full** | Het staat aan. Het eerste getal telt je uitwisselingen sinds je voor het laatst opnieuw begon; het tweede zegt hoe vol dit gesprek is |
| Aan het eind van een antwoord | **↻ Good reset point: type /clear.** | Een goed moment om een nieuw gesprek te beginnen |
| Aan het eind van een antwoord | **PersiAlgo proposal: … Approve?** | Claude heeft een idee om PersiAlgo zelf te verbeteren. Zeg ja of nee |
| In je projectmap | Een nieuwe **persi**-map | Het notitieboek ([wat erin staat](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ Terug naar boven</a></p>

---

## <a name="everyday-use"></a>Dagelijks gebruik

### <a name="the-rhythm"></a>Het ritme
1. **Open de map van je project** in het tabblad Code en chat zoals altijd.
2. **Als Claude ↻ Good reset point zegt, typ dan `/clear`.** Claude zegt het als een taak klaar is, als je van onderwerp wisselt, of als het gesprek lang is geworden (PersiAlgo herinnert het eraan na 12 uitwisselingen, of zodra het gesprek half vol is). Er gaat niets belangrijks verloren.
3. **Kom terug wanneer je wilt,** morgen of volgende maand, en vraag *"Waar waren we gebleven?"*

Houd één map per project. Elke map krijgt een eigen notitieboek.

### <a name="open-the-projects-own-folder"></a>Open de eigen map van het project
PersiAlgo werkt in de map waarmee je sessie is geopend, en zet het notitieboek (`persi`) daar direct in. Open dus altijd de eigen map van het project, bijvoorbeeld `~/Documents/trip-planner`:

```
~/Documents/              ✗ niet de map erboven
└── trip-planner/         ✓ open deze
    ├── persi/            ← hier woont het notitieboek
    └── photos/           ✗ niet een map erin
```

- **Niet de map erboven** (`~/Documents`). PersiAlgo zou één notitieboek bijhouden voor alles in Documenten, je projecten door elkaar halen, en het notitieboek in `trip-planner` niet zien.
- **Niet een map erin** (`~/Documents/trip-planner/photos`). PersiAlgo zoekt het notitieboek in `photos`, vindt het niet en biedt aan daar aan te gaan, wat een tweede notitieboek zou starten. Zie je **PersiAlgo isn't on in this project** in een map waarvan je weet dat het aan staat, dan heb je waarschijnlijk de verkeerde map geopend.

Je kunt meerdere gesprekken tegelijk open hebben in één project. Elk houdt een eigen dagboek en teller bij, en ze delen het notitieboek: ze wijzigen `state.md` om beurten, en Claude krijgt te horen wanneer een ander gesprek het heeft gewijzigd.

### <a name="commands"></a>Opdrachten
Je hoeft ze niet te onthouden. Behalve bij `/clear` en `/persialgo:scout` kun je het ook in gewone woorden vragen, zoals *"zet PersiAlgo hier aan"* of *"stuur dat idee naar het PersiAlgo-project"*.

| Typ dit | Wat het doet | Wanneer gebruiken | Wie het kan starten |
|---|---|---|---|
| Knop **Turn on**, of `/persialgo:init` | Maakt het `persi`-notitieboek in deze map en stelt een paar vragen om het te vullen | Eén keer per project | Jij, of Claude als je erom vraagt |
| Knop **Not in this project** | Verbergt de aanzetbalk in deze map voorgoed | Voor mappen die geen notitieboek nodig hebben. Je kunt daar later nog steeds `/persialgo:init` typen | Jij |
| `/clear` | Begint een nieuw gesprek. Het notitieboek blijft | Als Claude ↻ Good reset point zegt, of als je overstapt op iets nieuws | **Alleen jij** |
| `/persialgo:improve` | Maakt van wat er misging suggesties om PersiAlgo te verbeteren, of voert er een uit die je hebt goedgekeurd | Nadat je ja hebt gezegd tegen een **PersiAlgo proposal**, of af en toe om terug te kijken wat er misging | Jij, of Claude als je ja zegt |
| `/persialgo:share` | Stuurt één verbeteridee naar het PersiAlgo-project op GitHub, na een privacycontrole en jouw ja ([details](#2-share-ideas-back)) | Als je wilt dat ieders PersiAlgo ook beter wordt | Jij, of Claude als je ja zegt |
| `/persialgo:scout` | Zoekt op het web naar nieuws over AI-tools en bespreekt hoe PersiAlgo het zou kunnen gebruiken. Het doet alleen voorstellen; het verandert nooit iets | Af en toe, zeg eens per maand | **Alleen jij**: typ het zelf |
| `/appbuildalgo:build` *wat er gebouwd moet worden* | Bouwt een functie stap voor stap, met controles onderweg ([uitbreiding](#add-on-appbuildalgo)) | Grotere bouwklussen, als je de uitbreiding hebt geïnstalleerd | Jij, of Claude als je erom vraagt |

### <a name="whats-in-the-persi-folder"></a>Wat er in de persi-map staat
| Bestand | Wat het is | Mag je het bewerken? |
|---|---|---|
| `state.md` | Eén pagina: waar het project over gaat, wat er nu gebeurt, wat er komt, open vragen, dingen om te vermijden. Claude werkt hem bij naarmate het werk vordert | Ja. Klopt er iets niet, verbeter het dan, of vertel het Claude |
| `CONTEXT-MAP.md` | Wegwijzers voor Claude: "als we het over X hebben, kijk in Y". Claude opent een bestand alleen als de wegwijzer klopt, zodat het niet elke keer alles leest | Ja. Of zeg *"voeg een wegwijzer toe: als we het over het budget hebben, kijk in budget.md"* |
| `decisions.md` | Een dagboek van beslissingen en waarom ze genomen zijn. Er wordt alleen aan toegevoegd | Voeg toe als je wilt; herschrijf geen oude regels |
| `friction-log.md` | Dingen die misgingen, zoals Claude die iets verkeerd begrijpt of werk overdoet. PersiAlgo leert ervan | Voeg toe als je wilt |
| `thread.md` | De nieuwste drie uitwisselingen uit je gesprekken hier, automatisch geschreven | Laat het: PersiAlgo schrijft het |
| `log/` | Een woordelijk dagboek van elke uitwisseling, één bestand per gesprek per dag | Laat het: PersiAlgo schrijft het |
| `settings.json` | Hoeveel PersiAlgo laadt aan het begin van elk gesprek (`limits`, in tekens, 500 tot 30.000), en wat het laadt uit je andere gesprekken (`recentAtStart`: `auto`, `all` of `none`). Hogere limieten kosten in elk gesprek meer tokens | Ja. Projecten die vóór 0.2.2 zijn gestart hebben het niet: kopieer het uit de sjabloon, of vraag het aan Claude |
| `PRIVATE.md` | Optioneel. Als het bestaat, biedt PersiAlgo nooit aan iets uit dit project te delen | Maak het aan of verwijder het |
| `OBSIDIAN.md` | Optioneel. Zet de Obsidian-editie aan | Maak het aan of verwijder het |

### <a name="lite-or-obsidian"></a>Lite of Obsidian?
- **Lite** (standaard): gewone tekstbestanden. Ze openen in elke app, en GitHub toont ze netjes.
- **Obsidian**: dezelfde bestanden, plus een mindmap van je wegwijzers (`persi/map.canvas`) voor de notitie-app [Obsidian](https://obsidian.md). PersiAlgo tekent hem na elk antwoord opnieuw. Om te wisselen voeg je `persi/OBSIDIAN.md` toe of verwijder je het.

Beide edities gebruiken hetzelfde notitieboek, dus elke verbetering helpt beide.

### <a name="private-projects"></a>Privéprojecten
- PersiAlgo zelf stuurt je notitieboek nooit ergens heen.
- Als je project in git staat en je het ergens heen pusht, gaan `state.md`, `decisions.md` en de andere notitieboekpagina's mee, omdat ze bij het project horen. Het woordelijke dagboek (`log/`, `thread.md`) blijft standaard op je computer.
- Wil je nooit gevraagd worden om iets uit een project te delen? Antwoord **Never from this project** als het gevraagd wordt, of maak `persi/PRIVATE.md` aan.

### <a name="add-on-appbuildalgo"></a>Uitbreiding: appBuildAlgo
Voor het bouwen van apps of code. Je beschrijft wat je wilt, en vier helpers wisselen elkaar af:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 Criticus<br/>controleert het plan,<br/>vraagt je wat onduidelijk is"] --> B["🔨 Bouwer<br/>bouwt het"]
    B --> V["🧪 Tester<br/>test het"]
    V -- "faalt (tot 3 rondes)" --> B
    V -- "slaagt" --> D["📝 Documentalist<br/>schrijft op wat er gedaan is"]
```

Vóór riskante stappen vraagt het jou, met een lijst die jij beheert in `persi/APPROVALS.md`. Het heeft PersiAlgo nodig dat in het project aan staat. Installeer **appbuildalgo** uit dezelfde marketplace, typ dan `/appbuildalgo:build` en zeg wat je gebouwd wilt hebben.

### <a name="turning-it-off"></a>Uitzetten
- **In één project:** verwijder of hernoem de `persi`-map. PersiAlgo heeft ook één regel aan `CLAUDE.md` toegevoegd die naar het notitieboek wijst; die regel mag je ook verwijderen.
- **Overal:** klik op **+** → **Plugins** → **Manage plugins**, zoek persialgo en verwijder het. De app vraagt **Remove plugin?** voordat er iets wordt verwijderd. De marketplace **persialgo** verwijderen doet hetzelfde in één stap, want een marketplace verwijderen verwijdert ook de plugins ervan. In een terminal: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>Als er iets niet klopt
- **Turn on deed niets:** typ `/persialgo:init` en druk op Enter. PersiAlgo bijwerken naar 0.2.1 of later repareert de knop.
- **Geen regel "PersiAlgo on" onder het berichtvak:** die verschijnt alleen in mappen waar PersiAlgo aan staat. Typ `/clear` en kijk opnieuw na het volgende antwoord van Claude.
- **PersiAlgo verschijnt niet in mijn andere projecten:** het is waarschijnlijk maar voor één project geïnstalleerd. Verwijder het en installeer het opnieuw met **Install** of **Install for me**.
- **Claude lijkt iets vergeten te zijn:** vraag *"Wat staat er in persi/state.md?"* Antwoordt Claude zonder het bestand te openen, dan werkt PersiAlgo en is de pagina gewoon verouderd. Zeg *"werk state.md bij met waar we nu staan"*.
- **Kom je er nog niet uit?** Vraag Claude *"Is PersiAlgo geladen in dit gesprek?"* Het kan zien of het notitieboek van PersiAlgo is aangekomen.

<p align="right"><a href="#readme-top">↑ Terug naar boven</a></p>

---

## <a name="make-it-yours"></a>Maak het van jou

Er zijn drie stappen, en je kunt bij elke stap stoppen.

### <a name="1-shape-it-as-you-go-no-setup"></a>1. Vorm het onderweg (zonder instellen)
- **Beantwoord voorstellen.** Elk **PersiAlgo proposal: … Approve?** komt voort uit iets dat bij jou misging. Zeg je ja, dan voert Claude `/persialgo:improve` uit. De geïnstalleerde PersiAlgo wordt bij elke update vervangen, dus die kan zichzelf niet veranderen. In plaats daarvan biedt Claude aan het idee naar het project te sturen (stap 2). Zodra je je eigen kopie hebt (stap 3), verandert een ja je kopie direct.
- **Voeg wegwijzers toe** aan `CONTEXT-MAP.md` voor de bestanden waar je steeds naar terugkeert.
- **Draai af en toe `/persialgo:scout`** om te horen wat er nieuw is in AI-tools dat zou kunnen helpen.

### <a name="2-share-ideas-back"></a>2. Deel ideeën terug
Als je een voorstel goedkeurt, kan PersiAlgo het naar het project sturen als openbaar idee (een GitHub-"issue") dat iedereen kan lezen. Zo helpt elke kopie PersiAlgo te verbeteren.
- Claude vraagt het eerst, en laat je de exacte tekst zien voordat er iets weggaat. Elk ja geldt voor één idee.
- De tekst beschrijft het probleem alleen in algemene termen. Een ingebouwde controle vangt bestandspaden, project- en persoonsnamen, e-mailadressen, links en sleutels af, en die worden verwijderd voordat je gevraagd wordt.
- Je verstuurt het zelf: Claude geeft je een link naar een ingevulde GitHub-pagina, en niets wordt verstuurd totdat je op **Submit** drukt. Je hebt een gratis GitHub-account nodig. (Gebruik je de opdrachtregeltool van GitHub, dan kan Claude het na jouw ja voor je versturen.)

### <a name="3-get-your-own-copy"></a>3. Neem je eigen kopie
Met je eigen kopie verandert een ja op een voorstel je PersiAlgo meteen, beslis jij wat erin komt, en kun je jouw versie met anderen delen.

**Waarom een kopie op je computer, niet alleen op GitHub:** als je een plugin installeert, houdt de app een eigen kopie bij en vervangt die bij elke update, dus PersiAlgo kan die kopie niet veranderen. Om zichzelf te verbeteren heeft PersiAlgo een kopie nodig die de app rechtstreeks uit een map van jou laadt. Je fork op GitHub is waar die kopie wordt bewaard en gedeeld.

> [!NOTE]
> **De licentie in gewone woorden:** je mag PersiAlgo gebruiken, aanpassen en delen. Deel je een aangepaste versie, deel die dan onder dezelfde licentie (AGPL-3.0-or-later), met de broncode. Draai je een aangepaste versie via een netwerk voor anderen, bijvoorbeeld in een onlinedienst, bied hun dan ook de broncode aan.

**Je hebt nodig:** een gratis GitHub-account.

1. **Maak je kopie op GitHub.** Open [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) en druk op **Fork**. Nu heb je `github.com/YOUR-NAME/persialgo`.
2. **Laat Claude het instellen.** Open het tabblad Code in een willekeurige map en zeg:
   > *Ik heb PersiAlgo geforkt naar github.com/YOUR-NAME/persialgo. Download het naar een map met de naam persialgo in mijn thuismap, en stel alles zo in dat de Claude-app mijn kopie laadt in plaats van de geïnstalleerde. Leg elke stap uit voordat je hem uitvoert.*

   Claude downloadt je kopie en koppelt de pluginmap ervan in `~/.claude/skills/`, waar de app bij elke nieuwe sessie persoonlijke plugins oppikt. Het verwijdert ook de geïnstalleerde PersiAlgo: zolang die geïnstalleerd is, krijgt die voorrang en wordt jouw kopie genegeerd. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **Controleer of het gelukt is.** Begin een nieuw gesprek en vraag *"Welke kopie van PersiAlgo is geladen?"* Claude kan zien uit welke map hij geladen is. Wijzigingen in je kopie gelden vanaf je volgende nieuwe gesprek.

**Vanaf dan:**
- Als je ja zegt tegen een voorstel, verandert Claude je kopie en slaat het op als een stap die je ongedaan kunt maken. Je volgende gesprek gebruikt de nieuwe versie.
- Om je wijzigingen op GitHub te bewaren, zeg *"push mijn PersiAlgo-wijzigingen naar mijn fork"*.
- Om een wijziging aan het oorspronkelijke project aan te bieden, zeg *"open een pull request voor die wijziging"*. Dezelfde privacyregels als bij delen zijn van toepassing.
- Om het nieuwste van het origineel binnen te halen, zeg *"haal de nieuwste wijzigingen van kuialek/persialgo binnen en vertel me wat er veranderd is"*.

<details>
<summary><b>Je versie met anderen delen</b></summary>

Zij voegen `YOUR-NAME/persialgo` toe als marketplace en installeren **persialgo** daaruit, precies zoals bij [Installeer het](#1-install-it-once). In een terminal is dat één regel: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

Hebben ze PersiAlgo al, dan verwijderen ze eerst de marketplace **persialgo**, zoals bij [Uitzetten](#turning-it-off) (of `/plugin marketplace remove persialgo` in een terminal). Jouw marketplace heeft dezelfde naam als het origineel, en Claude Code voegt geen tweede marketplace toe onder een naam die al bezet is. Verwijderen verwijdert PersiAlgo, maar hun projecten houden hun `persi`-mappen, dus hun notities blijven. Om later terug te gaan naar het origineel, doen ze hetzelfde met `kuialek/persialgo`.

Elke wijziging heeft een nieuw versienummer nodig, anders krijgen mensen die jouw versie hebben geïnstalleerd hem niet. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ Terug naar boven</a></p>

---

## <a name="for-developers"></a>Voor ontwikkelaars

### <a name="layout"></a>Indeling
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
Hoe het werkt, en de poolster waaraan elke wijziging wordt getoetst: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). Wat Claude elke beurt te horen krijgt: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). Regels waar zelfverbetering nooit aan mag komen: [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>Draaien vanuit een kloon
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` is een terminaloptie voor één sessie. Koppel in de desktopapp in plaats daarvan de pluginmap in `~/.claude/skills/`: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. Hij laadt als `persialgo@skills-dir` in elke nieuwe sessie, in de app en de terminal. Verwijder in beide gevallen eerst de marketplace-kopie: een geïnstalleerde plugin met dezelfde naam krijgt voorrang, en de andere kopie wordt overgeslagen. In een kloon maakt `/persialgo:improve` van goedgekeurde voorstellen commits met een CHANGELOG-regel en een verhoogde patchversie.

### <a name="tests"></a>Tests
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>Uitbrengen
`plugin.json` stelt een versie in, die geïnstalleerde kopieën daaraan vastzet: een wijziging bereikt gebruikers pas als de versie omhooggaat. Marketplaces van derden werken zichzelf standaard niet bij, dus gebruikers werken het zelf bij (in het Plugins-scherm van de app, of met `claude plugin update persialgo@persialgo`) en draaien daarna `/reload-plugins` of herstarten.

### <a name="project-memory-layout"></a>Indeling van het projectgeheugen
<details>
<summary>Wat elk bestand in <code>persi/</code> doet, en welke git negeert</summary>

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

### <a name="troubleshooting-technical"></a>Problemen oplossen (technisch)
- Sinds v0.2 draait PersiAlgo als mod in Claude Code en heeft het geen Node.js nodig, dus een foutmelding "node not found" kan niet van PersiAlgo komen.
- In een terminalsessie laat `/context` na `/clear` zien hoe klein het opnieuw geladen geheugen is, en `claude --debug` logt elke PersiAlgo-hook die is mislukt.

### <a name="translations"></a>Vertalingen
De Engelse README is leidend. De vertalingen in [`i18n/`](./) volgen de secties een op een, en houden opdrachten, bestandsnamen en links precies zoals ze daar staan. Ze kunnen achterlopen: als ze verschillen, heeft het Engels gelijk. Een fout gezien in jouw taal? Open een issue of een pull request.

Hoe elke vertaling ervoor staat, en hoe je er een nakijkt of bijwerkt: [i18n/README.md](README.md).

### <a name="contributing"></a>Bijdragen
Zie [CONTRIBUTING.md](../CONTRIBUTING.md). Bijdragen komen binnen onder dezelfde licentie, elke pull request noemt de frictie die hij oplost, nieuw gedrag wordt getoetst aan de poolster (verlies niets wat ertoe doet, laad niets wat er niet toe doet), en niets mag ertegenin gaan, en issues zijn de openbare lijst met voorstellen.

## <a name="license"></a>Licentie
AGPL-3.0-or-later (GNU Affero General Public License, versie 3 of een latere versie). Zie [LICENSE](../LICENSE). Versies tot en met 0.2.2 zijn uitgebracht onder GPL-3.0-or-later, en blijven daaronder vallen.

<p align="right"><a href="#readme-top">↑ Terug naar boven</a></p>
