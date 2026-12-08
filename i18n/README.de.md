<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude vergisst. PersiAlgo gibt ihm ein Notizbuch.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Needs a native check](https://img.shields.io/badge/translation-needs_native_check-e3a008)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · **Deutsch** · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!NOTE]
> 🔍 **Muttersprachliche Prüfung nötig.** Diese Übersetzung hat noch niemand mit dieser Muttersprache geprüft. Wenn etwas falsch klingt, öffne ein Issue oder einen Pull Request.
>
> Mit Hilfe von KI aus der englischen README übersetzt. Schaltflächen und Bildschirmmeldungen bleiben auf Englisch, so wie du sie siehst. Maßgeblich ist die englische Fassung, und sie kann neuer sein. Übersetzt für PersiAlgo 0.2.3.

Lange Unterhaltungen mit Claude werden langsam und unübersichtlich, und eine neue Unterhaltung fängt bei null an. PersiAlgo führt für jedes Projekt ein kurzes Notizbuch, in einem Ordner auf deinem Computer: woran du arbeitest, was du entschieden hast, was als Nächstes kommt. Jede neue Unterhaltung beginnt damit, es zu lesen. So kannst du so oft neu anfangen, wie du willst, und musst nie wieder alles erklären.

Alles in PersiAlgo folgt einer Regel: **nichts verlieren, was zählt, nichts laden, was nicht zählt.** Jedes Wort, das Claude liest, kostet Zeit und Tokens, und genauso jede Minute, die du mit erneutem Erklären verbringst. PersiAlgo hält deine Arbeit von einer Unterhaltung zur nächsten durchgängig und im Gleichschritt, wenn mehrere gleichzeitig offen sind, während Claude so wenig wie möglich liest. ([Was es dir erspart](#what-it-saves-you))

Es merkt außerdem, was schiefläuft, und schlägt vor, wie es sich selbst verbessern kann. Ohne dein Ja ändert sich nichts.

> [!NOTE]
> Version 0.2, noch im Test. Rechne mit Änderungen.

**Wo möchtest du anfangen?**
- 👀 [Nur neugierig: Was ist das?](#what-it-does)
- ⏱️ [Ich will es ausprobieren (etwa 5 Minuten)](#try-it-in-5-minutes)
- 🗂️ [Ich nutze es in meinen Projekten](#everyday-use)
- 🍴 [Ich will meine eigene Version von PersiAlgo](#make-it-yours)
- 🛠️ [Ich bin Entwickler:in](#for-developers)

---

## <a name="what-it-does"></a>Was es macht

<table>
<tr>
<th width="50%">Ohne PersiAlgo</th>
<th width="50%">Mit PersiAlgo</th>
</tr>
<tr>
<td valign="top">Du arbeitest eine Stunde lang mit Claude an etwas. Die Unterhaltung wird lang, Claude verliert langsam den Faden, und jede Antwort kostet mehr, weil Claude jedes Mal die ganze Unterhaltung neu liest. Du beginnst eine neue Unterhaltung, und Claude hat keine Ahnung, was du gemacht hast.</td>
<td valign="top">Während du arbeitest, führt Claude eine einseitige Zusammenfassung des Stands, dazu ein Tagebuch der Entscheidungen. Wenn eine Aufgabe erledigt ist, sagt Claude <b>"↻ Good reset point"</b>. Du beginnst eine neue Unterhaltung, und Claude macht da weiter, wo du aufgehört hast, weil es mit dem Notizbuch beginnt statt mit der alten Unterhaltung.</td>
</tr>
</table>

### <a name="how-it-works"></a>So funktioniert es

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 Du chattest mit Claude"] --> B["📓 Claude hält das Notizbuch<br/>laufend aktuell"]
    B --> C{"Aufgabe erledigt, oder<br/>Unterhaltung zu lang?"}
    C -- "noch nicht" --> A
    C -- "ja" --> D["↻ Good reset point:<br/>du tippst /clear"]
    D --> E["✨ Eine neue Unterhaltung liest<br/>das Notizbuch und deine letzten<br/>drei Wechsel"]
    E --> A
```

### <a name="what-it-saves-you"></a>Was es dir erspart
- **Erneutes Erklären.** Eine neue Unterhaltung beginnt mit dem Notizbuch, also erzählst du das Projekt nicht noch einmal, und Claude verbringt seine ersten Antworten nicht damit, herauszufinden, wo alles steht.
- **Aufgeblähte Unterhaltungen.** Claude liest vor jeder Antwort die ganze Unterhaltung neu, also kostet eine lange jedes Mal mehr und wird unübersichtlich. PersiAlgo sagt dir, wann du neu anfangen solltest, und dabei geht nichts Wichtiges verloren.
- **Was beim Komprimieren verloren geht.** Wenn eine Unterhaltung voll ist, komprimiert Claude Code sie: Es schreibt seine eigene Zusammenfassung des Bisherigen, und Details, die du gebraucht hättest, können verschwinden. Mit PersiAlgo fängst du stattdessen in einem guten Moment neu an, und was mitgenommen wird, wurde bewusst aufgeschrieben, dort, wo du es lesen und korrigieren kannst. Wird trotzdem komprimiert, liest Claude das Notizbuch mit deiner nächsten Nachricht erneut.
- **Zu viel lesen.** Claude beginnt mit ein paar kleinen Dateien und öffnet alles andere nur, wenn deine Frage es braucht. Das Tagebuch durchsucht es, statt es ganz zu lesen.
- **Unterhaltungen, die auseinanderlaufen.** Mehrere offene Unterhaltungen in einem Projekt teilen sich ein Notizbuch, aktualisieren es abwechselnd und sehen die neueste Arbeit der anderen, sodass alle auf demselben Stand bleiben.

Es wägt beides ab: Ein paar Tokens lohnen sich, wenn sie dir ein erneutes Erklären ersparen, und nichts wird „für alle Fälle“ geladen.

### <a name="how-is-this-different-from-claudes-own-memory"></a>Was ist der Unterschied zu Claudes eigenem Gedächtnis?

Claude merkt sich schon einiges. PersiAlgo erledigt eine andere Aufgabe und arbeitet neben den anderen. Du musst nichts abschalten.

|  | Gedächtnis der Claude-App (Chat) | Claude Codes eigenes Gedächtnis | PersiAlgo |
|---|---|---|---|
| **Gemacht für** | Chatten in der Claude-App | Claude Code, über alle deine Projekte | Claude Code, ein Projekt nach dem anderen |
| **Was es behält** | Themen über dich: deine Rolle, deine Vorlieben, deine laufende Arbeit | Regeln, die du für Claude schreibst (CLAUDE.md), und Notizen, die Claude über dich und deine Projekte führt | Wo dieses Projekt gerade steht, die Entscheidungen und warum, was schiefging, und ein wortgetreues Tagebuch jedes Wechsels |
| **Wo es liegt** | In deinem Claude-Konto | CLAUDE.md liegt in deinem Projekt. Claudes eigene Notizen liegen in einem versteckten Ordner in deinem Benutzerordner | Ein `persi`-Ordner in deinem Projekt, direkt neben deiner Arbeit |
| **Eine neue Unterhaltung beginnt mit** | Was es sich über dich merkt | Deine Regeln und Claudes Notizen | Dem aktuellen Stand des Projekts, plus deinen letzten drei Wechseln |
| **Sagt dir, wann du neu anfangen solltest** | ❌ Nein | ❌ Nein | ✅ Ja |
| **Verbessert sich selbst** | ❌ Nein | ❌ Nein | ✅ Es schlägt Änderungen an sich selbst vor, und du genehmigst jede einzeln |

Kurz gesagt: Claudes Gedächtnis dreht sich um **dich**. PersiAlgo dreht sich um **das Projekt**: wo es heute steht, was entschieden wurde und was als Nächstes kommt.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>Und was ist der Unterschied zu anderen Gedächtnis-Tools?

Man hat sich viele Wege ausgedacht, KI-Assistenten ein Gedächtnis zu geben. Die meisten passen in eine von vier Arten.

<details>
<summary><b>Die vier Arten vergleichen</b></summary>

| Art | Beispiele | So funktioniert es | Im Vergleich zu PersiAlgo |
|---|---|---|---|
| **Regeldateien, die du schreibst** | CLAUDE.md, AGENTS.md, Cursor-Regeln | Eine Textdatei mit Anweisungen, die der Assistent zu Beginn liest | Super für dauerhafte Regeln wie "always reply in British English". Sie hält nicht fest, wo deine Arbeit steht, außer du schreibst sie selbst um. PersiAlgo fügt CLAUDE.md eine Zeile hinzu und hält den veränderlichen Teil in `persi` |
| **Notizbuchdateien, die du aktualisieren lässt** | Clines Memory Bank | Eine Handvoll Textdateien. Du sagst "update memory bank", wenn du sie auffrischen willst | PersiAlgos nächster Verwandter: einfache Dateien, die du lesen kannst. Der Unterschied: PersiAlgo aktualisiert sein Notizbuch nebenbei, ohne dass man es darum bittet, führt das Tagebuch selbst und sagt dir, wann du neu anfangen solltest |
| **Notizen, die der Assistent selbst führt** | Claude Codes Auto-Gedächtnis | Der Assistent entscheidet, was er speichert, in einem versteckten Ordner außerhalb deines Projekts | Null Pflegeaufwand, aber außer Sichtweite. PersiAlgos Notizbuch liegt im Projekt, wo du es sehen, bearbeiten und mitnehmen kannst |
| **Gedächtnis-Datenbanken** | Das Plugin claude-mem. Für Entwickler, die Apps bauen: Mem0, Zep, Letta | Erfasst, was passiert, in einer Datenbank und holt später die passenden Teile zurück | Mächtig und automatisch, aber du kannst sie nicht einfach öffnen und eine Zeile korrigieren, und manche brauchen zusätzliche Software, die im Hintergrund läuft. PersiAlgo ist reiner Text in Dateien, sonst nichts |

</details>

Was PersiAlgo auszeichnet, ist die Kombination: ein Notizbuch, das du lesen kannst, das für dich aktuell gehalten wird, nur Relevantes lädt, dir sagt, wann du neu anfangen solltest, und mit deiner Zustimmung besser wird.

**Kann ich es zusammen mit den anderen nutzen?** Regeldateien und Claudes eigenes Gedächtnis: ja, PersiAlgo ist dafür gebaut, neben ihnen zu laufen. Es sagt Claude, Projektnotizen in `persi` und Fakten über dich in Claudes eigenem Gedächtnis abzulegen, damit nichts doppelt gespeichert wird. Ein weiteres Gedächtnis-Plugin ist möglich, aber dann laden zwei Systeme zu Beginn jeder Unterhaltung Notizen, was mehr Lesen für Claude bedeutet und vielleicht dieselbe Notiz an zwei Orten. Probiere eins nach dem anderen aus. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>Ist es sicher? Was kostet es?
- 🔒 **Dein Notizbuch bleibt auf deinem Computer.** Es sind einfache Textdateien in deinem Projektordner. Öffne sie, lies sie, bearbeite sie.
- 📵 **PersiAlgo schickt nie von sich aus etwas irgendwohin.** Das Einzige, was deinen Computer verlassen kann, ist eine Verbesserungsidee, die du teilen möchtest. Du siehst zuerst den genauen Text, und ohne dein Ja geht nichts raus.
- 🆓 **Es ist kostenlos und Open Source** (AGPL-Lizenz). Du brauchst Claude Code, das in den kostenpflichtigen Claude-Tarifen enthalten ist (Pro und höher). Der kostenlose Tarif enthält es nicht.
- 🪶 **Es ist leicht.** Zu Beginn jeder Unterhaltung liest Claude höchstens 10.000 Zeichen Notizbuch, etwa drei Seiten. Das Tagebuch zu führen kostet nichts, weil PersiAlgo es schreibt, ohne Claude darum zu bitten.
- ↩️ **Es lässt sich leicht rückgängig machen.** Lösch den `persi`-Ordner, und das Projekt ist wieder wie vorher.

<p align="right"><a href="#readme-top">↑ Nach oben</a></p>

---

## <a name="try-it-in-5-minutes"></a>In 5 Minuten ausprobieren

### <a name="what-you-need"></a>Was du brauchst
- Die **Claude-Desktop-App** für Mac oder Windows ([Download](https://claude.com/download)), angemeldet.
- Einen **kostenpflichtigen Claude-Tarif** (Pro oder höher). Claude Code ist nicht Teil des kostenlosen Tarifs.
- Den Tab **Code** in dieser App. Das ist Claude Code: der Teil von Claude, der mit den Dateien in einem Ordner auf deinem Computer arbeitet.

> [!NOTE]
> **Nur Claude Code.** PersiAlgo ist ein Claude-Code-Plugin, es funktioniert also im Code-Tab der Claude-Desktop-App und in Claude Code im Terminal. Im Chat der App und auf claude.ai funktioniert es nicht, denn dort laufen keine Claude-Code-Plugins.

### <a name="1-install-it-once"></a>1. Installieren (einmalig)
1. Klicke im Code-Tab auf **+** neben dem Nachrichtenfeld, dann auf **Plugins**.
2. Wähle **Add marketplace** und tippe `kuialek/persialgo`. (Ein Marketplace ist eine Liste von Plugins; diese enthält PersiAlgo.)
3. Installiere das Plugin **persialgo**.

> [!IMPORTANT]
> **Installiere es für dich selbst.** Drück direkt auf **Install** oder wähle **Install for me** aus seinem Menü, damit PersiAlgo in all deinen Projekten da ist. Die anderen beiden Optionen, **Install for project (shared)** und **Install for project (personal)**, legen PersiAlgo nur in einen einzigen Ordner, und die Leiste zum Einschalten taucht nirgendwo sonst auf.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

Das andere Plugin, **appbuildalgo**, kannst du vorerst überspringen ([was es ist](#add-on-appbuildalgo)).

<details><summary>Nutzt du Claude Code lieber im Terminal?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. Ein Übungsprojekt anlegen
Ein Projekt ist einfach ein Ordner. Lege einen leeren Ordner an, zum Beispiel `trip-planner` in deinen Dokumenten. Starte dann eine neue Sitzung im Code-Tab: Klicke auf die Projektordner-Auswahl neben der Umgebungsauswahl und wähle deinen Ordner. (Wähle ihn dort in der App. Den Pfad eines Ordners in ein Terminal zu tippen öffnet ihn nicht.) Wähle `trip-planner` selbst, nicht Dokumente: [warum das wichtig ist](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>3. PersiAlgo einschalten
Eine Leiste über dem Nachrichtenfeld zeigt **PersiAlgo isn't on in this project**. Drück auf **Turn on**.

> [!TIP]
> **Falls nichts passiert:** Tippe `/persialgo:init` und drück Enter. (Das kam in Version 0.2.0 vor und ist in 0.2.1 behoben.)

Claude fragt, ob du die Ausgabe **Lite** oder **Obsidian** willst. Sag Lite ([was ist der Unterschied?](#lite-or-obsidian)). Danach stellt es bis zu drei kurze Fragen: worum es im Projekt geht, was du gerade machst und was es nie tun soll. Ein Satz pro Frage reicht völlig.

### <a name="4-watch-it-remember"></a>4. Zusehen, wie es sich erinnert
1. Erzähl Claude etwas, zum Beispiel: *"Ich plane vier Tage in Lissabon im Mai. Budget 800 €. Ich mag keine Museen."* Unterhalte dich eine Weile darüber.
2. Tippe `/clear` und drück Enter. Damit beginnt eine neue Unterhaltung: Die alte ist aus Claudes Sicht verschwunden.
3. Frag: *"Wo waren wir stehen geblieben?"*

Claude antwortet aus dem Notizbuch: Lissabon, Mai, 800 €, keine Museen. So arbeitet PersiAlgo. 🎉

### <a name="what-youll-see"></a>Was du sehen wirst

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| Wo | Was dort steht | Was es bedeutet |
|---|---|---|
| Über dem Nachrichtenfeld | **PersiAlgo isn't on in this project** mit zwei Schaltflächen, **Turn on** und **Not in this project** | PersiAlgo ist installiert, aber in diesem Ordner noch nicht eingeschaltet |
| Über dem Nachrichtenfeld, vor deiner ersten Nachricht | **PersiAlgo · 2 recent conversations here. Load at start:** mit **Standard**, **All recent** und **None** | Du hast weitere Unterhaltungen in diesem Projekt. Standard lädt eine kurze Liste davon (und nach `/clear` das Ende der gelöschten); All recent lädt ihre neuesten Wechsel; None lädt nichts. Ignorierst du es, gilt Standard |
| Unter dem Nachrichtenfeld | **PersiAlgo on · 3 since reset · 18% full** | Es ist eingeschaltet. Die erste Zahl zählt deine Wechsel seit dem letzten Neuanfang; die zweite zeigt, wie voll diese Unterhaltung ist |
| Am Ende einer Antwort | **↻ Good reset point: type /clear.** | Ein guter Moment, eine neue Unterhaltung zu beginnen |
| Am Ende einer Antwort | **PersiAlgo proposal: … Approve?** | Claude hat eine Idee, wie sich PersiAlgo selbst verbessern lässt. Sag ja oder nein |
| In deinem Projektordner | Ein neuer **persi**-Ordner | Das Notizbuch ([was drin ist](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ Nach oben</a></p>

---

## <a name="everyday-use"></a>Im Alltag

### <a name="the-rhythm"></a>Der Rhythmus
1. **Öffne den Ordner deines Projekts** im Code-Tab und chatte wie gewohnt.
2. **Wenn Claude ↻ Good reset point sagt, tippe `/clear`.** Claude sagt es, wenn eine Aufgabe erledigt ist, wenn du das Thema wechselst oder wenn die Unterhaltung lang geworden ist (PersiAlgo erinnert es nach 12 Wechseln oder sobald die Unterhaltung halb voll ist). Nichts Wichtiges geht verloren.
3. **Komm jederzeit zurück,** morgen oder nächsten Monat, und frag *"Wo waren wir stehen geblieben?"*

Nimm einen Ordner pro Projekt. Jeder bekommt sein eigenes Notizbuch.

### <a name="open-the-projects-own-folder"></a>Öffne den eigenen Ordner des Projekts
PersiAlgo arbeitet in dem Ordner, mit dem deine Sitzung geöffnet wurde, und legt das Notizbuch (`persi`) direkt hinein. Öffne also immer den eigenen Ordner des Projekts, zum Beispiel `~/Documents/trip-planner`:

```
~/Documents/              ✗ nicht den Ordner darüber
└── trip-planner/         ✓ diesen öffnen
    ├── persi/            ← hier wohnt das Notizbuch
    └── photos/           ✗ keinen Ordner darin
```

- **Nicht den Ordner darüber** (`~/Documents`). PersiAlgo würde ein einziges Notizbuch für alles in Dokumente führen, deine Projekte vermischen und das Notizbuch in `trip-planner` nicht sehen.
- **Keinen Ordner darin** (`~/Documents/trip-planner/photos`). PersiAlgo sucht das Notizbuch in `photos`, findet es nicht und bietet an, sich dort einzuschalten, was ein zweites Notizbuch anlegen würde. Siehst du **PersiAlgo isn't on in this project** in einem Ordner, in dem es sicher eingeschaltet ist, hast du wahrscheinlich den falschen Ordner geöffnet.

Du kannst mehrere Unterhaltungen gleichzeitig in einem Projekt offen haben. Jede führt ihr eigenes Tagebuch und ihren eigenen Zähler, und sie teilen sich das Notizbuch: Sie ändern `state.md` abwechselnd, und Claude erfährt, wenn eine andere Unterhaltung es geändert hat.

### <a name="commands"></a>Befehle
Du musst sie dir nicht merken. Außer bei `/clear` und `/persialgo:scout` kannst du auch einfach in eigenen Worten fragen, etwa *"schalte PersiAlgo hier ein"* oder *"schick diese Idee an das PersiAlgo-Projekt"*.

| Das hier tippen | Was es macht | Wann benutzen | Wer es starten kann |
|---|---|---|---|
| Schaltfläche **Turn on**, oder `/persialgo:init` | Legt das `persi`-Notizbuch in diesem Ordner an und stellt ein paar Fragen, um es zu füllen | Einmal pro Projekt | Du, oder Claude, wenn du darum bittest |
| Schaltfläche **Not in this project** | Blendet die Leiste zum Einschalten in diesem Ordner dauerhaft aus | Für Ordner, die kein Notizbuch brauchen. Du kannst dort später trotzdem `/persialgo:init` tippen | Du |
| `/clear` | Beginnt eine neue Unterhaltung. Das Notizbuch bleibt | Wenn Claude ↻ Good reset point sagt, oder wenn du zu etwas Neuem wechselst | **Nur du** |
| `/persialgo:improve` | Macht aus dem, was schiefging, Vorschläge zur Verbesserung von PersiAlgo, oder setzt einen genehmigten Vorschlag um | Nachdem du ja zu einem **PersiAlgo proposal** gesagt hast, oder ab und zu, um zu prüfen, was schiefging | Du, oder Claude, wenn du ja sagst |
| `/persialgo:share` | Schickt eine Verbesserungsidee an das PersiAlgo-Projekt auf GitHub, nach einer Datenschutzprüfung und deinem Ja ([Details](#2-share-ideas-back)) | Wenn du möchtest, dass jedermanns PersiAlgo auch besser wird | Du, oder Claude, wenn du ja sagst |
| `/persialgo:scout` | Sucht im Web nach Neuem bei KI-Tools und bespricht, wie PersiAlgo es nutzen könnte. Es schlägt nur vor; es ändert nie etwas | Ab und zu, sagen wir einmal im Monat | **Nur du**: tippe es selbst |
| `/appbuildalgo:build` *was gebaut werden soll* | Baut eine Funktion Schritt für Schritt, mit Prüfungen unterwegs ([Erweiterung](#add-on-appbuildalgo)) | Größere Bauaufgaben, wenn du die Erweiterung installiert hast | Du, oder Claude, wenn du darum bittest |

### <a name="whats-in-the-persi-folder"></a>Was im persi-Ordner liegt
| Datei | Was es ist | Darfst du es bearbeiten? |
|---|---|---|
| `state.md` | Eine Seite: worum es im Projekt geht, was gerade passiert, was als Nächstes kommt, offene Fragen, Dinge, die zu vermeiden sind. Claude aktualisiert sie, während die Arbeit vorangeht | Ja. Wenn etwas falsch ist, korrigiere es, oder sag es Claude |
| `CONTEXT-MAP.md` | Wegweiser für Claude: "wenn wir über X reden, schau in Y". Claude öffnet eine Datei nur, wenn ihr Wegweiser passt, und liest so nicht jedes Mal alles | Ja. Oder sag *"füge einen Wegweiser hinzu: wenn wir über das Budget reden, schau in budget.md"* |
| `decisions.md` | Ein Tagebuch der Entscheidungen und ihrer Gründe. Es wird nur ergänzt | Ergänze, wenn du magst; schreib alte Zeilen nicht um |
| `friction-log.md` | Was schiefging, etwa wenn Claude etwas missverstanden oder Arbeit doppelt gemacht hat. PersiAlgo lernt daraus | Ergänze, wenn du magst |
| `thread.md` | Die neuesten drei Wechsel aus deinen Unterhaltungen hier, automatisch geschrieben | Lass es: PersiAlgo schreibt es |
| `log/` | Ein wortgetreues Tagebuch jedes Wechsels, eine Datei pro Unterhaltung und Tag | Lass es: PersiAlgo schreibt es |
| `settings.json` | Wie viel PersiAlgo zu Beginn jeder Unterhaltung lädt (`limits`, in Zeichen, 500 bis 30.000), und was es aus deinen anderen Unterhaltungen lädt (`recentAtStart`: `auto`, `all` oder `none`). Höhere Grenzen kosten in jeder Unterhaltung mehr Tokens | Ja. Projekte, die vor 0.2.2 begonnen wurden, haben sie nicht: Kopiere sie aus der Vorlage, oder bitte Claude darum |
| `PRIVATE.md` | Optional. Wenn sie existiert, bietet PersiAlgo nie an, etwas aus diesem Projekt zu teilen | Anlegen oder löschen |
| `OBSIDIAN.md` | Optional. Schaltet die Obsidian-Ausgabe ein | Anlegen oder löschen |

### <a name="lite-or-obsidian"></a>Lite oder Obsidian?
- **Lite** (Standard): einfache Textdateien. Sie öffnen sich in jeder App, und GitHub zeigt sie schön an.
- **Obsidian**: dieselben Dateien, dazu eine Mindmap deiner Wegweiser (`persi/map.canvas`) für die Notiz-App [Obsidian](https://obsidian.md). PersiAlgo zeichnet sie nach jeder Antwort neu. Zum Wechseln `persi/OBSIDIAN.md` hinzufügen oder löschen.

Beide Ausgaben nutzen dasselbe Notizbuch, also hilft jede Verbesserung beiden.

### <a name="private-projects"></a>Private Projekte
- PersiAlgo selbst schickt dein Notizbuch nie irgendwohin.
- Wenn dein Projekt in git liegt und du es irgendwohin pushst, gehen `state.md`, `decisions.md` und die anderen Notizbuchseiten mit, weil sie Teil des Projekts sind. Das wortgetreue Tagebuch (`log/`, `thread.md`) bleibt standardmäßig auf deinem Computer.
- Du willst nie gefragt werden, ob du aus einem Projekt etwas teilen möchtest? Antworte **Never from this project**, wenn du gefragt wirst, oder lege `persi/PRIVATE.md` an.

### <a name="add-on-appbuildalgo"></a>Erweiterung: appBuildAlgo
Zum Bauen von Apps oder Code. Du beschreibst, was du willst, und vier Helfer wechseln sich ab:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 Kritiker<br/>prüft den Plan,<br/>fragt dich, was unklar ist"] --> B["🔨 Erbauer<br/>baut es"]
    B --> V["🧪 Prüfer<br/>testet es"]
    V -- "schlägt fehl (bis zu 3 Runden)" --> B
    V -- "besteht" --> D["📝 Dokumentierer<br/>schreibt auf, was gemacht wurde"]
```

Vor riskanten Schritten fragt es dich, anhand einer Liste, die du in `persi/APPROVALS.md` steuerst. Es braucht ein eingeschaltetes PersiAlgo im Projekt. Installiere **appbuildalgo** aus demselben Marketplace, tippe dann `/appbuildalgo:build` und sag, was gebaut werden soll.

### <a name="turning-it-off"></a>Ausschalten
- **In einem Projekt:** Lösch oder benenne den `persi`-Ordner um. PersiAlgo hat außerdem eine Zeile in `CLAUDE.md` eingefügt, die auf das Notizbuch zeigt; die kannst du auch löschen.
- **Überall:** Klicke auf **+** → **Plugins** → **Manage plugins**, such persialgo und entferne es. Die App fragt **Remove plugin?**, bevor sie irgendetwas deinstalliert. Den Marketplace **persialgo** zu entfernen erledigt dasselbe in einem Schritt, denn wer einen Marketplace entfernt, deinstalliert auch seine Plugins. Im Terminal: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>Wenn etwas nicht stimmt
- **Turn on hat nichts bewirkt:** Tippe `/persialgo:init` und drück Enter. Ein Update von PersiAlgo auf 0.2.1 oder neuer repariert die Schaltfläche.
- **Keine Zeile "PersiAlgo on" unter dem Nachrichtenfeld:** Sie erscheint nur in Ordnern, in denen PersiAlgo eingeschaltet ist. Tippe `/clear` und schau nach Claudes nächster Antwort noch einmal.
- **PersiAlgo taucht in meinen anderen Projekten nicht auf:** Es wurde wahrscheinlich nur für ein Projekt installiert. Entferne es und installiere es erneut mit **Install** oder **Install for me**.
- **Claude scheint etwas vergessen zu haben:** Frag *"Was steht in persi/state.md?"* Antwortet Claude, ohne die Datei zu öffnen, funktioniert PersiAlgo und die Seite ist bloß veraltet. Sag *"aktualisiere state.md mit unserem aktuellen Stand"*.
- **Immer noch festgefahren?** Frag Claude *"Ist PersiAlgo in dieser Unterhaltung geladen?"* Es kann sehen, ob PersiAlgos Notizbuch angekommen ist.

<p align="right"><a href="#readme-top">↑ Nach oben</a></p>

---

## <a name="make-it-yours"></a>Mach es zu deinem

Es gibt drei Schritte, und du kannst bei jedem aufhören.

### <a name="1-shape-it-as-you-go-no-setup"></a>1. Unterwegs formen (ohne Einrichtung)
- **Beantworte Vorschläge.** Jeder **PersiAlgo proposal: … Approve?** stammt von etwas, das bei dir schiefging. Sagst du ja, führt Claude `/persialgo:improve` aus. Das installierte PersiAlgo wird bei jedem Update ersetzt, kann sich also nicht selbst ändern. Stattdessen bietet Claude an, die Idee an das Projekt zu schicken (Schritt 2). Sobald du deine eigene Kopie hast (Schritt 3), ändert ein Ja direkt deine Kopie.
- **Füge Wegweiser** zu `CONTEXT-MAP.md` hinzu, für die Dateien, zu denen du immer wieder zurückkehrst.
- **Starte ab und zu `/persialgo:scout`**, um zu hören, was es bei KI-Tools Neues gibt, das helfen könnte.

### <a name="2-share-ideas-back"></a>2. Ideen zurückgeben
Wenn du einen Vorschlag genehmigst, kann PersiAlgo ihn als öffentliche Idee (ein GitHub-"Issue") an das Projekt schicken, die jeder lesen kann. So hilft jede Kopie, PersiAlgo zu verbessern.
- Claude fragt zuerst und zeigt dir den genauen Text, bevor irgendetwas rausgeht. Jedes Ja gilt für eine Idee.
- Der Text beschreibt das Problem nur allgemein. Eine eingebaute Prüfung findet Dateipfade, Projekt- und Personennamen, E-Mail-Adressen, Links und Schlüssel, und sie werden entfernt, bevor du gefragt wirst.
- Du schickst es selbst ab: Claude gibt dir einen Link zu einer ausgefüllten GitHub-Seite, und nichts wird gesendet, bis du auf **Submit** drückst. Du brauchst ein kostenloses GitHub-Konto. (Wenn du GitHubs Kommandozeilen-Tool nutzt, kann Claude es nach deinem Ja für dich senden.)

### <a name="3-get-your-own-copy"></a>3. Hol dir deine eigene Kopie
Mit deiner eigenen Kopie ändert ein Ja zu einem Vorschlag dein PersiAlgo sofort, du entscheidest, was hineinkommt, und du kannst deine Version mit anderen teilen.

**Warum eine Kopie auf deinem Computer und nicht nur auf GitHub:** Wenn du ein Plugin installierst, behält die App ihre eigene Kopie und ersetzt sie bei jedem Update, also kann PersiAlgo diese Kopie nicht ändern. Um sich selbst zu verbessern, braucht PersiAlgo eine Kopie, die die App direkt aus einem deiner Ordner lädt. Dein Fork auf GitHub ist der Ort, an dem diese Kopie gesichert und geteilt wird.

> [!NOTE]
> **Die Lizenz in einfachen Worten:** Du darfst PersiAlgo nutzen, ändern und teilen. Wenn du eine geänderte Version teilst, dann unter derselben Lizenz (AGPL-3.0-or-later) und mit ihrem Quellcode. Wenn du eine geänderte Version über ein Netzwerk für andere betreibst, etwa in einem Online-Dienst, biete ihnen ebenfalls den Quellcode an.

**Du brauchst** ein kostenloses GitHub-Konto.

1. **Leg deine Kopie auf GitHub an.** Öffne [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) und drück auf **Fork**. Jetzt hast du `github.com/YOUR-NAME/persialgo`.
2. **Lass Claude sie einrichten.** Öffne den Code-Tab in einem beliebigen Ordner und sag:
   > *Ich habe PersiAlgo nach github.com/YOUR-NAME/persialgo geforkt. Lade es in einen Ordner namens persialgo in meinem Benutzerordner herunter und richte alles so ein, dass die Claude-App meine Kopie statt der installierten lädt. Erkläre jeden Schritt, bevor du ihn machst.*

   Claude lädt deine Kopie herunter und verlinkt ihren Plugin-Ordner in `~/.claude/skills/`, wo die App bei jeder neuen Sitzung persönliche Plugins aufnimmt. Außerdem deinstalliert es das installierte PersiAlgo: Solange das installiert ist, hat es Vorrang und deine Kopie wird ignoriert. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **Prüfe, ob es geklappt hat.** Beginne eine neue Unterhaltung und frag *"Welche Kopie von PersiAlgo ist geladen?"* Claude sieht den Ordner, aus dem es geladen wurde. Änderungen an deiner Kopie gelten ab deiner nächsten neuen Unterhaltung.

**Von da an:**
- Wenn du ja zu einem Vorschlag sagst, ändert Claude deine Kopie und speichert das als Schritt, den du rückgängig machen kannst. Deine nächste Unterhaltung nutzt die neue Version.
- Um deine Änderungen auf GitHub zu sichern, sag *"pushe meine PersiAlgo-Änderungen in meinen Fork"*.
- Um dem Original-Projekt eine Änderung anzubieten, sag *"öffne einen Pull Request für diese Änderung"*. Es gelten dieselben Datenschutzregeln wie beim Teilen.
- Um das Neueste vom Original zu holen, sag *"hol die neuesten Änderungen von kuialek/persialgo und sag mir, was sich geändert hat"*.

<details>
<summary><b>Deine Version mit anderen teilen</b></summary>

Sie fügen `YOUR-NAME/persialgo` als Marketplace hinzu und installieren **persialgo** daraus, genau wie bei [Installieren](#1-install-it-once). Im Terminal ist das eine Zeile: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

Wenn sie PersiAlgo schon haben, entfernen sie zuerst den Marketplace **persialgo**, wie bei [Ausschalten](#turning-it-off) (oder `/plugin marketplace remove persialgo` im Terminal). Dein Marketplace heißt genauso wie das Original, und Claude Code fügt keinen zweiten Marketplace unter einem schon vergebenen Namen hinzu. Das Entfernen deinstalliert PersiAlgo, aber ihre Projekte behalten ihre `persi`-Ordner, also bleiben ihre Notizen erhalten. Um später zum Original zurückzukehren, machen sie dasselbe mit `kuialek/persialgo`.

Jede Änderung braucht eine neue Versionsnummer, sonst bekommen sie die Leute nicht, die deine Version installiert haben. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ Nach oben</a></p>

---

## <a name="for-developers"></a>Für Entwickler

### <a name="layout"></a>Aufbau
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
Wie es funktioniert, und der Nordstern, an dem jede Änderung gemessen wird: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). Was Claude in jedem Zug gesagt wird: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). Regeln, die die Selbstverbesserung nie anfassen darf: [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>Aus einem Klon starten
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` ist eine Terminal-Option für nur eine Sitzung. Verlinke in der Desktop-App stattdessen den Plugin-Ordner in `~/.claude/skills/`: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. Es lädt in jeder neuen Sitzung als `persialgo@skills-dir`, in der App wie im Terminal. So oder so: Deinstalliere zuerst die Marketplace-Kopie, denn ein installiertes Plugin mit demselben Namen hat Vorrang, und die andere Kopie wird übersprungen. In einem Klon macht `/persialgo:improve` aus genehmigten Vorschlägen Commits mit einem CHANGELOG-Eintrag und einer erhöhten Patch-Version.

### <a name="tests"></a>Tests
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>Veröffentlichen
`plugin.json` setzt eine Version, die installierte Kopien darauf festlegt: Eine Änderung erreicht Nutzer nur, wenn die Version steigt. Marketplaces von Drittanbietern aktualisieren sich standardmäßig nicht selbst, also aktualisieren Nutzer es selbst (im Plugins-Bildschirm der App oder mit `claude plugin update persialgo@persialgo`) und führen dann `/reload-plugins` aus oder starten neu.

### <a name="project-memory-layout"></a>Aufbau des Projektgedächtnisses
<details>
<summary>Was jede Datei in <code>persi/</code> tut, und welche git ignoriert</summary>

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

### <a name="troubleshooting-technical"></a>Fehlersuche (technisch)
- Seit v0.2 läuft PersiAlgo als Mod in Claude Code und braucht kein Node.js, ein Fehler "node not found" kann also nicht von ihm kommen.
- In einer Terminal-Sitzung zeigt `/context` nach `/clear`, wie klein das neu geladene Gedächtnis ist, und `claude --debug` protokolliert jeden PersiAlgo-Hook, der fehlgeschlagen ist.

### <a name="translations"></a>Übersetzungen
Die englische README ist maßgeblich. Die Übersetzungen in [`i18n/`](./) folgen ihren Abschnitten eins zu eins und behalten Befehle, Dateinamen und Links genau so bei wie dort. Sie können hinterherhinken: Wenn sie sich widersprechen, gilt das Englische. Einen Fehler in deiner Sprache gefunden? Öffne ein Issue oder einen Pull Request.

Wie weit jede Übersetzung ist und wie man sie prüft oder aktualisiert: [i18n/README.md](README.md).

### <a name="contributing"></a>Mitmachen
Siehe [CONTRIBUTING.md](../CONTRIBUTING.md). Beiträge kommen unter derselben Lizenz hinein, jeder Pull Request nennt die Reibung, die er behebt, neues Verhalten wird am Nordstern gemessen (nichts verlieren, was zählt, nichts laden, was nicht zählt), und nichts darf ihm zuwiderlaufen, und Issues sind die öffentliche Vorschlagsliste.

## <a name="license"></a>Lizenz
AGPL-3.0-or-later (GNU Affero General Public License, Version 3 oder jede spätere Version). Siehe [LICENSE](../LICENSE). Versionen bis 0.2.2 wurden unter GPL-3.0-or-later veröffentlicht und bleiben darunter.

<p align="right"><a href="#readme-top">↑ Nach oben</a></p>
