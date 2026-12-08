<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude zapomina. PersiAlgo daje mu notatnik.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Needs a native check](https://img.shields.io/badge/translation-needs_native_check-e3a008)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · **Polski** · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!NOTE]
> 🔍 **Wymaga sprawdzenia przez rodzimego użytkownika języka.** Nikt, dla kogo to język ojczysty, nie sprawdził jeszcze tego tłumaczenia. Jeśli coś brzmi źle, otwórz issue albo pull request.
>
> Przetłumaczone z angielskiego README z pomocą AI. Przyciski i komunikaty na ekranie zostawiliśmy po angielsku, tak jak je zobaczysz. Wiążąca jest wersja angielska i może być nowsza. Przetłumaczono dla PersiAlgo 0.2.3.

Długie rozmowy z Claude stają się wolne i chaotyczne, a nowa rozmowa zaczyna się od zera. PersiAlgo prowadzi krótki notatnik dla każdego projektu, w folderze na twoim komputerze: nad czym pracujesz, co postanowiłeś, co dalej. Każda nowa rozmowa zaczyna się od jego przeczytania. Możesz więc zaczynać od nowa tak często, jak chcesz, i nigdy nie musisz tłumaczyć wszystkiego od początku.

Wszystko w PersiAlgo działa według jednej zasady: **nie trać niczego, co ważne, nie wczytuj niczego, co nieważne.** Każde słowo, które czyta Claude, kosztuje czas i tokeny, tak samo jak każda minuta, którą spędzasz na ponownym tłumaczeniu. PersiAlgo utrzymuje ciągłość twojej pracy od jednej rozmowy do następnej, a gdy kilka jest otwartych naraz, utrzymuje je w zgodzie, podczas gdy Claude czyta jak najmniej. ([Co ci oszczędza](#what-it-saves-you))

Zauważa też, co idzie nie tak, i proponuje, jak może się ulepszyć. Nic się nie zmienia bez twojej zgody.

> [!NOTE]
> Wersja 0.2, wciąż w fazie testów. Spodziewaj się zmian.

**Od czego chcesz zacząć?**
- 👀 [Tylko z ciekawości: co to jest?](#what-it-does)
- ⏱️ [Chcę to wypróbować (około 5 minut)](#try-it-in-5-minutes)
- 🗂️ [Używam tego w swoich projektach](#everyday-use)
- 🍴 [Chcę mieć własną wersję PersiAlgo](#make-it-yours)
- 🛠️ [Jestem programistą](#for-developers)

---

## <a name="what-it-does"></a>Co to robi

<table>
<tr>
<th width="50%">Bez PersiAlgo</th>
<th width="50%">Z PersiAlgo</th>
</tr>
<tr>
<td valign="top">Pracujesz z Claude nad czymś przez godzinę. Rozmowa się wydłuża, Claude zaczyna gubić wątek, a każda odpowiedź kosztuje więcej, bo Claude za każdym razem czyta całą rozmowę od nowa. Zaczynasz nową rozmowę, a Claude nie ma pojęcia, czym się zajmowałeś.</td>
<td valign="top">Kiedy pracujesz, Claude prowadzi jednostronicowe podsumowanie stanu rzeczy oraz dziennik decyzji. Gdy zadanie jest skończone, Claude mówi <b>"↻ Good reset point"</b>. Zaczynasz nową rozmowę, a Claude podejmuje pracę tam, gdzie skończyłeś, bo zaczyna od notatnika, a nie od starej rozmowy.</td>
</tr>
</table>

### <a name="how-it-works"></a>Jak to działa

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 Rozmawiasz z Claude"] --> B["📓 Claude na bieżąco<br/>aktualizuje notatnik"]
    B --> C{"Zadanie skończone albo<br/>rozmowa za długa?"}
    C -- "jeszcze nie" --> A
    C -- "tak" --> D["↻ Good reset point:<br/>wpisujesz /clear"]
    D --> E["✨ Nowa rozmowa czyta<br/>notatnik i twoje trzy<br/>ostatnie wymiany"]
    E --> A
```

### <a name="what-it-saves-you"></a>Co ci oszczędza
- **Ponowne tłumaczenie.** Nowa rozmowa zaczyna się od notatnika, więc nie opowiadasz projektu od nowa, a Claude nie traci pierwszych odpowiedzi na ustalanie, na czym stoicie.
- **Rozdęte rozmowy.** Claude przed każdą odpowiedzią czyta całą rozmowę od nowa, więc długa rozmowa za każdym razem kosztuje więcej i robi się zagmatwana. PersiAlgo mówi ci, kiedy zacząć od nowa, i nic ważnego wtedy nie przepada.
- **To, co wyrzuca kompaktowanie.** Gdy rozmowa się zapełnia, Claude Code ją kompaktuje: pisze własne podsumowanie tego, co było wcześniej, a szczegóły, których potrzebowałeś, mogą zniknąć. Z PersiAlgo zamiast tego zaczynasz od nowa w dobrym momencie, a to, co przechodzi dalej, zostało zapisane celowo, tam, gdzie możesz to przeczytać i poprawić. Jeśli kompaktowanie i tak nastąpi, Claude ponownie czyta notatnik przy twojej następnej wiadomości.
- **Czytanie za dużo.** Claude zaczyna od kilku małych plików i otwiera coś więcej tylko wtedy, gdy wymaga tego twoje pytanie. Przeszukuje dziennik, zamiast czytać go w całości.
- **Rozmowy nie w zgodzie.** Kilka rozmów otwartych w jednym projekcie dzieli jeden notatnik, aktualizuje go na zmianę i widzi najnowszą pracę pozostałych, więc wszystkie są na bieżąco.

Waży obie strony: warto wydać kilka tokenów, jeśli oszczędzają ci ponownego tłumaczenia, a nic nie jest wczytywane „na wszelki wypadek”.

### <a name="how-is-this-different-from-claudes-own-memory"></a>Czym to się różni od pamięci samego Claude?

Claude już pamięta niektóre rzeczy. PersiAlgo wykonuje inne zadanie i działa obok pozostałych. Nie musisz niczego wyłączać.

|  | Pamięć aplikacji Claude (Chat) | Własna pamięć Claude Code | PersiAlgo |
|---|---|---|---|
| **Do czego służy** | Czatowanie w aplikacji Claude | Claude Code, we wszystkich twoich projektach | Claude Code, jeden projekt naraz |
| **Co przechowuje** | Tematy o tobie: twoją rolę, twoje preferencje, twoją bieżącą pracę | Zasady, które piszesz dla Claude (CLAUDE.md), oraz notatki, które Claude prowadzi o tobie i twoich projektach | Gdzie ten projekt jest teraz, decyzje i ich powody, co poszło nie tak, oraz dosłowny dziennik każdej wymiany |
| **Gdzie jest przechowywana** | Na twoim koncie Claude | CLAUDE.md leży w twoim projekcie. Własne notatki Claude leżą w ukrytym folderze w twoim folderze domowym | Folder `persi` w twoim projekcie, obok twojej pracy |
| **Nowa rozmowa zaczyna się od** | Tego, co pamięta o tobie | Twoich zasad i notatek Claude | Bieżącego stanu projektu, plus twoich trzech ostatnich wymian |
| **Mówi, kiedy zacząć od nowa** | ❌ Nie | ❌ Nie | ✅ Tak |
| **Sama się ulepsza** | ❌ Nie | ❌ Nie | ✅ Proponuje zmiany w sobie, a ty zatwierdzasz każdą z nich |

Krótko mówiąc: pamięć Claude dotyczy **ciebie**. PersiAlgo dotyczy **projektu**: gdzie jest dziś, co postanowiono i co dalej.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>A czym różni się od innych narzędzi pamięci?

Ludzie wymyślili wiele sposobów, by dać asystentom AI pamięć. Większość mieści się w jednym z czterech rodzajów.

<details>
<summary><b>Porównaj cztery rodzaje</b></summary>

| Rodzaj | Przykłady | Jak to działa | W porównaniu z PersiAlgo |
|---|---|---|---|
| **Pliki z zasadami, które piszesz** | CLAUDE.md, AGENTS.md, zasady Cursora | Plik tekstowy z instrukcjami, który asystent czyta na początku | Świetne do trwałych zasad w rodzaju "always reply in British English". Nie śledzi, na jakim etapie jest twoja praca, chyba że sam go przepiszesz. PersiAlgo dodaje jedną linijkę do CLAUDE.md, a zmieniającą się część trzyma w `persi` |
| **Pliki notatnika, które każesz mu aktualizować** | Memory Bank w Cline | Garść plików tekstowych. Mówisz "update memory bank", gdy chcesz je odświeżyć | Najbliższy krewny PersiAlgo: zwykłe pliki, które możesz przeczytać. Różnica: PersiAlgo aktualizuje swój notatnik na bieżąco bez proszenia, sam prowadzi dziennik i mówi ci, kiedy zacząć od nowa |
| **Notatki, które asystent prowadzi sam** | Automatyczna pamięć Claude Code | Asystent sam decyduje, co zapisać, w ukrytym folderze poza twoim projektem | Zero obsługi, ale poza zasięgiem wzroku. Notatnik PersiAlgo leży w projekcie, gdzie możesz go zobaczyć, edytować i zabrać ze sobą |
| **Bazy danych pamięci** | Wtyczka claude-mem. Dla programistów tworzących aplikacje: Mem0, Zep, Letta | Zapisuje to, co się dzieje, w bazie danych i później przywołuje pasujące fragmenty | Potężne i automatyczne, ale nie da się ich po prostu otworzyć i poprawić jednej linijki, a niektóre wymagają dodatkowego oprogramowania działającego w tle. PersiAlgo to zwykłe pliki tekstowe i nic więcej |

</details>

PersiAlgo wyróżnia to połączenie: notatnik, który możesz przeczytać, aktualizowany za ciebie, wczytujący tylko to, co istotne, mówiący, kiedy zacząć od nowa, i stający się lepszym za twoją zgodą.

**Czy mogę go używać razem z innymi?** Pliki z zasadami i pamięć samego Claude: tak, PersiAlgo jest zbudowany, by działać obok nich. Mówi Claude, by notatki projektu trzymał w `persi`, a fakty o tobie w pamięci samego Claude, więc nic nie zapisuje się dwa razy. Inna wtyczka pamięci jest możliwa, ale wtedy dwa systemy wczytują notatki na początku każdej rozmowy, czyli więcej czytania dla Claude i może ta sama notatka w dwóch miejscach. Testuj jedną naraz. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>Czy to bezpieczne? Ile kosztuje?
- 🔒 **Twój notatnik zostaje na twoim komputerze.** To zwykłe pliki tekstowe w folderze projektu. Otwieraj je, czytaj, edytuj.
- 📵 **PersiAlgo nigdy sam niczego nigdzie nie wysyła.** Jedyne, co może opuścić twój komputer, to pomysł na ulepszenie, który sam zdecydujesz się udostępnić. Najpierw widzisz dokładny tekst, a bez twojej zgody nic nie wychodzi.
- 🆓 **Jest darmowy i open source** (licencja AGPL). Potrzebujesz Claude Code, który jest w płatnych planach Claude (Pro i wyżej). Plan darmowy go nie zawiera.
- 🪶 **Jest lekki.** Na początku każdej rozmowy Claude czyta najwyżej 10 000 znaków notatnika, około trzech stron. Prowadzenie dziennika nic nie kosztuje, bo PersiAlgo zapisuje go bez proszenia o to Claude.
- ↩️ **Łatwo go cofnąć.** Usuń folder `persi`, a projekt wróci do normy.

<p align="right"><a href="#readme-top">↑ Do góry</a></p>

---

## <a name="try-it-in-5-minutes"></a>Wypróbuj w 5 minut

### <a name="what-you-need"></a>Czego potrzebujesz
- **Aplikacji desktopowej Claude** na Maca lub Windows ([pobierz](https://claude.com/download)), z zalogowanym kontem.
- **Płatnego planu Claude** (Pro lub wyższego). Claude Code nie wchodzi w skład planu darmowego.
- Karty **Code** w tej aplikacji. To jest Claude Code: część Claude, która pracuje z plikami w folderze na twoim komputerze.

> [!NOTE]
> **Tylko Claude Code.** PersiAlgo to wtyczka do Claude Code, więc działa na karcie Code aplikacji desktopowej Claude i w Claude Code w terminalu. Nie działa w Chat w aplikacji ani na claude.ai, bo tam wtyczki Claude Code nie działają.

### <a name="1-install-it-once"></a>1. Zainstaluj (raz)
1. Na karcie Code kliknij **+** obok pola wiadomości, a potem **Plugins**.
2. Wybierz **Add marketplace** i wpisz `kuialek/persialgo`. (Marketplace to lista wtyczek; ta zawiera PersiAlgo.)
3. Zainstaluj wtyczkę **persialgo**.

> [!IMPORTANT]
> **Zainstaluj dla siebie.** Naciśnij po prostu **Install** albo wybierz **Install for me** z jego menu, żeby PersiAlgo było we wszystkich twoich projektach. Dwie pozostałe opcje, **Install for project (shared)** i **Install for project (personal)**, umieszczają PersiAlgo tylko w jednym folderze, a pasek włączania nie pojawi się nigdzie indziej.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

Drugą wtyczkę, **appbuildalgo**, możesz na razie pominąć ([co to jest](#add-on-appbuildalgo)).

<details><summary>Używasz Claude Code w terminalu?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. Utwórz projekt próbny
Projekt to po prostu folder. Utwórz pusty folder, na przykład `trip-planner` w Dokumentach. Potem rozpocznij nową sesję na karcie Code: kliknij przycisk wyboru folderu projektu obok wyboru środowiska i wskaż swój folder. (Wybierz go tam, w aplikacji. Wpisanie ścieżki folderu w terminalu go nie otwiera.) Wybierz sam `trip-planner`, nie Dokumenty: [dlaczego to ważne](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>3. Włącz PersiAlgo
Pasek nad polem wiadomości mówi **PersiAlgo isn't on in this project**. Naciśnij **Turn on**.

> [!TIP]
> **Jeśli nic się nie dzieje:** wpisz `/persialgo:init` i naciśnij Enter. (Tak było w wersji 0.2.0; naprawiono to w 0.2.1.)

Claude pyta, czy chcesz wydanie **Lite**, czy **Obsidian**. Wybierz Lite ([jaka jest różnica?](#lite-or-obsidian)). Potem zadaje najwyżej trzy krótkie pytania: czym jest projekt, co teraz robisz i czego nigdy nie powinien robić. Jedno zdanie na każde w zupełności wystarczy.

### <a name="4-watch-it-remember"></a>4. Zobacz, jak pamięta
1. Powiedz coś Claude, na przykład: *"Planuję cztery dni w Lizbonie w maju. Budżet 800 €. Nie lubię muzeów."* Porozmawiajcie o tym chwilę.
2. Wpisz `/clear` i naciśnij Enter. To rozpoczyna nową rozmowę: stara znika Claude z oczu.
3. Zapytaj: *"Na czym skończyliśmy?"*

Claude odpowiada z notatnika: Lizbona, maj, 800 €, bez muzeów. Tak działa PersiAlgo. 🎉

### <a name="what-youll-see"></a>Co zobaczysz

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| Gdzie | Co tam jest | Co to znaczy |
|---|---|---|
| Nad polem wiadomości | **PersiAlgo isn't on in this project** z dwoma przyciskami, **Turn on** i **Not in this project** | PersiAlgo jest zainstalowane, ale w tym folderze jeszcze niewłączone |
| Nad polem wiadomości, przed twoją pierwszą wiadomością | **PersiAlgo · 2 recent conversations here. Load at start:** z **Standard**, **All recent** i **None** | Masz w tym projekcie inne rozmowy. Standard wczytuje ich krótką listę (a po `/clear` koniec rozmowy, którą wyczyściłeś); All recent wczytuje ich najnowsze wymiany; None nie wczytuje niczego. Jeśli to zignorujesz, obowiązuje Standard |
| Pod polem wiadomości | **PersiAlgo on · 3 since reset · 18% full** | Jest włączone. Pierwsza liczba to twoje wymiany od ostatniego zaczęcia od nowa; druga mówi, jak bardzo zapełniona jest ta rozmowa |
| Na końcu odpowiedzi | **↻ Good reset point: type /clear.** | Dobry moment, by zacząć nową rozmowę |
| Na końcu odpowiedzi | **PersiAlgo proposal: … Approve?** | Claude ma pomysł na ulepszenie samego PersiAlgo. Odpowiedz tak lub nie |
| W folderze projektu | Nowy folder **persi** | Notatnik ([co jest w środku](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ Do góry</a></p>

---

## <a name="everyday-use"></a>Na co dzień

### <a name="the-rhythm"></a>Rytm
1. **Otwórz folder projektu** na karcie Code i rozmawiaj jak zwykle.
2. **Gdy Claude powie ↻ Good reset point, wpisz `/clear`.** Claude mówi to, gdy zadanie jest skończone, gdy zmieniasz temat albo gdy rozmowa się wydłużyła (PersiAlgo przypomina mu po 12 wymianach albo gdy rozmowa jest w połowie pełna). Nic ważnego nie przepada.
3. **Wracaj kiedy chcesz,** jutro albo w przyszłym miesiącu, i pytaj *"Na czym skończyliśmy?"*

Jeden folder na projekt. Każdy dostaje własny notatnik.

### <a name="open-the-projects-own-folder"></a>Otwórz własny folder projektu
PersiAlgo działa w folderze, w którym otwarto sesję, i trzyma notatnik (`persi`) bezpośrednio w nim. Dlatego zawsze otwieraj własny folder projektu, na przykład `~/Documents/trip-planner`:

```
~/Documents/              ✗ nie folder nad nim
└── trip-planner/         ✓ otwórz ten
    ├── persi/            ← tu mieszka notatnik
    └── photos/           ✗ nie folder w środku
```

- **Nie folder nad nim** (`~/Documents`). PersiAlgo prowadziłby jeden notatnik dla wszystkiego w Dokumentach, mieszając twoje projekty, i nie widziałby notatnika w `trip-planner`.
- **Nie folder w środku** (`~/Documents/trip-planner/photos`). PersiAlgo szuka notatnika w `photos`, nie znajduje go i proponuje włączenie się tam, co założyłoby drugi notatnik. Jeśli widzisz **PersiAlgo isn't on in this project** w folderze, w którym na pewno jest włączone, prawdopodobnie otworzyłeś niewłaściwy folder.

Możesz mieć kilka rozmów otwartych w jednym projekcie naraz. Każda prowadzi własny dziennik i licznik, a notatnik mają wspólny: zmieniają `state.md` po kolei, a Claude dostaje informację, gdy inna rozmowa go zmieniła.

### <a name="commands"></a>Polecenia
Nie musisz ich zapamiętywać. Poza `/clear` i `/persialgo:scout` możesz też poprosić zwykłymi słowami, na przykład *"włącz tu PersiAlgo"* albo *"wyślij ten pomysł do projektu PersiAlgo"*.

| Wpisz to | Co to robi | Kiedy używać | Kto może to uruchomić |
|---|---|---|---|
| Przycisk **Turn on** albo `/persialgo:init` | Tworzy notatnik `persi` w tym folderze i zadaje kilka pytań, by go wypełnić | Raz na projekt | Ty albo Claude, gdy poprosisz |
| Przycisk **Not in this project** | Na stałe ukrywa pasek włączania w tym folderze | Dla folderów, które nie potrzebują notatnika. Później i tak możesz tam wpisać `/persialgo:init` | Ty |
| `/clear` | Rozpoczyna nową rozmowę. Notatnik zostaje | Gdy Claude powie ↻ Good reset point albo gdy przechodzisz do czegoś nowego | **Tylko ty** |
| `/persialgo:improve` | Zamienia to, co poszło nie tak, w propozycje ulepszeń PersiAlgo albo wprowadza tę, którą zatwierdziłeś | Po tym, jak powiesz tak na **PersiAlgo proposal**, albo od czasu do czasu, by przejrzeć, co poszło nie tak | Ty albo Claude, gdy powiesz tak |
| `/persialgo:share` | Wysyła jeden pomysł na ulepszenie do projektu PersiAlgo na GitHubie, po sprawdzeniu prywatności i twojej zgodzie ([szczegóły](#2-share-ideas-back)) | Gdy chcesz, żeby PersiAlgo wszystkich też było lepsze | Ty albo Claude, gdy powiesz tak |
| `/persialgo:scout` | Szuka w sieci nowości w narzędziach AI i omawia, jak PersiAlgo mogłoby je wykorzystać. Tylko podsuwa pomysły; nigdy niczego nie zmienia | Od czasu do czasu, powiedzmy raz w miesiącu | **Tylko ty**: wpisz to sam |
| `/appbuildalgo:build` *co zbudować* | Buduje funkcję krok po kroku, z kontrolami po drodze ([dodatek](#add-on-appbuildalgo)) | Większe prace budowlane, jeśli zainstalowałeś dodatek | Ty albo Claude, gdy poprosisz |

### <a name="whats-in-the-persi-folder"></a>Co jest w folderze persi
| Plik | Co to jest | Możesz to edytować? |
|---|---|---|
| `state.md` | Jedna strona: czym jest projekt, co dzieje się teraz, co dalej, otwarte pytania, czego unikać. Claude aktualizuje ją w miarę postępów | Tak. Jeśli coś się nie zgadza, popraw to albo powiedz Claude |
| `CONTEXT-MAP.md` | Drogowskazy dla Claude: "gdy mówimy o X, zajrzyj do Y". Claude otwiera plik tylko wtedy, gdy pasuje jego drogowskaz, więc nie czyta wszystkiego za każdym razem | Tak. Albo powiedz *"dodaj drogowskaz: gdy mówimy o budżecie, zajrzyj do budget.md"* |
| `decisions.md` | Dziennik decyzji i ich powodów. Można tylko dopisywać | Dopisuj, jeśli chcesz; nie przepisuj starych linijek |
| `friction-log.md` | Rzeczy, które poszły nie tak, na przykład gdy Claude coś źle zrozumiał albo robił coś drugi raz. PersiAlgo się z tego uczy | Dopisuj, jeśli chcesz |
| `thread.md` | Trzy najnowsze wymiany z twoich rozmów tutaj, zapisywane automatycznie | Zostaw: zapisuje to PersiAlgo |
| `log/` | Dosłowny dziennik każdej wymiany, jeden plik na rozmowę i dzień | Zostaw: zapisuje to PersiAlgo |
| `settings.json` | Ile PersiAlgo wczytuje na początku każdej rozmowy (`limits`, w znakach, od 500 do 30 000) i co wczytuje z innych twoich rozmów (`recentAtStart`: `auto`, `all` lub `none`). Wyższe limity kosztują więcej tokenów w każdej rozmowie | Tak. Projekty zaczęte przed 0.2.2 go nie mają: skopiuj go z szablonu albo poproś Claude |
| `PRIVATE.md` | Opcjonalny. Jeśli istnieje, PersiAlgo nigdy nie proponuje udostępniania czegokolwiek z tego projektu | Utwórz go albo usuń |
| `OBSIDIAN.md` | Opcjonalny. Włącza wydanie Obsidian | Utwórz go albo usuń |

### <a name="lite-or-obsidian"></a>Lite czy Obsidian?
- **Lite** (domyślne): zwykłe pliki tekstowe. Otwierają się w każdej aplikacji, a GitHub ładnie je wyświetla.
- **Obsidian**: te same pliki plus mapa myśli twoich drogowskazów (`persi/map.canvas`) dla aplikacji do notatek [Obsidian](https://obsidian.md). PersiAlgo rysuje ją od nowa po każdej odpowiedzi. Aby przełączyć, dodaj lub usuń `persi/OBSIDIAN.md`.

Oba wydania korzystają z tego samego notatnika, więc każde ulepszenie pomaga obu.

### <a name="private-projects"></a>Projekty prywatne
- Samo PersiAlgo nigdy nigdzie nie wysyła twojego notatnika.
- Jeśli twój projekt jest w git i gdzieś go wypychasz (push), `state.md`, `decisions.md` i pozostałe strony notatnika idą razem z nim, bo są częścią projektu. Dosłowny dziennik (`log/`, `thread.md`) domyślnie zostaje na twoim komputerze.
- Nie chcesz nigdy dostawać pytań o udostępnianie z danego projektu? Odpowiedz **Never from this project**, gdy padnie pytanie, albo utwórz `persi/PRIVATE.md`.

### <a name="add-on-appbuildalgo"></a>Dodatek: appBuildAlgo
Do budowania aplikacji lub kodu. Opisujesz, czego chcesz, a czterech pomocników działa na zmianę:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 Krytyk<br/>sprawdza plan,<br/>pyta o to, co niejasne"] --> B["🔨 Budowniczy<br/>buduje"]
    B --> V["🧪 Weryfikator<br/>testuje"]
    V -- "nie przechodzi (do 3 rund)" --> B
    V -- "przechodzi" --> D["📝 Dokumentalista<br/>opisuje, co zrobiono"]
```

Przed ryzykownymi krokami pyta cię, korzystając z listy, którą kontrolujesz w `persi/APPROVALS.md`. Wymaga włączonego PersiAlgo w projekcie. Zainstaluj **appbuildalgo** z tego samego marketplace, potem wpisz `/appbuildalgo:build` i powiedz, co chcesz zbudować.

### <a name="turning-it-off"></a>Wyłączanie
- **W jednym projekcie:** usuń folder `persi` albo zmień jego nazwę. PersiAlgo dodało też do `CLAUDE.md` jedną linijkę wskazującą na notatnik; ją też możesz usunąć.
- **Wszędzie:** kliknij **+** → **Plugins** → **Manage plugins**, znajdź persialgo i usuń je. Aplikacja pyta **Remove plugin?**, zanim cokolwiek odinstaluje. Usunięcie marketplace **persialgo** robi to samo w jednym kroku, bo usunięcie marketplace odinstalowuje też jego wtyczki. W terminalu: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>Jeśli coś jest nie tak
- **Turn on nic nie zrobiło:** wpisz `/persialgo:init` i naciśnij Enter. Aktualizacja PersiAlgo do 0.2.1 lub nowszej naprawia przycisk.
- **Brak linii "PersiAlgo on" pod polem wiadomości:** pokazuje się tylko w folderach, w których PersiAlgo jest włączone. Wpisz `/clear` i sprawdź ponownie po następnej odpowiedzi Claude.
- **PersiAlgo nie pojawia się w moich innych projektach:** pewnie zostało zainstalowane tylko dla jednego projektu. Usuń je, a potem zainstaluj ponownie przez **Install** lub **Install for me**.
- **Claude chyba o czymś zapomniał:** zapytaj *"Co jest w persi/state.md?"* Jeśli Claude odpowie bez otwierania pliku, PersiAlgo działa, a strona jest po prostu nieaktualna. Powiedz *"zaktualizuj state.md o to, gdzie teraz jesteśmy"*.
- **Dalej nie działa?** Zapytaj Claude *"Czy PersiAlgo jest wczytane w tej rozmowie?"* Claude widzi, czy notatnik PersiAlgo dotarł.

<p align="right"><a href="#readme-top">↑ Do góry</a></p>

---

## <a name="make-it-yours"></a>Zrób go swoim

Są trzy kroki i możesz zatrzymać się na dowolnym.

### <a name="1-shape-it-as-you-go-no-setup"></a>1. Kształtuj go w trakcie (bez konfiguracji)
- **Odpowiadaj na propozycje.** Każda **PersiAlgo proposal: … Approve?** wynika z czegoś, co poszło ci nie tak. Jeśli powiesz tak, Claude uruchamia `/persialgo:improve`. Zainstalowane PersiAlgo jest podmieniane przy każdej aktualizacji, więc nie może zmienić samego siebie. Zamiast tego Claude proponuje wysłanie pomysłu do projektu (krok 2). Gdy masz własną kopię (krok 3), twoja zgoda zmienia ją bezpośrednio.
- **Dodawaj drogowskazy** do `CONTEXT-MAP.md` dla plików, do których często wracasz.
- **Uruchamiaj `/persialgo:scout`** od czasu do czasu, by usłyszeć, co nowego w narzędziach AI mogłoby pomóc.

### <a name="2-share-ideas-back"></a>2. Dziel się pomysłami
Gdy zatwierdzisz propozycję, PersiAlgo może wysłać ją do projektu jako publiczny pomysł („issue” na GitHubie), który każdy może przeczytać. Dzięki temu każda kopia pomaga ulepszać PersiAlgo.
- Claude najpierw pyta i pokazuje ci dokładny tekst, zanim cokolwiek zostanie wysłane. Każda zgoda dotyczy jednego pomysłu.
- Tekst opisuje problem tylko ogólnie. Wbudowana kontrola wyłapuje ścieżki plików, nazwy projektów i imiona ludzi, adresy e-mail, linki i klucze, a te są usuwane, zanim zostaniesz zapytany.
- Wysyłasz to sam: Claude daje ci link do wypełnionej strony na GitHubie, a nic nie zostanie wysłane, dopóki nie naciśniesz **Submit**. Potrzebujesz darmowego konta na GitHubie. (Jeśli używasz narzędzia wiersza poleceń GitHuba, Claude może wysłać to za ciebie po twojej zgodzie.)

### <a name="3-get-your-own-copy"></a>3. Miej własną kopię
Własna kopia oznacza, że twoja zgoda na propozycję od razu zmienia twoje PersiAlgo, ty decydujesz, co do niego trafia, i możesz udostępnić swoją wersję innym.

**Dlaczego kopia na komputerze, a nie tylko na GitHubie:** gdy instalujesz wtyczkę, aplikacja trzyma własną kopię i podmienia ją przy każdej aktualizacji, więc PersiAlgo nie może tej kopii zmienić. Żeby się ulepszać, PersiAlgo potrzebuje kopii, którą aplikacja wczytuje bezpośrednio z twojego folderu. Twój fork na GitHubie to miejsce, gdzie ta kopia ma kopię zapasową i skąd jest udostępniana.

> [!NOTE]
> **Licencja prostymi słowami:** możesz używać PersiAlgo, zmieniać je i udostępniać. Jeśli udostępniasz zmienioną wersję, zrób to na tej samej licencji (AGPL-3.0-or-later), razem z kodem źródłowym. Jeśli uruchamiasz zmienioną wersję dla innych przez sieć, na przykład w usłudze online, udostępnij im też jej kod źródłowy.

**Będziesz potrzebować** darmowego konta na GitHubie.

1. **Zrób swoją kopię na GitHubie.** Otwórz [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) i naciśnij **Fork**. Masz teraz `github.com/YOUR-NAME/persialgo`.
2. **Pozwól Claude to skonfigurować.** Otwórz kartę Code w dowolnym folderze i powiedz:
   > *Zrobiłem fork PersiAlgo w github.com/YOUR-NAME/persialgo. Pobierz go do folderu o nazwie persialgo w moim folderze domowym i ustaw wszystko tak, żeby aplikacja Claude wczytywała moją kopię zamiast zainstalowanej. Wyjaśnij każdy krok, zanim go wykonasz.*

   Claude pobierze twoją kopię i podlinkuje jej folder wtyczki w `~/.claude/skills/`, skąd aplikacja w każdej nowej sesji bierze osobiste wtyczki. Odinstaluje też zainstalowane PersiAlgo: dopóki tamto jest zainstalowane, ma pierwszeństwo, a twoja kopia jest pomijana. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **Sprawdź, czy zadziałało.** Rozpocznij nową rozmowę i zapytaj *"Która kopia PersiAlgo jest wczytana?"* Claude widzi folder, z którego zostało wczytane. Zmiany w twojej kopii obowiązują od twojej następnej nowej rozmowy.

**Od tej pory:**
- Gdy zgodzisz się na propozycję, Claude zmienia twoją kopię i zapisuje to jako krok, który możesz cofnąć. Twoja następna rozmowa korzysta z nowej wersji.
- Aby zachować zmiany na GitHubie, powiedz *"wypchnij moje zmiany PersiAlgo do mojego forka"*.
- Aby zaproponować zmianę oryginalnemu projektowi, powiedz *"otwórz pull request dla tej zmiany"*. Obowiązują te same zasady prywatności co przy udostępnianiu.
- Aby pobrać najnowsze zmiany z oryginału, powiedz *"pobierz najnowsze zmiany z kuialek/persialgo i powiedz mi, co się zmieniło"*.

<details>
<summary><b>Udostępnianie swojej wersji innym</b></summary>

Dodają `YOUR-NAME/persialgo` jako marketplace i instalują z niego **persialgo**, dokładnie jak w [Zainstaluj](#1-install-it-once). W terminalu to jedna linijka: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

Jeśli już mają PersiAlgo, najpierw usuwają marketplace **persialgo**, jak w [Wyłączanie](#turning-it-off) (albo `/plugin marketplace remove persialgo` w terminalu). Twój marketplace ma tę samą nazwę co oryginał, a Claude Code nie doda drugiego marketplace pod nazwą, która jest już zajęta. Usunięcie go odinstalowuje PersiAlgo, ale ich projekty zachowują swoje foldery `persi`, więc notatki zostają. Aby później wrócić do oryginału, robią to samo z `kuialek/persialgo`.

Każda zmiana wymaga nowego numeru wersji, inaczej osoby, które zainstalowały twoją wersję, jej nie dostaną. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ Do góry</a></p>

---

## <a name="for-developers"></a>Dla programistów

### <a name="layout"></a>Układ
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
Jak to działa i gwiazda przewodnia, według której ocenia się każdą zmianę: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). Co Claude słyszy w każdej turze: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). Zasady, których samodoskonalenie nigdy nie może ruszyć: [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>Uruchamianie z klonu
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` to opcja terminala na jedną sesję. W aplikacji desktopowej zamiast tego podlinkuj folder wtyczki w `~/.claude/skills/`: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. Wczytuje się jako `persialgo@skills-dir` w każdej nowej sesji, zarówno w aplikacji, jak i w terminalu. Tak czy inaczej najpierw odinstaluj kopię z marketplace: zainstalowana wtyczka o tej samej nazwie ma pierwszeństwo, a druga kopia jest pomijana. W klonie `/persialgo:improve` zamienia zatwierdzone propozycje w commity z wpisem w CHANGELOG i podbiciem wersji poprawkowej.

### <a name="tests"></a>Testy
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>Wydawanie
`plugin.json` ustala wersję, która przypina do niej zainstalowane kopie: zmiana dociera do użytkowników dopiero, gdy wersja rośnie. Zewnętrzne marketplace domyślnie nie aktualizują się same, więc użytkownicy aktualizują je sami (na ekranie Plugins w aplikacji albo przez `claude plugin update persialgo@persialgo`), a potem uruchamiają `/reload-plugins` lub restartują.

### <a name="project-memory-layout"></a>Układ pamięci projektu
<details>
<summary>Co robi każdy plik w <code>persi/</code> i które git ignoruje</summary>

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

### <a name="troubleshooting-technical"></a>Rozwiązywanie problemów (techniczne)
- Od v0.2 PersiAlgo działa wewnątrz Claude Code jako mod i nie potrzebuje Node.js, więc błąd "node not found" nie może pochodzić od niego.
- W sesji terminala `/context` po `/clear` pokazuje, jak mała jest ponownie wczytana pamięć, a `claude --debug` zapisuje w logu każdy hook PersiAlgo, który zawiódł.

### <a name="translations"></a>Tłumaczenia
Wiążące jest angielskie README. Tłumaczenia w [`i18n/`](./) idą za jego sekcjami jedna po drugiej i zachowują polecenia, nazwy plików i linki dokładnie tak, jak są tam. Mogą być nieaktualne: gdy się różnią, rację ma wersja angielska. Widzisz błąd w swoim języku? Otwórz issue albo pull request.

Stan każdego tłumaczenia oraz jak je sprawdzić lub zaktualizować: [i18n/README.md](README.md).

### <a name="contributing"></a>Współtworzenie
Zobacz [CONTRIBUTING.md](../CONTRIBUTING.md). Wkład przyjmowany jest na tej samej licencji, każdy pull request wskazuje tarcie, które usuwa, nowe zachowanie ocenia się według gwiazdy przewodniej (nie trać niczego, co ważne, nie wczytuj niczego, co nieważne), i nic nie może działać wbrew niej, a issues są publiczną listą propozycji.

## <a name="license"></a>Licencja
AGPL-3.0-or-later (GNU Affero General Public License, wersja 3 lub dowolna późniejsza). Zobacz [LICENSE](../LICENSE). Wersje do 0.2.2 włącznie wydano na licencji GPL-3.0-or-later i nadal jej podlegają.

<p align="right"><a href="#readme-top">↑ Do góry</a></p>
