<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude zapomíná. PersiAlgo mu dává zápisník.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Needs a native check](https://img.shields.io/badge/translation-needs_native_check-e3a008)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · **Čeština** · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!NOTE]
> 🔍 **Potřebuje kontrolu rodilým mluvčím.** Tento překlad zatím nezkontroloval žádný rodilý mluvčí. Pokud něco zní špatně, otevřete issue nebo pull request.
>
> Přeloženo z anglického README s pomocí AI. Tlačítka a hlášky na obrazovce zůstávají anglicky, tak jak je uvidíte. Rozhodující je anglická verze a může být novější. Přeloženo pro PersiAlgo 0.2.3.

Dlouhé konverzace s Claude se zpomalují a zamotávají a nová konverzace začíná od nuly. PersiAlgo vede pro každý projekt krátký zápisník ve složce na vašem počítači: na čem pracujete, co jste rozhodli, co přijde dál. Každá nová konverzace začíná tím, že si ho přečte. Takže můžete začínat znovu, jak často chcete, a už nikdy nemusíte všechno vysvětlovat od začátku.

Všechno v PersiAlgo se řídí jedním pravidlem: **neztratit nic, na čem záleží, nenačítat nic, na čem nezáleží.** Každé slovo, které Claude čte, stojí čas a tokeny, stejně jako každá minuta, kterou strávíte opakovaným vysvětlováním. PersiAlgo udržuje vaši práci souvislou z jedné konverzace do další a sladěnou, když je jich otevřeno víc najednou, zatímco Claude čte co nejméně. ([Co vám ušetří](#what-it-saves-you))

Také si všímá, co se pokazilo, a navrhuje, jak se zlepšit. Bez vašeho souhlasu se nic nezmění.

> [!NOTE]
> Verze 0.2, stále se testuje. Počítejte se změnami.

**Kde chcete začít?**
- 👀 [Jen jsem zvědavý: co to je?](#what-it-does)
- ⏱️ [Chci to vyzkoušet (asi 5 minut)](#try-it-in-5-minutes)
- 🗂️ [Používám to na svých projektech](#everyday-use)
- 🍴 [Chci vlastní verzi PersiAlgo](#make-it-yours)
- 🛠️ [Jsem vývojář](#for-developers)

---

## <a name="what-it-does"></a>Co to dělá

<table>
<tr>
<th width="50%">Bez PersiAlgo</th>
<th width="50%">S PersiAlgo</th>
</tr>
<tr>
<td valign="top">Hodinu s Claude na něčem pracujete. Konverzace se prodlužuje, Claude začíná ztrácet nit a každá odpověď stojí víc, protože Claude pokaždé znovu čte celou konverzaci. Začnete novou konverzaci a Claude netuší, co jste dělali.</td>
<td valign="top">Zatímco pracujete, Claude vede jednostránkové shrnutí toho, jak věci stojí, a k tomu deník rozhodnutí. Když je úkol hotový, Claude řekne <b>"↻ Good reset point"</b>. Začnete novou konverzaci a Claude naváže tam, kde jste skončili, protože začíná ze zápisníku, ne ze staré konverzace.</td>
</tr>
</table>

### <a name="how-it-works"></a>Jak to funguje

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 Píšete si s Claude"] --> B["📓 Claude průběžně<br/>aktualizuje zápisník"]
    B --> C{"Úkol hotový, nebo se<br/>konverzace protahuje?"}
    C -- "ještě ne" --> A
    C -- "ano" --> D["↻ Good reset point:<br/>napíšete /clear"]
    D --> E["✨ Nová konverzace si přečte<br/>zápisník a vaše poslední<br/>tři výměny"]
    E --> A
```

### <a name="what-it-saves-you"></a>Co vám ušetří
- **Opakované vysvětlování.** Nová konverzace začíná ze zápisníku, takže projekt nevyprávíte znovu a Claude nestráví první odpovědi zjišťováním, jak věci stojí.
- **Nafouknuté konverzace.** Claude před každou odpovědí znovu čte celou konverzaci, takže dlouhá konverzace stojí pokaždé víc a zamotává se. PersiAlgo vám řekne, kdy začít znovu, a nic důležitého se přitom neztratí.
- **Co zahodí kompaktování.** Když se konverzace zaplní, Claude Code ji zkompaktuje: napíše vlastní shrnutí toho, co bylo předtím, a podrobnosti, které jste potřebovali, mohou zmizet. S PersiAlgo místo toho začnete znovu ve vhodnou chvíli a to, co se přenáší, bylo zapsáno záměrně, tam, kde to můžete číst a opravit. Pokud ke kompaktování přesto dojde, Claude si zápisník přečte znovu s vaší další zprávou.
- **Čtení příliš mnoha věcí.** Claude začíná od několika malých souborů a cokoli dalšího otevře, jen když to vaše otázka potřebuje. V deníku vyhledává, místo aby ho četl celý.
- **Konverzace, které si nerozumí.** Několik konverzací otevřených v jednom projektu sdílí jeden zápisník, střídavě ho aktualizují a vidí nejnovější práci těch ostatních, takže jsou všechny ve stejném obraze.

Váží obě strany: pár tokenů se vyplatí utratit, když vám ušetří opakované vysvětlování, a nic se nenačítá „pro jistotu“.

### <a name="how-is-this-different-from-claudes-own-memory"></a>Čím se to liší od vlastní paměti Claude?

Claude si některé věci už pamatuje. PersiAlgo dělá jinou práci a funguje vedle ostatních. Nic nemusíte vypínat.

|  | Paměť aplikace Claude (Chat) | Vlastní paměť Claude Code | PersiAlgo |
|---|---|---|---|
| **Určeno pro** | Chatování v aplikaci Claude | Claude Code, napříč všemi vašimi projekty | Claude Code, jeden projekt najednou |
| **Co si uchovává** | Témata o vás: vaši roli, vaše preference, vaši rozdělanou práci | Pravidla, která pro Claude píšete (CLAUDE.md), a poznámky, které si Claude vede o vás a vašich projektech | Kde tento projekt právě teď stojí, rozhodnutí a jejich důvody, co se pokazilo, a doslovný deník každé výměny |
| **Kde je uložena** | Ve vašem účtu Claude | CLAUDE.md je ve vašem projektu. Vlastní poznámky Claude jsou ve skryté složce ve vaší domovské složce | Složka `persi` ve vašem projektu, hned vedle vaší práce |
| **Nová konverzace začíná s** | Tím, co si o vás pamatuje | Vašimi pravidly a poznámkami Claude | Aktuálním stavem projektu a vašimi posledními třemi výměnami |
| **Řekne vám, kdy začít znovu** | ❌ Ne | ❌ Ne | ✅ Ano |
| **Sama se zlepšuje** | ❌ Ne | ❌ Ne | ✅ Navrhuje změny sám sebe a vy schvalujete každou zvlášť |

Zkrátka: paměť Claude je o **vás**. PersiAlgo je o **projektu**: kde dnes stojí, co se rozhodlo a co přijde dál.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>A čím se liší od jiných nástrojů pro paměť?

Lidé vymysleli mnoho způsobů, jak dát asistentům AI paměť. Většina spadá do jednoho ze čtyř druhů.

<details>
<summary><b>Porovnat čtyři druhy</b></summary>

| Druh | Příklady | Jak to funguje | V porovnání s PersiAlgo |
|---|---|---|---|
| **Soubory s pravidly, které píšete vy** | CLAUDE.md, AGENTS.md, pravidla Cursoru | Textový soubor s pokyny, který asistent čte na začátku | Skvělé pro trvalá pravidla jako "always reply in British English". Nesleduje, kde vaše práce stojí, pokud ho sami nepřepíšete. PersiAlgo přidá do CLAUDE.md jeden řádek a měnící se část drží v `persi` |
| **Soubory zápisníku, které necháváte aktualizovat** | Memory Bank v Cline | Hrstka textových souborů. Řeknete "update memory bank", když je chcete obnovit | Nejbližší příbuzný PersiAlgo: obyčejné soubory, které si můžete přečíst. Rozdíl: PersiAlgo aktualizuje svůj zápisník průběžně, aniž by ho někdo žádal, sám vede deník a řekne vám, kdy začít znovu |
| **Poznámky, které si asistent vede sám** | Automatická paměť Claude Code | Asistent rozhoduje, co si uloží, do skryté složky mimo váš projekt | Žádná údržba, ale mimo dohled. Zápisník PersiAlgo je v projektu, kde ho vidíte, můžete upravit a vzít s sebou |
| **Paměťové databáze** | Plugin claude-mem. Pro vývojáře, kteří stavějí aplikace: Mem0, Zep, Letta | Zachycuje, co se děje, do databáze a později vrací příslušné kousky | Výkonné a automatické, ale nemůžete je prostě otevřít a opravit řádek a některé potřebují další software běžící na pozadí. PersiAlgo jsou obyčejné textové soubory a nic víc |

</details>

PersiAlgo odlišuje ta kombinace: zápisník, který si můžete přečíst, udržovaný za vás, který načítá jen to podstatné, řekne vám, kdy začít znovu, a s vaším souhlasem se zlepšuje.

**Můžu ho používat spolu s ostatními?** Soubory s pravidly a vlastní paměť Claude: ano, PersiAlgo je stavěný tak, aby fungoval vedle nich. Říká Claude, aby poznámky k projektu ukládal do `persi` a fakta o vás do vlastní paměti Claude, takže se nic neukládá dvakrát. Jiný paměťový plugin je možný, ale pak na začátku každé konverzace načítají poznámky dva systémy, což znamená víc čtení pro Claude a možná stejnou poznámku na dvou místech. Zkoušejte jeden po druhém. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>Je to bezpečné? Kolik to stojí?
- 🔒 **Váš zápisník zůstává na vašem počítači.** Jsou to obyčejné textové soubory ve složce projektu. Otevřete je, čtěte, upravujte.
- 📵 **PersiAlgo nikdy sám nic nikam neposílá.** Jediné, co může opustit váš počítač, je nápad na vylepšení, který se rozhodnete sdílet. Nejdřív uvidíte přesný text a bez vašeho souhlasu nic neodejde.
- 🆓 **Je zdarma a open source** (licence AGPL). Potřebujete Claude Code, který je součástí placených tarifů Claude (Pro a vyšší). Bezplatný tarif ho nezahrnuje.
- 🪶 **Je lehký.** Na začátku každé konverzace Claude přečte nejvýš 10 000 znaků zápisníku, zhruba tři stránky. Vedení deníku nestojí nic, protože ho PersiAlgo píše, aniž by o to žádal Claude.
- ↩️ **Snadno se vrací zpět.** Smažte složku `persi` a projekt je zase jako dřív.

<p align="right"><a href="#readme-top">↑ Zpět nahoru</a></p>

---

## <a name="try-it-in-5-minutes"></a>Vyzkoušejte za 5 minut

### <a name="what-you-need"></a>Co potřebujete
- **Desktopovou aplikaci Claude** pro Mac nebo Windows ([stáhnout](https://claude.com/download)), přihlášenou.
- **Placený tarif Claude** (Pro nebo vyšší). Claude Code není součástí bezplatného tarifu.
- Kartu **Code** v této aplikaci. To je Claude Code: část Claude, která pracuje se soubory ve složce na vašem počítači.

> [!NOTE]
> **Jen Claude Code.** PersiAlgo je plugin pro Claude Code, takže funguje na kartě Code v desktopové aplikaci Claude a v Claude Code v terminálu. Nefunguje v Chatu aplikace ani na claude.ai, protože tam pluginy Claude Code neběží.

### <a name="1-install-it-once"></a>1. Nainstalujte (jednou)
1. Na kartě Code klikněte na **+** vedle pole pro zprávu a pak na **Plugins**.
2. Zvolte **Add marketplace** a napište `kuialek/persialgo`. (Marketplace je seznam pluginů; tento obsahuje PersiAlgo.)
3. Nainstalujte plugin **persialgo**.

> [!IMPORTANT]
> **Nainstalujte ho pro sebe.** Stiskněte přímo **Install**, nebo v jeho nabídce zvolte **Install for me**, aby byl PersiAlgo ve všech vašich projektech. Další dvě možnosti, **Install for project (shared)** a **Install for project (personal)**, dají PersiAlgo jen do jedné složky a lišta pro zapnutí se nikde jinde neobjeví.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

Druhý plugin, **appbuildalgo**, zatím můžete přeskočit ([co to je](#add-on-appbuildalgo)).

<details><summary>Používáte Claude Code v terminálu?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. Vytvořte cvičný projekt
Projekt je prostě složka. Vytvořte prázdnou složku, třeba `trip-planner` ve složce Dokumenty. Pak spusťte novou relaci na kartě Code: klikněte na volbu složky projektu vedle volby prostředí a vyberte svou složku. (Vyberte ji tam, v aplikaci. Napsání cesty ke složce do terminálu ji neotevře.) Vyberte přímo `trip-planner`, ne Dokumenty: [proč na tom záleží](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>3. Zapněte PersiAlgo
Lišta nad polem pro zprávu hlásí **PersiAlgo isn't on in this project**. Stiskněte **Turn on**.

> [!TIP]
> **Když se nic nestane:** napište `/persialgo:init` a stiskněte Enter. (Stávalo se to ve verzi 0.2.0 a ve 0.2.1 je to opravené.)

Claude se zeptá, jestli chcete edici **Lite**, nebo **Obsidian**. Řekněte Lite ([jaký je rozdíl?](#lite-or-obsidian)). Pak položí nejvýš tři krátké otázky: o čem projekt je, co právě děláte a co nikdy nesmí dělat. Na každou stačí jedna věta.

### <a name="4-watch-it-remember"></a>4. Sledujte, jak si pamatuje
1. Řekněte Claude něco, třeba: *"Plánuju čtyři dny v Lisabonu v květnu. Rozpočet 800 €. Nemám rád muzea."* Chvíli si o tom povídejte.
2. Napište `/clear` a stiskněte Enter. Tím začne nová konverzace: ta stará Claude zmizí z očí.
3. Zeptejte se: *"Kde jsme skončili?"*

Claude odpoví ze zápisníku: Lisabon, květen, 800 €, žádná muzea. Tak pracuje PersiAlgo. 🎉

### <a name="what-youll-see"></a>Co uvidíte

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| Kde | Co tam stojí | Co to znamená |
|---|---|---|
| Nad polem pro zprávu | **PersiAlgo isn't on in this project** se dvěma tlačítky, **Turn on** a **Not in this project** | PersiAlgo je nainstalovaný, ale v této složce ještě není zapnutý |
| Nad polem pro zprávu, před vaší první zprávou | **PersiAlgo · 2 recent conversations here. Load at start:** s možnostmi **Standard**, **All recent** a **None** | V tomto projektu máte další konverzace. Standard načte jejich krátký seznam (a po `/clear` konec té, kterou jste vymazali); All recent načte jejich nejnovější výměny; None nenačte nic. Když to přejdete, platí Standard |
| Pod polem pro zprávu | **PersiAlgo on · 3 since reset · 18% full** | Je zapnutý. První číslo počítá vaše výměny od posledního nového začátku; druhé říká, jak plná je tato konverzace |
| Na konci odpovědi | **↻ Good reset point: type /clear.** | Dobrá chvíle začít novou konverzaci |
| Na konci odpovědi | **PersiAlgo proposal: … Approve?** | Claude má nápad, jak vylepšit samotný PersiAlgo. Řekněte ano, nebo ne |
| Ve složce projektu | Nová složka **persi** | Zápisník ([co je uvnitř](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ Zpět nahoru</a></p>

---

## <a name="everyday-use"></a>Každodenní používání

### <a name="the-rhythm"></a>Rytmus
1. **Otevřete složku svého projektu** na kartě Code a pište si jako obvykle.
2. **Když Claude řekne ↻ Good reset point, napište `/clear`.** Claude to říká, když je úkol hotový, když změníte téma nebo když se konverzace protáhla (PersiAlgo mu to připomene po 12 výměnách nebo jakmile je konverzace z poloviny plná). Nic důležitého se neztratí.
3. **Vraťte se kdykoli,** zítra nebo příští měsíc, a zeptejte se *"Kde jsme skončili?"*

Mějte jednu složku na projekt. Každá dostane vlastní zápisník.

### <a name="open-the-projects-own-folder"></a>Otevřete vlastní složku projektu
PersiAlgo pracuje ve složce, se kterou byla relace otevřena, a zápisník (`persi`) drží přímo v ní. Proto vždy otevírejte vlastní složku projektu, například `~/Documents/trip-planner`:

```
~/Documents/              ✗ ne složku nad ní
└── trip-planner/         ✓ otevřete tuhle
    ├── persi/            ← tady bydlí zápisník
    └── photos/           ✗ ani složku uvnitř
```

- **Ne složku nad ní** (`~/Documents`). PersiAlgo by vedl jeden zápisník pro všechno v Dokumentech, míchal by vaše projekty a zápisník uvnitř `trip-planner` by neviděl.
- **Ani složku uvnitř** (`~/Documents/trip-planner/photos`). PersiAlgo hledá zápisník v `photos`, nenajde ho a nabídne zapnutí tam, čímž by vznikl druhý zápisník. Pokud vidíte **PersiAlgo isn't on in this project** ve složce, kde víte, že je zapnutý, nejspíš jste otevřeli špatnou složku.

V jednom projektu můžete mít otevřených několik konverzací najednou. Každá si vede vlastní deník a počítadlo a zápisník sdílejí: `state.md` mění postupně a Claude se dozví, když ho změnila jiná konverzace.

### <a name="commands"></a>Příkazy
Nemusíte si je pamatovat. Kromě `/clear` a `/persialgo:scout` můžete také požádat vlastními slovy, třeba *"zapni tady PersiAlgo"* nebo *"pošli ten nápad do projektu PersiAlgo"*.

| Napište tohle | Co to dělá | Kdy použít | Kdo to může spustit |
|---|---|---|---|
| Tlačítko **Turn on**, nebo `/persialgo:init` | Vytvoří v této složce zápisník `persi` a položí pár otázek, aby ho naplnil | Jednou na projekt | Vy, nebo Claude, když ho požádáte |
| Tlačítko **Not in this project** | Natrvalo skryje lištu pro zapnutí v této složce | Pro složky, které zápisník nepotřebují. Později tam stejně můžete napsat `/persialgo:init` | Vy |
| `/clear` | Začne novou konverzaci. Zápisník zůstává | Když Claude řekne ↻ Good reset point, nebo když přecházíte k něčemu novému | **Jen vy** |
| `/persialgo:improve` | Promění to, co se pokazilo, v návrhy na vylepšení PersiAlgo, nebo provede návrh, který jste schválili | Poté, co řeknete ano na **PersiAlgo proposal**, nebo občas, abyste prošli, co se pokazilo | Vy, nebo Claude, když řeknete ano |
| `/persialgo:share` | Pošle jeden nápad na vylepšení do projektu PersiAlgo na GitHubu, po kontrole soukromí a vašem souhlasu ([podrobnosti](#2-share-ideas-back)) | Když chcete, aby se zlepšil i PersiAlgo všech ostatních | Vy, nebo Claude, když řeknete ano |
| `/persialgo:scout` | Hledá na webu novinky v nástrojích AI a probírá s vámi, jak by je PersiAlgo mohl využít. Jen navrhuje; nikdy nic nemění | Občas, řekněme jednou za měsíc | **Jen vy**: napište ho sami |
| `/appbuildalgo:build` *co postavit* | Staví funkci krok za krokem, s kontrolami po cestě ([doplněk](#add-on-appbuildalgo)) | Větší stavební práce, pokud máte doplněk nainstalovaný | Vy, nebo Claude, když ho požádáte |

### <a name="whats-in-the-persi-folder"></a>Co je ve složce persi
| Soubor | Co to je | Smíte ho upravovat? |
|---|---|---|
| `state.md` | Jedna stránka: o čem projekt je, co se právě děje, co přijde dál, otevřené otázky, čemu se vyhnout. Claude ji aktualizuje, jak práce postupuje | Ano. Pokud je něco špatně, opravte to, nebo to řekněte Claude |
| `CONTEXT-MAP.md` | Rozcestníky pro Claude: "když mluvíme o X, podívej se do Y". Claude otevře soubor, jen když jeho rozcestník sedí, takže nečte pokaždé všechno | Ano. Nebo řekněte *"přidej rozcestník: když mluvíme o rozpočtu, podívej se do budget.md"* |
| `decisions.md` | Deník rozhodnutí a jejich důvodů. Jen se do něj přidává | Přidávejte, chcete-li; staré řádky nepřepisujte |
| `friction-log.md` | Věci, které se pokazily, například když Claude něco špatně pochopil nebo dělal práci znovu. PersiAlgo se z toho učí | Přidávejte, chcete-li |
| `thread.md` | Nejnovější tři výměny ze všech vašich konverzací tady, zapisované automaticky | Nechte ho být: píše ho PersiAlgo |
| `log/` | Doslovný deník každé výměny, jeden soubor na konverzaci a den | Nechte ho být: píše ho PersiAlgo |
| `settings.json` | Kolik PersiAlgo načte na začátku každé konverzace (`limits`, ve znacích, od 500 do 30 000) a co načte z vašich ostatních konverzací (`recentAtStart`: `auto`, `all` nebo `none`). Vyšší limity stojí v každé konverzaci víc tokenů | Ano. Projekty založené před verzí 0.2.2 ho nemají: zkopírujte ho ze šablony, nebo požádejte Claude |
| `PRIVATE.md` | Volitelný. Pokud existuje, PersiAlgo nikdy nenabídne sdílení čehokoli z tohoto projektu | Vytvořte ho, nebo smažte |
| `OBSIDIAN.md` | Volitelný. Zapne edici Obsidian | Vytvořte ho, nebo smažte |

### <a name="lite-or-obsidian"></a>Lite, nebo Obsidian?
- **Lite** (výchozí): obyčejné textové soubory. Otevřou se v jakékoli aplikaci a GitHub je hezky zobrazí.
- **Obsidian**: tytéž soubory a k tomu myšlenková mapa vašich rozcestníků (`persi/map.canvas`) pro poznámkovou aplikaci [Obsidian](https://obsidian.md). PersiAlgo ji po každé odpovědi překreslí. Pro přepnutí přidejte nebo smažte `persi/OBSIDIAN.md`.

Obě edice používají stejný zápisník, takže každé vylepšení pomáhá oběma.

### <a name="private-projects"></a>Soukromé projekty
- PersiAlgo sám váš zápisník nikdy nikam neposílá.
- Pokud je váš projekt v gitu a někam ho pushnete, `state.md`, `decisions.md` a další stránky zápisníku jdou s ním, protože jsou součástí projektu. Doslovný deník (`log/`, `thread.md`) ve výchozím stavu zůstává na vašem počítači.
- Nechcete se nikdy dočkat otázky na sdílení z určitého projektu? Když se zeptá, odpovězte **Never from this project**, nebo vytvořte `persi/PRIVATE.md`.

### <a name="add-on-appbuildalgo"></a>Doplněk: appBuildAlgo
Pro stavbu aplikací nebo kódu. Popíšete, co chcete, a čtyři pomocníci se střídají:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 Kritik<br/>zkontroluje plán,<br/>zeptá se na nejasnosti"] --> B["🔨 Stavitel<br/>to postaví"]
    B --> V["🧪 Ověřovatel<br/>to otestuje"]
    V -- "neprojde (až 3 kola)" --> B
    V -- "projde" --> D["📝 Dokumentarista<br/>sepíše, co se udělalo"]
```

Před riskantními kroky se vás zeptá podle seznamu, který řídíte v `persi/APPROVALS.md`. Potřebuje mít v projektu zapnutý PersiAlgo. Nainstalujte **appbuildalgo** ze stejného marketplace, pak napište `/appbuildalgo:build` a řekněte, co chcete postavit.

### <a name="turning-it-off"></a>Vypnutí
- **V jednom projektu:** smažte nebo přejmenujte složku `persi`. PersiAlgo také přidal do `CLAUDE.md` jeden řádek, který ukazuje na zápisník; ten můžete smazat také.
- **Všude:** klikněte na **+** → **Plugins** → **Manage plugins**, najděte persialgo a odeberte ho. Aplikace se před odinstalováním čehokoli zeptá **Remove plugin?**. Odebrání marketplace **persialgo** udělá totéž v jednom kroku, protože odebrání marketplace odinstaluje i jeho pluginy. V terminálu: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>Když něco nesedí
- **Turn on nic neudělalo:** napište `/persialgo:init` a stiskněte Enter. Aktualizace PersiAlgo na 0.2.1 nebo novější tlačítko opraví.
- **Pod polem pro zprávu chybí řádek "PersiAlgo on":** zobrazuje se jen ve složkách, kde je PersiAlgo zapnutý. Napište `/clear` a podívejte se znovu po další odpovědi Claude.
- **PersiAlgo se neukazuje v mých dalších projektech:** nejspíš byl nainstalován jen pro jeden projekt. Odeberte ho a nainstalujte znovu přes **Install** nebo **Install for me**.
- **Zdá se, že Claude něco zapomněl:** zeptejte se *"Co stojí v persi/state.md?"* Pokud Claude odpoví bez otevření souboru, PersiAlgo funguje a stránka je jen zastaralá. Řekněte *"aktualizuj state.md podle toho, kde jsme"*.
- **Pořád to nejde?** Zeptejte se Claude *"Je v této konverzaci načtený PersiAlgo?"* Vidí, jestli zápisník PersiAlgo dorazil.

<p align="right"><a href="#readme-top">↑ Zpět nahoru</a></p>

---

## <a name="make-it-yours"></a>Přizpůsobte si ho

Jsou tři kroky a můžete se zastavit u kteréhokoli z nich.

### <a name="1-shape-it-as-you-go-no-setup"></a>1. Tvarujte ho za pochodu (bez nastavování)
- **Odpovídejte na návrhy.** Každý **PersiAlgo proposal: … Approve?** vychází z něčeho, co se vám pokazilo. Když řeknete ano, Claude spustí `/persialgo:improve`. Nainstalovaný PersiAlgo se při každé aktualizaci nahrazuje, takže sám sebe změnit nemůže. Místo toho Claude nabídne poslat nápad do projektu (krok 2). Jakmile máte vlastní kopii (krok 3), ano změní přímo vaši kopii.
- **Přidávejte rozcestníky** do `CONTEXT-MAP.md` pro soubory, ke kterým se pořád vracíte.
- **Občas spusťte `/persialgo:scout`**, abyste slyšeli, co nového v nástrojích AI by mohlo pomoct.

### <a name="2-share-ideas-back"></a>2. Sdílejte nápady zpátky
Když schválíte návrh, PersiAlgo ho může poslat do projektu jako veřejný nápad (GitHub „issue“), který si může přečíst kdokoli. Tak každá kopie pomáhá PersiAlgo zlepšovat.
- Claude se nejdřív zeptá a ukáže vám přesný text, než cokoli odejde. Každé ano platí pro jeden nápad.
- Text popisuje problém jen obecně. Vestavěná kontrola zachytí cesty k souborům, názvy projektů a jména lidí, e-mailové adresy, odkazy a klíče a odstraní je dřív, než se vás zeptá.
- Odesíláte to sami: Claude vám dá odkaz na předvyplněnou stránku GitHubu a nic se neodešle, dokud nestisknete **Submit**. Potřebujete bezplatný účet na GitHubu. (Pokud používáte nástroj GitHubu pro příkazovou řádku, Claude to po vašem ano může odeslat za vás.)

### <a name="3-get-your-own-copy"></a>3. Mějte vlastní kopii
Vlastní kopie znamená, že ano na návrh změní váš PersiAlgo hned, vy rozhodujete, co do něj přijde, a svou verzi můžete sdílet s ostatními.

**Proč kopie na počítači, ne jen na GitHubu:** když nainstalujete plugin, aplikace si drží vlastní kopii a při každé aktualizaci ji nahradí, takže PersiAlgo tuto kopii změnit nemůže. Aby se mohl zlepšovat, potřebuje PersiAlgo kopii, kterou aplikace načítá přímo z vaší složky. Váš fork na GitHubu je místo, kde se tato kopie zálohuje a sdílí.

> [!NOTE]
> **Licence jednoduše:** PersiAlgo smíte používat, měnit a sdílet. Pokud sdílíte upravenou verzi, sdílejte ji pod stejnou licencí (AGPL-3.0-or-later) a se zdrojovým kódem. Pokud upravenou verzi provozujete pro jiné lidi přes síť, třeba v online službě, nabídněte i jim její zdrojový kód.

**Budete potřebovat** bezplatný účet na GitHubu.

1. **Vytvořte si kopii na GitHubu.** Otevřete [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) a stiskněte **Fork**. Teď máte `github.com/YOUR-NAME/persialgo`.
2. **Nechte Claude, ať ji nastaví.** Otevřete kartu Code v libovolné složce a řekněte:
   > *Udělal jsem fork PersiAlgo na github.com/YOUR-NAME/persialgo. Stáhni ho do složky persialgo v mé domovské složce a nastav to tak, aby aplikace Claude načítala moji kopii místo nainstalované. Každý krok mi vysvětli, než ho uděláš.*

   Claude stáhne vaši kopii a nalinkuje její složku pluginu do `~/.claude/skills/`, odkud si aplikace při každé nové relaci bere osobní pluginy. Také odinstaluje nainstalovaný PersiAlgo: dokud je nainstalovaný, má přednost a vaše kopie se ignoruje. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **Ověřte, že to funguje.** Začněte novou konverzaci a zeptejte se *"Která kopie PersiAlgo je načtená?"* Claude vidí složku, ze které je načtený. Změny ve vaší kopii platí od vaší příští nové konverzace.

**Od té doby:**
- Když řeknete ano na návrh, Claude změní vaši kopii a uloží to jako krok, který můžete vrátit. Vaše další konverzace použije novou verzi.
- Chcete-li změny uchovat na GitHubu, řekněte *"pushni moje změny PersiAlgo do mého forku"*.
- Chcete-li nabídnout změnu původnímu projektu, řekněte *"otevři pull request pro tu změnu"*. Platí stejná pravidla soukromí jako při sdílení.
- Chcete-li získat novinky z originálu, řekněte *"stáhni nejnovější změny z kuialek/persialgo a řekni mi, co se změnilo"*.

<details>
<summary><b>Sdílení vaší verze s ostatními</b></summary>

Přidají `YOUR-NAME/persialgo` jako marketplace a nainstalují z něj **persialgo**, stejně jako v [Nainstalujte](#1-install-it-once). V terminálu je to jeden řádek: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

Pokud už PersiAlgo mají, nejdřív odeberou marketplace **persialgo**, jako ve [Vypnutí](#turning-it-off) (nebo `/plugin marketplace remove persialgo` v terminálu). Váš marketplace má stejný název jako originál a Claude Code nepřidá druhý marketplace pod názvem, který je už obsazený. Odebrání odinstaluje PersiAlgo, ale jejich projekty si ponechají složky `persi`, takže jejich poznámky zůstanou. Chtějí-li se později vrátit k originálu, udělají totéž s `kuialek/persialgo`.

Každá změna potřebuje nové číslo verze, jinak ji ti, kdo si nainstalovali vaši verzi, nedostanou. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ Zpět nahoru</a></p>

---

## <a name="for-developers"></a>Pro vývojáře

### <a name="layout"></a>Struktura
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
Jak to funguje a polárka, podle které se posuzuje každá změna: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). Co se Claude říká v každém tahu: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). Pravidla, na která sebezlepšování nikdy nesmí sáhnout: [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>Spuštění z klonu
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` je volba terminálu jen pro jednu relaci. V desktopové aplikaci místo toho nalinkujte složku pluginu do `~/.claude/skills/`: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. Načte se jako `persialgo@skills-dir` v každé nové relaci, v aplikaci i v terminálu. V obou případech nejdřív odinstalujte kopii z marketplace: nainstalovaný plugin se stejným názvem má přednost a druhá kopie se přeskočí. V klonu `/persialgo:improve` promění schválené návrhy v commity se záznamem v CHANGELOG a zvýšením opravné verze.

### <a name="tests"></a>Testy
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>Vydávání
`plugin.json` nastavuje verzi, ke které připne nainstalované kopie: změna se k uživatelům dostane, jen když se verze zvýší. Marketplace třetích stran se ve výchozím stavu samy neaktualizují, takže uživatelé aktualizují sami (na obrazovce Plugins v aplikaci nebo přes `claude plugin update persialgo@persialgo`) a pak spustí `/reload-plugins` nebo restartují.

### <a name="project-memory-layout"></a>Struktura paměti projektu
<details>
<summary>Co dělá každý soubor v <code>persi/</code> a které git ignoruje</summary>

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

### <a name="troubleshooting-technical"></a>Řešení potíží (technické)
- Od verze v0.2 běží PersiAlgo uvnitř Claude Code jako mod a nepotřebuje Node.js, takže chyba "node not found" od něj pocházet nemůže.
- V terminálové relaci `/context` po `/clear` ukáže, jak malá je znovu načtená paměť, a `claude --debug` zaznamená každý hook PersiAlgo, který selhal.

### <a name="translations"></a>Překlady
Rozhodující je anglické README. Překlady v [`i18n/`](./) sledují jeho oddíly jeden po druhém a zachovávají příkazy, názvy souborů a odkazy přesně tak, jak jsou tam. Mohou zaostávat: když se liší, platí angličtina. Našli jste chybu ve svém jazyce? Otevřete issue nebo pull request.

Stav jednotlivých překladů a jak je zkontrolovat nebo aktualizovat: [i18n/README.md](README.md).

### <a name="contributing"></a>Přispívání
Viz [CONTRIBUTING.md](../CONTRIBUTING.md). Příspěvky se přijímají pod stejnou licencí, každý pull request uvádí, jaké tření odstraňuje, nové chování se posuzuje podle polárky (neztratit nic, na čem záleží, nenačítat nic, na čem nezáleží), nic proti ní nesmí jít a issues jsou veřejný seznam návrhů.

## <a name="license"></a>Licence
AGPL-3.0-or-later (GNU Affero General Public License, verze 3 nebo jakákoli pozdější). Viz [LICENSE](../LICENSE). Verze do 0.2.2 byly vydány pod GPL-3.0-or-later a pod ní zůstávají.

<p align="right"><a href="#readme-top">↑ Zpět nahoru</a></p>
