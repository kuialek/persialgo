<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude dimentica. PersiAlgo gli dà un quaderno.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Needs a native check](https://img.shields.io/badge/translation-needs_native_check-e3a008)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · **Italiano** · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!NOTE]
> 🔍 **Serve la revisione di un madrelingua.** Nessun madrelingua ha ancora controllato questa traduzione. Se qualcosa suona strano, apri una issue o una pull request.
>
> Tradotto dal README inglese con l'aiuto dell'IA. Pulsanti e messaggi sullo schermo restano in inglese, come li vedrai. Fa fede la versione inglese, che potrebbe essere più aggiornata. Tradotto per PersiAlgo 0.2.3.

Le conversazioni lunghe con Claude diventano lente e confuse, e una conversazione nuova riparte da zero. PersiAlgo tiene un breve quaderno per ogni progetto, in una cartella del tuo computer: a cosa stai lavorando, cosa hai deciso, cosa viene dopo. Ogni nuova conversazione inizia leggendolo. Così puoi ricominciare da capo tutte le volte che vuoi, senza dover mai rispiegare tutto.

Tutto in PersiAlgo segue una regola: **non perdere niente che conta, non caricare niente che non conta.** Ogni parola che Claude legge costa tempo e token, e lo stesso vale per ogni minuto che passi a rispiegare le cose. PersiAlgo mantiene il tuo lavoro continuo da una conversazione all'altra, e allineato quando ne hai aperte diverse insieme, mentre Claude legge il meno possibile. ([Cosa ti fa risparmiare](#what-it-saves-you))

Nota anche cosa va storto e propone modi per migliorarsi. Niente cambia senza il tuo sì.

> [!NOTE]
> Versione 0.2, ancora in fase di test. Aspettati dei cambiamenti.

**Da dove vuoi cominciare?**
- 👀 [Solo curiosità: cos'è?](#what-it-does)
- ⏱️ [Voglio provarlo (circa 5 minuti)](#try-it-in-5-minutes)
- 🗂️ [Lo uso nei miei progetti](#everyday-use)
- 🍴 [Voglio la mia versione di PersiAlgo](#make-it-yours)
- 🛠️ [Sono uno sviluppatore](#for-developers)

---

## <a name="what-it-does"></a>Cosa fa

<table>
<tr>
<th width="50%">Senza PersiAlgo</th>
<th width="50%">Con PersiAlgo</th>
</tr>
<tr>
<td valign="top">Lavori a qualcosa con Claude per un'ora. La conversazione si allunga, Claude comincia a perdere il filo, e ogni risposta costa di più perché Claude rilegge ogni volta l'intera conversazione. Apri una nuova conversazione, e Claude non ha idea di cosa stessi facendo.</td>
<td valign="top">Mentre lavori, Claude tiene un riepilogo di una pagina su come stanno le cose, più un diario delle decisioni. Quando un compito è finito, Claude dice <b>"↻ Good reset point"</b>. Apri una nuova conversazione, e Claude riprende da dove eri rimasto, perché parte dal quaderno e non dalla vecchia conversazione.</td>
</tr>
</table>

### <a name="how-it-works"></a>Come funziona

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 Parli con Claude"] --> B["📓 Claude tiene aggiornato<br/>il quaderno strada facendo"]
    B --> C{"Compito finito, o la<br/>conversazione si allunga?"}
    C -- "non ancora" --> A
    C -- "sì" --> D["↻ Good reset point:<br/>scrivi /clear"]
    D --> E["✨ Una nuova conversazione legge<br/>il quaderno e i tuoi ultimi<br/>tre scambi"]
    E --> A
```

### <a name="what-it-saves-you"></a>Cosa ti fa risparmiare
- **Rispiegare.** Una nuova conversazione parte dal quaderno, quindi non devi raccontare di nuovo il progetto, e Claude non spende le prime risposte a capire a che punto sono le cose.
- **Conversazioni gonfie.** Claude rilegge l'intera conversazione prima di ogni risposta, quindi una conversazione lunga costa di più ogni volta e diventa confusa. PersiAlgo ti dice quando ricominciare, e quando lo fai non si perde niente di importante.
- **Ciò che la compattazione butta via.** Quando una conversazione si riempie, Claude Code la compatta: scrive un suo riassunto di ciò che c'era prima, e dettagli che ti servivano possono sparire. Con PersiAlgo ricominci invece al momento giusto, e ciò che passa oltre è stato scritto apposta, dove puoi leggerlo e correggerlo. Se la compattazione avviene comunque, Claude rilegge il quaderno con il tuo messaggio successivo.
- **Leggere troppo.** Claude parte da pochi file piccoli e apre altro solo quando la tua domanda lo richiede. Cerca nel diario invece di leggerlo tutto.
- **Conversazioni disallineate.** Più conversazioni aperte su un progetto condividono un quaderno, lo aggiornano a turno e vedono il lavoro più recente delle altre, così restano tutte sulla stessa lunghezza d'onda.

Pesa entrambi i lati: vale la pena spendere qualche token se ti evita di rispiegare qualcosa, e niente viene caricato "per sicurezza".

### <a name="how-is-this-different-from-claudes-own-memory"></a>In cosa è diverso dalla memoria di Claude?

Claude ricorda già alcune cose. PersiAlgo fa un lavoro diverso, e funziona accanto agli altri. Non devi disattivare niente.

|  | Memoria dell'app Claude (Chat) | Memoria propria di Claude Code | PersiAlgo |
|---|---|---|---|
| **Pensata per** | Chattare nell'app Claude | Claude Code, in tutti i tuoi progetti | Claude Code, un progetto alla volta |
| **Cosa conserva** | Argomenti che ti riguardano: il tuo ruolo, le tue preferenze, il tuo lavoro in corso | Regole che scrivi per Claude (CLAUDE.md), e note che Claude tiene su di te e sui tuoi progetti | A che punto è questo progetto adesso, le decisioni e il perché, cosa è andato storto, e un diario parola per parola di ogni scambio |
| **Dove viene conservata** | Nel tuo account Claude | CLAUDE.md sta nel tuo progetto. Le note di Claude stanno in una cartella nascosta nella tua cartella home | Una cartella `persi` dentro il tuo progetto, accanto al tuo lavoro |
| **Una nuova conversazione inizia con** | Ciò che ricorda di te | Le tue regole e le note di Claude | Lo stato attuale del progetto, più i tuoi ultimi tre scambi |
| **Ti dice quando ricominciare** | ❌ No | ❌ No | ✅ Sì |
| **Migliora sé stessa** | ❌ No | ❌ No | ✅ Propone modifiche a sé stesso, e tu le approvi una per una |

In breve: la memoria di Claude riguarda **te**. PersiAlgo riguarda **il progetto**: a che punto è oggi, cosa è stato deciso e cosa viene dopo.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>E in cosa è diverso dagli altri strumenti di memoria?

Sono stati inventati molti modi per dare una memoria agli assistenti IA. La maggior parte rientra in uno di quattro tipi.

<details>
<summary><b>Confronta i quattro tipi</b></summary>

| Tipo | Esempi | Come funziona | Rispetto a PersiAlgo |
|---|---|---|---|
| **File di regole che scrivi tu** | CLAUDE.md, AGENTS.md, regole di Cursor | Un file di testo con istruzioni che l'assistente legge all'inizio | Ottimo per regole durature come "always reply in British English". Non tiene traccia di dove sia arrivato il tuo lavoro, a meno che non lo riscriva tu. PersiAlgo aggiunge una riga a CLAUDE.md e tiene la parte che cambia in `persi` |
| **File quaderno che gli chiedi di aggiornare** | Memory Bank di Cline | Una manciata di file di testo. Dici "update memory bank" quando vuoi aggiornarli | Il parente più stretto di PersiAlgo: file semplici che puoi leggere. La differenza: PersiAlgo aggiorna il quaderno strada facendo senza che glielo chieda, tiene il diario da solo e ti dice quando ricominciare |
| **Note che l'assistente tiene da solo** | La memoria automatica di Claude Code | L'assistente decide cosa salvare, in una cartella nascosta fuori dal tuo progetto | Nessuna manutenzione, ma fuori dalla vista. Il quaderno di PersiAlgo sta nel progetto, dove puoi vederlo, modificarlo e portarlo con te |
| **Database di memoria** | Il plugin claude-mem. Per gli sviluppatori che creano app: Mem0, Zep, Letta | Registra ciò che succede in un database e ne riporta le parti utili più tardi | Potente e automatico, ma non puoi semplicemente aprirlo e correggere una riga, e alcuni richiedono software aggiuntivo in esecuzione in background. PersiAlgo è solo file di testo e nient'altro |

</details>

Ciò che distingue PersiAlgo è la combinazione: un quaderno che puoi leggere, tenuto aggiornato per te, che carica solo ciò che serve, ti dice quando ricominciare e migliora con la tua approvazione.

**Posso usarlo insieme agli altri?** File di regole e memoria di Claude: sì, PersiAlgo è fatto per convivere con loro. Dice a Claude di tenere le note del progetto in `persi` e i fatti che ti riguardano nella memoria di Claude, così niente viene salvato due volte. Un altro plugin di memoria è possibile, ma allora due sistemi caricano note all'inizio di ogni conversazione: più lettura per Claude e forse la stessa nota in due posti. Provane uno alla volta. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>È sicuro? Quanto costa?
- 🔒 **Il tuo quaderno resta sul tuo computer.** Sono semplici file di testo nella cartella del tuo progetto. Aprili, leggili, modificali.
- 📵 **PersiAlgo non invia mai niente da nessuna parte di sua iniziativa.** L'unica cosa che può lasciare il tuo computer è un'idea di miglioramento che scegli di condividere. Vedi prima il testo esatto, e niente parte senza il tuo sì.
- 🆓 **È gratuito e open source** (licenza AGPL). Ti serve Claude Code, incluso nei piani a pagamento di Claude (Pro e superiori). Il piano gratuito non lo include.
- 🪶 **È leggero.** All'inizio di ogni conversazione, Claude legge al massimo 10.000 caratteri di quaderno, circa tre pagine. Tenere il diario non costa nulla, perché PersiAlgo lo scrive senza chiederlo a Claude.
- ↩️ **È facile da annullare.** Elimina la cartella `persi` e il progetto torna com'era.

<p align="right"><a href="#readme-top">↑ Torna su</a></p>

---

## <a name="try-it-in-5-minutes"></a>Provalo in 5 minuti

### <a name="what-you-need"></a>Cosa ti serve
- L'**app desktop di Claude** per Mac o Windows ([scarica](https://claude.com/download)), con l'accesso effettuato.
- Un **piano Claude a pagamento** (Pro o superiore). Claude Code non fa parte del piano gratuito.
- La scheda **Code** di quell'app. Quello è Claude Code: la parte di Claude che lavora con i file di una cartella sul tuo computer.

> [!NOTE]
> **Solo Claude Code.** PersiAlgo è un plugin di Claude Code, quindi funziona nella scheda Code dell'app desktop di Claude e in Claude Code nel terminale. Non funziona nella Chat dell'app né su claude.ai, che non eseguono plugin di Claude Code.

### <a name="1-install-it-once"></a>1. Installalo (una volta)
1. Nella scheda Code, fai clic su **+** accanto alla casella del messaggio, poi su **Plugins**.
2. Scegli **Add marketplace** e scrivi `kuialek/persialgo`. (Un marketplace è un elenco di plugin; questo contiene PersiAlgo.)
3. Installa il plugin **persialgo**.

> [!IMPORTANT]
> **Installalo per te.** Premi direttamente **Install**, oppure scegli **Install for me** dal suo menu, così PersiAlgo è presente in tutti i tuoi progetti. Le altre due scelte, **Install for project (shared)** e **Install for project (personal)**, mettono PersiAlgo in una sola cartella, e la barra per attivarlo non compare da nessun'altra parte.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

Puoi saltare l'altro plugin, **appbuildalgo**, per ora ([cos'è](#add-on-appbuildalgo)).

<details><summary>Usi Claude Code in un terminale?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. Crea un progetto di prova
Un progetto è solo una cartella. Crea una cartella vuota, per esempio `trip-planner` nei tuoi Documenti. Poi avvia una nuova sessione nella scheda Code: fai clic sul selettore della cartella del progetto, accanto al selettore dell'ambiente, e scegli la tua cartella. (Sceglila lì, nell'app. Scrivere il percorso di una cartella in un terminale non la apre.) Scegli proprio `trip-planner`, non Documenti: [perché è importante](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>3. Attiva PersiAlgo
Una barra sopra la casella del messaggio dice **PersiAlgo isn't on in this project**. Premi **Turn on**.

> [!TIP]
> **Se non succede niente:** scrivi `/persialgo:init` e premi Invio. (Succedeva nella versione 0.2.0 ed è stato corretto nella 0.2.1.)

Claude ti chiede se vuoi l'edizione **Lite** o **Obsidian**. Rispondi Lite ([qual è la differenza?](#lite-or-obsidian)). Poi fa fino a tre brevi domande: di cosa tratta il progetto, cosa stai facendo adesso e cosa non deve mai fare. Una frase per ciascuna basta e avanza.

### <a name="4-watch-it-remember"></a>4. Guardalo ricordare
1. Di' qualcosa a Claude, per esempio: *"Sto organizzando quattro giorni a Lisbona a maggio. Budget 800 €. Non mi piacciono i musei."* Parlane un po'.
2. Scrivi `/clear` e premi Invio. Così inizia una nuova conversazione: quella vecchia sparisce dalla vista di Claude.
3. Chiedi: *"Dove eravamo rimasti?"*

Claude risponde dal quaderno: Lisbona, maggio, 800 €, niente musei. Questo è PersiAlgo al lavoro. 🎉

### <a name="what-youll-see"></a>Cosa vedrai

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| Dove | Cosa dice | Cosa significa |
|---|---|---|
| Sopra la casella del messaggio | **PersiAlgo isn't on in this project** con due pulsanti, **Turn on** e **Not in this project** | PersiAlgo è installato ma non ancora attivo in questa cartella |
| Sopra la casella del messaggio, prima del tuo primo messaggio | **PersiAlgo · 2 recent conversations here. Load at start:** con **Standard**, **All recent** e **None** | Hai altre conversazioni in questo progetto. Standard ne carica un breve elenco (e, dopo `/clear`, la fine di quella che hai cancellato); All recent carica i loro scambi più recenti; None non carica nulla. Se lo ignori, vale Standard |
| Sotto la casella del messaggio | **PersiAlgo on · 3 since reset · 18% full** | È attivo. Il primo numero conta i tuoi scambi da quando hai ricominciato l'ultima volta; il secondo indica quanto è piena questa conversazione |
| Alla fine di una risposta | **↻ Good reset point: type /clear.** | Un buon momento per iniziare una nuova conversazione |
| Alla fine di una risposta | **PersiAlgo proposal: … Approve?** | Claude ha un'idea per migliorare PersiAlgo stesso. Rispondi sì o no |
| Nella cartella del tuo progetto | Una nuova cartella **persi** | Il quaderno ([cosa contiene](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ Torna su</a></p>

---

## <a name="everyday-use"></a>Uso quotidiano

### <a name="the-rhythm"></a>Il ritmo
1. **Apri la cartella del tuo progetto** nella scheda Code e chatta come al solito.
2. **Quando Claude dice ↻ Good reset point, scrivi `/clear`.** Claude lo dice quando un compito è finito, quando cambi argomento o quando la conversazione si è allungata (PersiAlgo glielo ricorda dopo 12 scambi, o quando la conversazione è piena a metà). Non si perde niente di importante.
3. **Torna quando vuoi,** domani o il mese prossimo, e chiedi *"Dove eravamo rimasti?"*

Tieni una cartella per progetto. Ognuna ha il suo quaderno.

### <a name="open-the-projects-own-folder"></a>Apri la cartella del progetto stesso
PersiAlgo lavora nella cartella con cui è stata aperta la sessione, e tiene il quaderno (`persi`) proprio lì dentro. Quindi apri sempre la cartella del progetto stesso, per esempio `~/Documents/trip-planner`:

```
~/Documents/              ✗ non la cartella sopra
└── trip-planner/         ✓ apri questa
    ├── persi/            ← qui vive il quaderno
    └── photos/           ✗ non una cartella interna
```

- **Non la cartella sopra** (`~/Documents`). PersiAlgo terrebbe un solo quaderno per tutto ciò che c'è in Documenti, mescolando i tuoi progetti, e non vedrebbe il quaderno dentro `trip-planner`.
- **Non una cartella interna** (`~/Documents/trip-planner/photos`). PersiAlgo cerca il quaderno in `photos`, non lo trova e propone di attivarsi lì, il che creerebbe un secondo quaderno. Se vedi **PersiAlgo isn't on in this project** in una cartella dove sai che è attivo, probabilmente hai aperto la cartella sbagliata.

Puoi avere più conversazioni aperte nello stesso progetto contemporaneamente. Ognuna tiene il suo diario e il suo conteggio, e condividono il quaderno: modificano `state.md` a turno, e Claude viene avvisato quando un'altra conversazione l'ha cambiato.

### <a name="commands"></a>Comandi
Non devi impararli a memoria. Tranne `/clear` e `/persialgo:scout`, puoi anche chiedere con parole tue, come *"attiva PersiAlgo qui"* o *"manda quell'idea al progetto PersiAlgo"*.

| Scrivi questo | Cosa fa | Quando usarlo | Chi può avviarlo |
|---|---|---|---|
| Pulsante **Turn on**, oppure `/persialgo:init` | Crea il quaderno `persi` in questa cartella e fa alcune domande per riempirlo | Una volta per progetto | Tu, o Claude quando glielo chiedi |
| Pulsante **Not in this project** | Nasconde per sempre la barra di attivazione in questa cartella | Per le cartelle che non hanno bisogno di un quaderno. Puoi comunque scrivere `/persialgo:init` lì più avanti | Tu |
| `/clear` | Inizia una nuova conversazione. Il quaderno resta | Quando Claude dice ↻ Good reset point, o quando passi a qualcos'altro | **Solo tu** |
| `/persialgo:improve` | Trasforma ciò che è andato storto in suggerimenti per migliorare PersiAlgo, o applica uno che hai approvato | Dopo aver detto sì a una **PersiAlgo proposal**, o ogni tanto per rivedere cosa è andato storto | Tu, o Claude quando dici sì |
| `/persialgo:share` | Invia un'idea di miglioramento al progetto PersiAlgo su GitHub, dopo un controllo della privacy e il tuo sì ([dettagli](#2-share-ideas-back)) | Quando vuoi che anche il PersiAlgo di tutti migliori | Tu, o Claude quando dici sì |
| `/persialgo:scout` | Cerca sul web le novità negli strumenti di IA e ne discute con te per capire come PersiAlgo potrebbe usarle. Si limita a suggerire; non cambia mai niente | Ogni tanto, diciamo una volta al mese | **Solo tu**: scrivilo tu |
| `/appbuildalgo:build` *cosa costruire* | Costruisce una funzionalità passo dopo passo, con controlli lungo il percorso ([componente aggiuntivo](#add-on-appbuildalgo)) | Lavori di costruzione più grandi, se hai installato il componente aggiuntivo | Tu, o Claude quando glielo chiedi |

### <a name="whats-in-the-persi-folder"></a>Cosa c'è nella cartella persi
| File | Cos'è | Puoi modificarlo? |
|---|---|---|
| `state.md` | Una pagina: di cosa tratta il progetto, cosa sta succedendo adesso, cosa viene dopo, domande aperte, cose da evitare. Claude la aggiorna man mano che il lavoro va avanti | Sì. Se qualcosa è sbagliato, correggilo, o dillo a Claude |
| `CONTEXT-MAP.md` | Cartelli per Claude: "quando parliamo di X, guarda Y". Claude apre un file solo quando il suo cartello corrisponde, così non legge tutto ogni volta | Sì. Oppure di' *"aggiungi un cartello: quando parliamo del budget, guarda budget.md"* |
| `decisions.md` | Un diario delle decisioni e dei loro motivi. Ci si aggiunge soltanto | Aggiungi se vuoi; non riscrivere le righe vecchie |
| `friction-log.md` | Cose andate storte, come Claude che fraintende o rifà il lavoro. PersiAlgo impara da qui | Aggiungi se vuoi |
| `thread.md` | I tre scambi più recenti delle tue conversazioni qui, scritti automaticamente | Lascialo stare: lo scrive PersiAlgo |
| `log/` | Un diario parola per parola di ogni scambio, un file per conversazione e per giorno | Lascialo stare: lo scrive PersiAlgo |
| `settings.json` | Quanto carica PersiAlgo all'inizio di ogni conversazione (`limits`, in caratteri, da 500 a 30.000), e cosa carica delle tue altre conversazioni (`recentAtStart`: `auto`, `all` o `none`). Limiti più alti costano più token in ogni conversazione | Sì. I progetti iniziati prima della 0.2.2 non lo hanno: copialo dal modello, o chiedilo a Claude |
| `PRIVATE.md` | Facoltativo. Se esiste, PersiAlgo non propone mai di condividere niente da questo progetto | Crealo o eliminalo |
| `OBSIDIAN.md` | Facoltativo. Attiva l'edizione Obsidian | Crealo o eliminalo |

### <a name="lite-or-obsidian"></a>Lite o Obsidian?
- **Lite** (predefinita): semplici file di testo. Si aprono in qualsiasi app, e GitHub li mostra bene.
- **Obsidian**: gli stessi file, più una mappa mentale dei tuoi cartelli (`persi/map.canvas`) per l'app di note [Obsidian](https://obsidian.md). PersiAlgo la ridisegna dopo ogni risposta. Per passare dall'una all'altra, aggiungi o elimina `persi/OBSIDIAN.md`.

Entrambe le edizioni usano lo stesso quaderno, quindi ogni miglioramento aiuta tutte e due.

### <a name="private-projects"></a>Progetti privati
- PersiAlgo di per sé non invia mai il tuo quaderno da nessuna parte.
- Se il tuo progetto è in git e lo carichi da qualche parte con push, `state.md`, `decisions.md` e le altre pagine del quaderno vanno con lui, perché fanno parte del progetto. Il diario parola per parola (`log/`, `thread.md`) resta sul tuo computer per impostazione predefinita.
- Non vuoi mai sentirti chiedere di condividere qualcosa da un progetto? Rispondi **Never from this project** quando te lo chiede, oppure crea `persi/PRIVATE.md`.

### <a name="add-on-appbuildalgo"></a>Componente aggiuntivo: appBuildAlgo
Per costruire app o codice. Descrivi cosa vuoi, e quattro aiutanti si alternano:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 Critico<br/>controlla il piano,<br/>ti chiede ciò che non è chiaro"] --> B["🔨 Costruttore<br/>lo costruisce"]
    B --> V["🧪 Verificatore<br/>lo testa"]
    V -- "fallisce (fino a 3 giri)" --> B
    V -- "passa" --> D["📝 Documentatore<br/>scrive cosa è stato fatto"]
```

Prima dei passaggi rischiosi ti chiede, usando un elenco che controlli tu in `persi/APPROVALS.md`. Ha bisogno di PersiAlgo attivo nel progetto. Installa **appbuildalgo** dallo stesso marketplace, poi scrivi `/appbuildalgo:build` e di' cosa vuoi costruire.

### <a name="turning-it-off"></a>Disattivarlo
- **In un progetto:** elimina o rinomina la cartella `persi`. PersiAlgo ha anche aggiunto a `CLAUDE.md` una riga che punta al quaderno; puoi eliminare anche quella.
- **Ovunque:** fai clic su **+** → **Plugins** → **Manage plugins**, trova persialgo e rimuovilo. L'app chiede **Remove plugin?** prima di disinstallare qualsiasi cosa. Rimuovere il marketplace **persialgo** fa la stessa cosa in un passaggio, perché rimuovere un marketplace disinstalla anche i suoi plugin. Nel terminale: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>Se qualcosa non torna
- **Turn on non ha fatto niente:** scrivi `/persialgo:init` e premi Invio. Aggiornare PersiAlgo alla 0.2.1 o successiva sistema il pulsante.
- **Nessuna riga "PersiAlgo on" sotto la casella del messaggio:** compare solo nelle cartelle dove PersiAlgo è attivo. Scrivi `/clear` e guarda di nuovo dopo la prossima risposta di Claude.
- **PersiAlgo non compare negli altri miei progetti:** probabilmente è stato installato per un solo progetto. Rimuovilo, poi installalo di nuovo con **Install** o **Install for me**.
- **Claude sembra aver dimenticato qualcosa:** chiedi *"Cosa dice persi/state.md?"* Se Claude risponde senza aprire il file, PersiAlgo funziona e la pagina è solo da aggiornare. Di' *"aggiorna state.md con il punto in cui siamo"*.
- **Ancora bloccato?** Chiedi a Claude *"PersiAlgo è caricato in questa conversazione?"* Può vedere se il quaderno di PersiAlgo è arrivato.

<p align="right"><a href="#readme-top">↑ Torna su</a></p>

---

## <a name="make-it-yours"></a>Fallo tuo

Ci sono tre passi, e puoi fermarti a uno qualsiasi.

### <a name="1-shape-it-as-you-go-no-setup"></a>1. Plasmalo strada facendo (senza configurazione)
- **Rispondi alle proposte.** Ogni **PersiAlgo proposal: … Approve?** nasce da qualcosa che ti è andato storto. Se dici sì, Claude esegue `/persialgo:improve`. Il PersiAlgo installato viene sostituito a ogni aggiornamento, quindi non può modificare sé stesso. Invece, Claude propone di inviare l'idea al progetto (passo 2). Quando avrai la tua copia (passo 3), un sì modificherà direttamente la tua copia.
- **Aggiungi cartelli** a `CONTEXT-MAP.md` per i file a cui torni spesso.
- **Esegui `/persialgo:scout`** ogni tanto per sapere quali novità negli strumenti di IA potrebbero aiutare.

### <a name="2-share-ideas-back"></a>2. Condividi le idee
Quando approvi una proposta, PersiAlgo può inviarla al progetto come idea pubblica (una "issue" di GitHub) che chiunque può leggere. Così ogni copia aiuta a migliorare PersiAlgo.
- Claude chiede prima, e ti mostra il testo esatto prima che parta qualcosa. Ogni sì vale per un'idea.
- Il testo descrive il problema solo in termini generali. Un controllo integrato individua percorsi di file, nomi di progetti e di persone, indirizzi email, link e chiavi, e li toglie prima che ti venga chiesto.
- Lo invii tu: Claude ti dà un link a una pagina GitHub già compilata, e niente viene inviato finché non premi **Submit**. Ti serve un account GitHub gratuito. (Se usi lo strumento da riga di comando di GitHub, Claude può inviarlo per te dopo il tuo sì.)

### <a name="3-get-your-own-copy"></a>3. Ottieni la tua copia
Avere la tua copia significa che un sì a una proposta modifica subito il tuo PersiAlgo, decidi tu cosa entra, e puoi condividere la tua versione con altri.

**Perché una copia sul tuo computer, e non solo su GitHub:** quando installi un plugin, l'app tiene una sua copia e la sostituisce a ogni aggiornamento, quindi PersiAlgo non può modificarla. Per migliorarsi, PersiAlgo ha bisogno di una copia che l'app carichi direttamente da una tua cartella. Il tuo fork su GitHub è dove quella copia viene salvata e condivisa.

> [!NOTE]
> **La licenza in parole semplici:** puoi usare PersiAlgo, modificarlo e condividerlo. Se condividi una versione modificata, condividila con la stessa licenza (AGPL-3.0-or-later), insieme al suo codice sorgente. Se fai girare una versione modificata per altre persone attraverso una rete, per esempio dentro un servizio online, offri anche a loro il codice sorgente.

**Ti servirà** un account GitHub gratuito.

1. **Crea la tua copia su GitHub.** Apri [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) e premi **Fork**. Ora hai `github.com/YOUR-NAME/persialgo`.
2. **Lascia che Claude la configuri.** Apri la scheda Code in una cartella qualsiasi e di':
   > *Ho fatto il fork di PersiAlgo su github.com/YOUR-NAME/persialgo. Scaricalo in una cartella chiamata persialgo nella mia cartella home, e configura le cose in modo che l'app Claude carichi la mia copia invece di quella installata. Spiegami ogni passo prima di farlo.*

   Claude scaricherà la tua copia e collegherà la sua cartella del plugin in `~/.claude/skills/`, da dove l'app prende i plugin personali a ogni nuova sessione. Disinstallerà anche il PersiAlgo installato: finché quello è installato, ha la precedenza e la tua copia viene ignorata. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **Controlla che abbia funzionato.** Avvia una nuova conversazione e chiedi *"Quale copia di PersiAlgo è caricata?"* Claude può vedere la cartella da cui è caricato. Le modifiche alla tua copia valgono dalla tua prossima nuova conversazione.

**Da lì in poi:**
- Quando dici sì a una proposta, Claude modifica la tua copia e la salva come un passaggio che puoi annullare. La tua conversazione successiva usa la nuova versione.
- Per conservare le tue modifiche su GitHub, di' *"fai il push delle mie modifiche a PersiAlgo sul mio fork"*.
- Per proporre una modifica al progetto originale, di' *"apri una pull request per quella modifica"*. Valgono le stesse regole di privacy della condivisione.
- Per avere le ultime novità dall'originale, di' *"porta qui le ultime modifiche da kuialek/persialgo e dimmi cosa è cambiato"*.

<details>
<summary><b>Condividere la tua versione con altri</b></summary>

Aggiungono `YOUR-NAME/persialgo` come marketplace e installano **persialgo** da lì, proprio come in [Installalo](#1-install-it-once). Nel terminale basta una riga: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

Se hanno già PersiAlgo, prima rimuovono il marketplace **persialgo**, come in [Disattivarlo](#turning-it-off) (oppure `/plugin marketplace remove persialgo` nel terminale). Il tuo marketplace ha lo stesso nome dell'originale, e Claude Code non aggiunge un secondo marketplace con un nome già preso. Rimuoverlo disinstalla PersiAlgo, ma i loro progetti tengono le loro cartelle `persi`, quindi le note restano. Per tornare all'originale in seguito, fanno lo stesso con `kuialek/persialgo`.

Ogni modifica ha bisogno di un nuovo numero di versione, altrimenti chi ha installato la tua versione non la riceverà. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ Torna su</a></p>

---

## <a name="for-developers"></a>Per sviluppatori

### <a name="layout"></a>Struttura
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
Come funziona, e la stella polare con cui si giudica ogni modifica: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). Cosa viene detto a Claude a ogni turno: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). Regole che l'automiglioramento non può mai toccare: [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>Eseguire da un clone
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` è un'opzione del terminale valida per una sola sessione. Nell'app desktop, collega invece la cartella del plugin in `~/.claude/skills/`: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. Si carica come `persialgo@skills-dir` a ogni nuova sessione, nell'app come nel terminale. In entrambi i casi, disinstalla prima la copia del marketplace: un plugin installato con lo stesso nome ha la precedenza, e l'altra copia viene saltata. In un clone, `/persialgo:improve` trasforma le proposte approvate in commit con una voce nel CHANGELOG e un aumento della versione di patch.

### <a name="tests"></a>Test
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>Rilasciare
`plugin.json` imposta una versione, che vincola a essa le copie installate: una modifica arriva agli utenti solo quando la versione sale. I marketplace di terze parti non si aggiornano da soli per impostazione predefinita, quindi gli utenti lo aggiornano da sé (nella schermata Plugins dell'app, o con `claude plugin update persialgo@persialgo`), poi eseguono `/reload-plugins` o riavviano.

### <a name="project-memory-layout"></a>Struttura della memoria del progetto
<details>
<summary>Cosa fa ogni file in <code>persi/</code>, e quali sono ignorati da git</summary>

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

### <a name="troubleshooting-technical"></a>Risoluzione dei problemi (tecnica)
- Dalla v0.2 PersiAlgo gira dentro Claude Code come mod e non ha bisogno di Node.js, quindi un errore "node not found" non può venire da lui.
- In una sessione di terminale, `/context` dopo `/clear` mostra quanto è piccola la memoria ricaricata, e `claude --debug` registra qualsiasi hook di PersiAlgo che non sia andato a buon fine.

### <a name="translations"></a>Traduzioni
Il README inglese è il riferimento. Le traduzioni in [`i18n/`](./) ne seguono le sezioni una per una, e mantengono comandi, nomi di file e link esattamente come sono lì. Possono restare indietro: quando non coincidono, vale l'inglese. Hai trovato un errore nella tua lingua? Apri una issue o una pull request.

A che punto è ogni traduzione, e come controllarla o aggiornarla: [i18n/README.md](README.md).

### <a name="contributing"></a>Contribuire
Vedi [CONTRIBUTING.md](../CONTRIBUTING.md). I contributi entrano con la stessa licenza, ogni pull request indica l'attrito che risolve, i nuovi comportamenti si giudicano con la stella polare (non perdere niente che conta, non caricare niente che non conta), e niente può andarle contro, e le issue sono l'elenco pubblico delle proposte.

## <a name="license"></a>Licenza
AGPL-3.0-or-later (GNU Affero General Public License, versione 3 o qualsiasi versione successiva). Vedi [LICENSE](../LICENSE). Le versioni fino alla 0.2.2 sono state pubblicate con GPL-3.0-or-later, e restano sotto quella licenza.

<p align="right"><a href="#readme-top">↑ Torna su</a></p>
