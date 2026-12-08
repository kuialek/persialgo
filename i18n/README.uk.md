<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude забуває. PersiAlgo дає йому записник.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Needs a native check](https://img.shields.io/badge/translation-needs_native_check-e3a008)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · **Українська** · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!NOTE]
> 🔍 **Потрібна перевірка носієм мови.** Цей переклад ще не перевірив жоден носій мови. Якщо щось звучить неправильно, відкрийте issue або pull request.
>
> Перекладено з англійського README за допомогою ШІ. Кнопки та повідомлення на екрані залишено англійською, так, як ви їх побачите. Основною є англійська версія, і вона може бути новішою. Перекладено для PersiAlgo 0.2.3.

Довгі розмови з Claude стають повільними й заплутаними, а нова розмова починається з нуля. PersiAlgo веде короткий записник для кожного проєкту, у папці на вашому комп'ютері: над чим ви працюєте, що вирішили, що далі. Кожна нова розмова починається з того, що його читає. Тож ви можете починати заново скільки завгодно і ніколи не пояснювати все знову.

Усе в PersiAlgo підкоряється одному правилу: **не втрачати нічого важливого, не завантажувати нічого зайвого.** Кожне слово, яке читає Claude, коштує часу й токенів, як і кожна хвилина, яку ви витрачаєте на повторні пояснення. PersiAlgo зберігає безперервність вашої роботи від однієї розмови до наступної й узгодженість, коли їх відкрито кілька одночасно, а Claude при цьому читає якнайменше. ([Що він вам заощаджує](#what-it-saves-you))

Він також помічає, що пішло не так, і пропонує, як себе вдосконалити. Без вашої згоди нічого не змінюється.

> [!NOTE]
> Версія 0.2, досі на тестуванні. Очікуйте змін.

**З чого хочете почати?**
- 👀 [Просто цікаво: що це таке?](#what-it-does)
- ⏱️ [Хочу спробувати (близько 5 хвилин)](#try-it-in-5-minutes)
- 🗂️ [Я використовую це у своїх проєктах](#everyday-use)
- 🍴 [Хочу власну версію PersiAlgo](#make-it-yours)
- 🛠️ [Я розробник](#for-developers)

---

## <a name="what-it-does"></a>Що він робить

<table>
<tr>
<th width="50%">Без PersiAlgo</th>
<th width="50%">З PersiAlgo</th>
</tr>
<tr>
<td valign="top">Ви годину працюєте з Claude над чимось. Розмова довшає, Claude починає губити нитку, і кожна відповідь коштує дорожче, бо Claude щоразу перечитує всю розмову. Ви починаєте нову розмову, і Claude гадки не має, чим ви займалися.</td>
<td valign="top">Поки ви працюєте, Claude веде підсумок стану справ на одну сторінку, а також щоденник рішень. Коли завдання виконано, Claude каже <b>"↻ Good reset point"</b>. Ви починаєте нову розмову, і Claude продовжує з того місця, де ви зупинилися, бо починає із записника, а не зі старої розмови.</td>
</tr>
</table>

### <a name="how-it-works"></a>Як це працює

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 Ви спілкуєтеся з Claude"] --> B["📓 Claude оновлює записник<br/>по ходу роботи"]
    B --> C{"Завдання виконано, чи<br/>розмова затяглася?"}
    C -- "ще ні" --> A
    C -- "так" --> D["↻ Good reset point:<br/>ви вводите /clear"]
    D --> E["✨ Нова розмова читає<br/>записник і ваші три<br/>останні обміни"]
    E --> A
```

### <a name="what-it-saves-you"></a>Що він вам заощаджує
- **Повторні пояснення.** Нова розмова починається із записника, тож ви не переказуєте проєкт заново, а Claude не витрачає перші відповіді на те, щоб з'ясувати, як ідуть справи.
- **Роздуті розмови.** Claude перечитує всю розмову перед кожною відповіддю, тож довга розмова щоразу коштує дорожче й заплутується. PersiAlgo підкаже, коли почати заново, і нічого важливого при цьому не загубиться.
- **Те, що викидає стискання.** Коли розмова заповнюється, Claude Code стискає її: пише власний підсумок попереднього, і потрібні вам деталі можуть зникнути. З PersiAlgo ви натомість починаєте заново у слушний момент, а те, що переходить далі, записано свідомо, там, де ви можете це прочитати й виправити. Якщо стискання все ж станеться, Claude перечитає записник разом із вашим наступним повідомленням.
- **Читання зайвого.** Claude починає з кількох маленьких файлів і відкриває щось інше лише тоді, коли цього потребує ваше запитання. Він шукає в щоденнику, а не читає його повністю.
- **Розмови не в ногу.** Кілька розмов, відкритих в одному проєкті, ділять один записник, оновлюють його по черзі й бачать найновішу роботу одна одної, тож усі вони в курсі справ.

Він зважує обидві сторони: кілька токенів варто витратити, якщо вони позбавлять вас повторних пояснень, а «про всяк випадок» нічого не завантажується.

### <a name="how-is-this-different-from-claudes-own-memory"></a>Чим це відрізняється від власної пам'яті Claude?

Claude вже дещо пам'ятає. PersiAlgo виконує іншу роботу і працює поряд з іншими. Нічого вимикати не потрібно.

|  | Пам'ять застосунку Claude (Chat) | Власна пам'ять Claude Code | PersiAlgo |
|---|---|---|---|
| **Для чого** | Спілкування в застосунку Claude | Claude Code, у всіх ваших проєктах | Claude Code, по одному проєкту |
| **Що зберігає** | Теми про вас: вашу роль, ваші вподобання, вашу поточну роботу | Правила, які ви пишете для Claude (CLAUDE.md), і нотатки, які Claude веде про вас і ваші проєкти | Де цей проєкт зараз, рішення та їхні причини, що пішло не так, і дослівний щоденник кожного обміну |
| **Де зберігається** | У вашому обліковому записі Claude | CLAUDE.md лежить у вашому проєкті. Власні нотатки Claude лежать у прихованій папці у вашій домашній папці | Папка `persi` у вашому проєкті, поруч із вашою роботою |
| **Нова розмова починається з** | Того, що вона пам'ятає про вас | Ваших правил і нотаток Claude | Поточного стану проєкту плюс ваших трьох останніх обмінів |
| **Підказує, коли почати заново** | ❌ Ні | ❌ Ні | ✅ Так |
| **Сама себе вдосконалює** | ❌ Ні | ❌ Ні | ✅ Пропонує зміни до себе, а ви схвалюєте кожну |

Коротко: пам'ять Claude — про **вас**. PersiAlgo — про **проєкт**: де він сьогодні, що вирішено і що далі.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>А чим він відрізняється від інших інструментів пам'яті?

Люди вигадали багато способів дати асистентам ШІ пам'ять. Більшість належить до одного з чотирьох типів.

<details>
<summary><b>Порівняти чотири типи</b></summary>

| Тип | Приклади | Як це працює | Порівняно з PersiAlgo |
|---|---|---|---|
| **Файли правил, які пишете ви** | CLAUDE.md, AGENTS.md, правила Cursor | Текстовий файл з інструкціями, який асистент читає на початку | Чудово підходить для сталих правил на кшталт "always reply in British English". Він не відстежує, де зараз ваша робота, якщо ви не перепишете його самі. PersiAlgo додає один рядок до CLAUDE.md, а змінну частину тримає в `persi` |
| **Файли записника, які ви просите оновити** | Memory Bank у Cline | Жменька текстових файлів. Ви кажете "update memory bank", коли хочете їх оновити | Найближчий родич PersiAlgo: звичайні файли, які можна прочитати. Різниця: PersiAlgo оновлює свій записник по ходу без прохань, сам веде щоденник і підказує, коли почати заново |
| **Нотатки, які асистент веде сам** | Автоматична пам'ять Claude Code | Асистент сам вирішує, що зберегти, у прихованій папці поза вашим проєктом | Жодного догляду, але поза полем зору. Записник PersiAlgo лежить у проєкті, де ви можете його бачити, редагувати й брати з собою |
| **Бази даних пам'яті** | Плагін claude-mem. Для розробників, які створюють застосунки: Mem0, Zep, Letta | Записує те, що відбувається, у базу даних і згодом повертає потрібні фрагменти | Потужні й автоматичні, але їх не можна просто відкрити й виправити рядок, а деяким потрібне додаткове ПЗ, що працює у фоні. PersiAlgo — це звичайні текстові файли, і більше нічого |

</details>

PersiAlgo вирізняє саме поєднання: записник, який можна прочитати, який оновлюють за вас, який завантажує лише потрібне, підказує, коли почати заново, і стає кращим із вашого схвалення.

**Чи можна використовувати його разом з іншими?** Файли правил і власна пам'ять Claude: так, PersiAlgo створено для роботи поряд із ними. Він каже Claude зберігати нотатки проєкту в `persi`, а факти про вас — у власній пам'яті Claude, тож ніщо не зберігається двічі. Інший плагін пам'яті теж можливий, але тоді на початку кожної розмови нотатки завантажують дві системи, тобто Claude читає більше, і та сама нотатка може опинитися у двох місцях. Пробуйте по одному. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>Це безпечно? Скільки це коштує?
- 🔒 **Ваш записник залишається на вашому комп'ютері.** Це звичайні текстові файли в папці проєкту. Відкривайте, читайте, редагуйте.
- 📵 **PersiAlgo ніколи сам нічого нікуди не надсилає.** Єдине, що може залишити ваш комп'ютер, — ідея покращення, якою ви вирішите поділитися. Спершу ви бачите точний текст, і без вашої згоди нічого не відправляється.
- 🆓 **Він безкоштовний і з відкритим кодом** (ліцензія AGPL). Вам потрібен Claude Code, який входить до платних планів Claude (Pro і вище). Безкоштовний план його не містить.
- 🪶 **Він легкий.** На початку кожної розмови Claude читає щонайбільше 10 000 символів записника, приблизно три сторінки. Ведення щоденника нічого не коштує, бо PersiAlgo пише його, не просячи про це Claude.
- ↩️ **Його легко прибрати.** Видаліть папку `persi`, і проєкт стане таким, як був.

<p align="right"><a href="#readme-top">↑ Нагору</a></p>

---

## <a name="try-it-in-5-minutes"></a>Спробуйте за 5 хвилин

### <a name="what-you-need"></a>Що вам потрібно
- **Настільний застосунок Claude** для Mac або Windows ([завантажити](https://claude.com/download)), з виконаним входом.
- **Платний план Claude** (Pro або вище). Claude Code не входить до безкоштовного плану.
- Вкладка **Code** у цьому застосунку. Це і є Claude Code: частина Claude, яка працює з файлами в папці на вашому комп'ютері.

> [!NOTE]
> **Лише Claude Code.** PersiAlgo — плагін для Claude Code, тож він працює на вкладці Code настільного застосунку Claude і в Claude Code у терміналі. Він не працює в Chat застосунку чи на claude.ai, бо там плагіни Claude Code не запускаються.

### <a name="1-install-it-once"></a>1. Встановіть його (один раз)
1. На вкладці Code натисніть **+** біля поля повідомлення, а потім **Plugins**.
2. Виберіть **Add marketplace** і введіть `kuialek/persialgo`. (Marketplace — це список плагінів; цей містить PersiAlgo.)
3. Встановіть плагін **persialgo**.

> [!IMPORTANT]
> **Встановіть його для себе.** Натисніть саму кнопку **Install** або виберіть **Install for me** у її меню, щоб PersiAlgo був у всіх ваших проєктах. Два інші варіанти, **Install for project (shared)** і **Install for project (personal)**, ставлять PersiAlgo лише в одну папку, і панель увімкнення ніде більше не з'являється.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

Інший плагін, **appbuildalgo**, поки що можна пропустити ([що це](#add-on-appbuildalgo)).

<details><summary>Користуєтеся Claude Code у терміналі?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. Створіть тренувальний проєкт
Проєкт — це просто папка. Створіть порожню папку, наприклад `trip-planner` у Документах. Потім почніть новий сеанс на вкладці Code: натисніть елемент вибору папки проєкту поруч із вибором середовища і виберіть свою папку. (Вибирайте саме там, у застосунку. Введення шляху до папки в терміналі її не відкриває.) Виберіть саму `trip-planner`, а не Документи: [чому це важливо](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>3. Увімкніть PersiAlgo
Панель над полем повідомлення каже **PersiAlgo isn't on in this project**. Натисніть **Turn on**.

> [!TIP]
> **Якщо нічого не відбувається:** введіть `/persialgo:init` і натисніть Enter. (Так бувало у версії 0.2.0, у 0.2.1 це виправлено.)

Claude запитає, яке видання вам потрібне: **Lite** чи **Obsidian**. Скажіть Lite ([яка різниця?](#lite-or-obsidian)). Потім він поставить щонайбільше три короткі запитання: що це за проєкт, що ви зараз робите і чого він ніколи не повинен робити. На кожне вистачить одного речення.

### <a name="4-watch-it-remember"></a>4. Подивіться, як він пам'ятає
1. Розкажіть Claude щось, наприклад: *"Я планую чотири дні в Лісабоні в травні. Бюджет 800 €. Я не люблю музеї."* Трохи поговоріть про це.
2. Введіть `/clear` і натисніть Enter. Це починає нову розмову: стара зникає з поля зору Claude.
3. Запитайте: *"На чому ми зупинилися?"*

Claude відповідає із записника: Лісабон, травень, 800 €, без музеїв. Ось так працює PersiAlgo. 🎉

### <a name="what-youll-see"></a>Що ви побачите

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| Де | Що там написано | Що це означає |
|---|---|---|
| Над полем повідомлення | **PersiAlgo isn't on in this project** із двома кнопками, **Turn on** і **Not in this project** | PersiAlgo встановлено, але в цій папці його ще не ввімкнено |
| Над полем повідомлення, перед вашим першим повідомленням | **PersiAlgo · 2 recent conversations here. Load at start:** з варіантами **Standard**, **All recent** і **None** | У цьому проєкті у вас є інші розмови. Standard завантажує їх короткий список (а після `/clear` — кінець тієї, яку ви очистили); All recent завантажує їхні найновіші обміни; None не завантажує нічого. Якщо проігнорувати, діє Standard |
| Під полем повідомлення | **PersiAlgo on · 3 since reset · 18% full** | Він увімкнений. Перше число рахує ваші обміни відтоді, як ви востаннє почали заново; друге показує, наскільки заповнена ця розмова |
| Наприкінці відповіді | **↻ Good reset point: type /clear.** | Слушний момент почати нову розмову |
| Наприкінці відповіді | **PersiAlgo proposal: … Approve?** | У Claude є ідея, як покращити сам PersiAlgo. Скажіть так чи ні |
| У папці вашого проєкту | Нова папка **persi** | Записник ([що всередині](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ Нагору</a></p>

---

## <a name="everyday-use"></a>Щоденне використання

### <a name="the-rhythm"></a>Ритм
1. **Відкрийте папку свого проєкту** на вкладці Code і спілкуйтеся як завжди.
2. **Коли Claude каже ↻ Good reset point, введіть `/clear`.** Claude каже це, коли завдання виконано, коли ви змінюєте тему або коли розмова затяглася (PersiAlgo нагадує йому після 12 обмінів або коли розмова заповнена наполовину). Нічого важливого не губиться.
3. **Повертайтеся будь-коли,** завтра чи наступного місяця, і питайте *"На чому ми зупинилися?"*

Тримайте одну папку на проєкт. Кожна отримує власний записник.

### <a name="open-the-projects-own-folder"></a>Відкривайте власну папку проєкту
PersiAlgo працює в тій папці, з якою відкрито сеанс, і тримає записник (`persi`) прямо в ній. Тож завжди відкривайте власну папку проєкту, наприклад `~/Documents/trip-planner`:

```
~/Documents/              ✗ не папку над нею
└── trip-planner/         ✓ відкрийте цю
    ├── persi/            ← тут живе записник
    └── photos/           ✗ і не папку всередині
```

- **Не папку над нею** (`~/Documents`). PersiAlgo вів би один записник для всього в Документах, змішуючи ваші проєкти, і не бачив би записника всередині `trip-planner`.
- **І не папку всередині** (`~/Documents/trip-planner/photos`). PersiAlgo шукає записник у `photos`, не знаходить і пропонує ввімкнутися там, що створило б другий записник. Якщо ви бачите **PersiAlgo isn't on in this project** у папці, де він точно ввімкнений, ви, ймовірно, відкрили не ту папку.

В одному проєкті можна тримати відкритими кілька розмов одночасно. Кожна веде власний щоденник і лічильник, а записник у них спільний: вони змінюють `state.md` по черзі, і Claude дізнається, коли інша розмова його змінила.

### <a name="commands"></a>Команди
Їх не треба запам'ятовувати. Окрім `/clear` і `/persialgo:scout`, можна просто попросити звичайними словами, наприклад *"увімкни тут PersiAlgo"* або *"надішли цю ідею в проєкт PersiAlgo"*.

| Введіть це | Що він робить | Коли використовувати | Хто може запустити |
|---|---|---|---|
| Кнопка **Turn on** або `/persialgo:init` | Створює записник `persi` у цій папці і ставить кілька запитань, щоб його заповнити | Один раз на проєкт | Ви або Claude, коли ви попросите |
| Кнопка **Not in this project** | Назавжди ховає панель увімкнення в цій папці | Для папок, яким не потрібен записник. Згодом там усе одно можна ввести `/persialgo:init` | Ви |
| `/clear` | Починає нову розмову. Записник залишається | Коли Claude каже ↻ Good reset point або коли ви переходите до чогось нового | **Лише ви** |
| `/persialgo:improve` | Перетворює те, що пішло не так, на пропозиції покращити PersiAlgo, або виконує пропозицію, яку ви схвалили | Після того як ви скажете так на **PersiAlgo proposal**, або час від часу, щоб переглянути, що пішло не так | Ви або Claude, коли ви кажете так |
| `/persialgo:share` | Надсилає одну ідею покращення в проєкт PersiAlgo на GitHub, після перевірки приватності й вашої згоди ([докладніше](#2-share-ideas-back)) | Коли ви хочете, щоб і PersiAlgo в усіх ставав кращим | Ви або Claude, коли ви кажете так |
| `/persialgo:scout` | Шукає в інтернеті новинки в інструментах ШІ й обговорює, як PersiAlgo міг би їх використати. Лише пропонує; ніколи нічого не змінює | Час від часу, скажімо, раз на місяць | **Лише ви**: введіть самі |
| `/appbuildalgo:build` *що збудувати* | Будує функцію крок за кроком, з перевірками по дорозі ([доповнення](#add-on-appbuildalgo)) | Більші будівельні завдання, якщо ви встановили доповнення | Ви або Claude, коли ви попросите |

### <a name="whats-in-the-persi-folder"></a>Що лежить у папці persi
| Файл | Що це | Чи можна його редагувати? |
|---|---|---|
| `state.md` | Одна сторінка: що це за проєкт, що відбувається зараз, що далі, відкриті питання, чого уникати. Claude оновлює її в міру просування роботи | Так. Якщо щось не так, виправте це або скажіть Claude |
| `CONTEXT-MAP.md` | Дороговкази для Claude: "коли говоримо про X, дивись у Y". Claude відкриває файл, лише коли його дороговказ збігається, тож не читає все щоразу | Так. Або скажіть *"додай дороговказ: коли говоримо про бюджет, дивись у budget.md"* |
| `decisions.md` | Щоденник рішень і їхніх причин. До нього лише дописують | Дописуйте, якщо хочете; не переписуйте старі рядки |
| `friction-log.md` | Те, що пішло не так, наприклад, коли Claude щось неправильно зрозумів чи переробляв роботу. PersiAlgo на цьому вчиться | Дописуйте, якщо хочете |
| `thread.md` | Три найновіші обміни з усіх ваших розмов тут, записуються автоматично | Не чіпайте: його пише PersiAlgo |
| `log/` | Дослівний щоденник кожного обміну, один файл на розмову й день | Не чіпайте: його пише PersiAlgo |
| `settings.json` | Скільки PersiAlgo завантажує на початку кожної розмови (`limits`, у символах, від 500 до 30 000) і що завантажує з інших ваших розмов (`recentAtStart`: `auto`, `all` або `none`). Вищі ліміти коштують більше токенів у кожній розмові | Так. У проєктах, розпочатих до 0.2.2, його немає: скопіюйте з шаблону або попросіть Claude |
| `PRIVATE.md` | Необов'язковий. Якщо він є, PersiAlgo ніколи не пропонує поділитися чимось із цього проєкту | Створіть або видаліть його |
| `OBSIDIAN.md` | Необов'язковий. Вмикає видання Obsidian | Створіть або видаліть його |

### <a name="lite-or-obsidian"></a>Lite чи Obsidian?
- **Lite** (за замовчуванням): звичайні текстові файли. Вони відкриваються в будь-якому застосунку, і GitHub показує їх охайно.
- **Obsidian**: ті самі файли плюс мапа думок ваших дороговказів (`persi/map.canvas`) для застосунку нотаток [Obsidian](https://obsidian.md). PersiAlgo перемальовує її після кожної відповіді. Щоб перемкнутися, додайте або видаліть `persi/OBSIDIAN.md`.

Обидва видання використовують той самий записник, тож кожне покращення допомагає обом.

### <a name="private-projects"></a>Приватні проєкти
- Сам PersiAlgo ніколи нікуди не надсилає ваш записник.
- Якщо ваш проєкт у git і ви кудись його пушите, `state.md`, `decisions.md` та інші сторінки записника вирушають разом із ним, бо вони частина проєкту. Дослівний щоденник (`log/`, `thread.md`) за замовчуванням залишається на вашому комп'ютері.
- Не хочете, щоб вас коли-небудь питали про обмін із певного проєкту? Відповідайте **Never from this project**, коли спитають, або створіть `persi/PRIVATE.md`.

### <a name="add-on-appbuildalgo"></a>Доповнення: appBuildAlgo
Для створення застосунків або коду. Ви описуєте, що хочете, а четверо помічників працюють по черзі:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 Критик<br/>перевіряє план,<br/>питає вас про незрозуміле"] --> B["🔨 Будівельник<br/>будує"]
    B --> V["🧪 Перевіряльник<br/>тестує"]
    V -- "не проходить (до 3 раундів)" --> B
    V -- "проходить" --> D["📝 Документатор<br/>описує, що зроблено"]
```

Перед ризикованими кроками він питає вас, спираючись на список, яким ви керуєте в `persi/APPROVALS.md`. Йому потрібен увімкнений у проєкті PersiAlgo. Встановіть **appbuildalgo** з того самого marketplace, потім введіть `/appbuildalgo:build` і скажіть, що хочете збудувати.

### <a name="turning-it-off"></a>Як вимкнути
- **В одному проєкті:** видаліть або перейменуйте папку `persi`. PersiAlgo також додав у `CLAUDE.md` один рядок, що вказує на записник; його теж можна видалити.
- **Скрізь:** натисніть **+** → **Plugins** → **Manage plugins**, знайдіть persialgo і видаліть його. Застосунок запитає **Remove plugin?**, перш ніж щось видаляти. Видалення marketplace **persialgo** робить те саме за один крок, бо видалення marketplace видаляє і його плагіни. У терміналі: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>Якщо щось здається не так
- **Turn on нічого не зробила:** введіть `/persialgo:init` і натисніть Enter. Оновлення PersiAlgo до 0.2.1 або новішої версії виправляє кнопку.
- **Під полем повідомлення немає рядка "PersiAlgo on":** він показується лише в папках, де PersiAlgo ввімкнено. Введіть `/clear` і подивіться знову після наступної відповіді Claude.
- **PersiAlgo не з'являється в інших моїх проєктах:** імовірно, його встановлено лише для одного проєкту. Видаліть його, а потім встановіть знову через **Install** або **Install for me**.
- **Здається, Claude щось забув:** запитайте *"Що написано в persi/state.md?"* Якщо Claude відповідає, не відкриваючи файл, PersiAlgo працює, а сторінка просто застаріла. Скажіть *"онови state.md тим, де ми зараз"*.
- **Досі не виходить?** Запитайте Claude *"Чи завантажено PersiAlgo в цій розмові?"* Він бачить, чи дійшов записник PersiAlgo.

<p align="right"><a href="#readme-top">↑ Нагору</a></p>

---

## <a name="make-it-yours"></a>Зробіть його своїм

Є три кроки, і зупинитися можна на будь-якому.

### <a name="1-shape-it-as-you-go-no-setup"></a>1. Формуйте його по ходу (без налаштувань)
- **Відповідайте на пропозиції.** Кожна **PersiAlgo proposal: … Approve?** виникає з чогось, що пішло у вас не так. Якщо ви скажете так, Claude запустить `/persialgo:improve`. Встановлений PersiAlgo замінюється з кожним оновленням, тож не може змінити сам себе. Натомість Claude пропонує надіслати ідею в проєкт (крок 2). Щойно у вас з'явиться власна копія (крок 3), ваше так змінюватиме її безпосередньо.
- **Додавайте дороговкази** в `CONTEXT-MAP.md` для файлів, до яких ви постійно повертаєтеся.
- **Час від часу запускайте `/persialgo:scout`**, щоб дізнатися, що нового в інструментах ШІ могло б допомогти.

### <a name="2-share-ideas-back"></a>2. Діліться ідеями
Коли ви схвалюєте пропозицію, PersiAlgo може надіслати її в проєкт як публічну ідею («issue» на GitHub), яку будь-хто може прочитати. Так кожна копія допомагає покращувати PersiAlgo.
- Claude спершу питає і показує вам точний текст, перш ніж щось відправиться. Кожне так стосується однієї ідеї.
- Текст описує проблему лише загальними словами. Вбудована перевірка виявляє шляхи до файлів, назви проєктів та імена людей, адреси електронної пошти, посилання й ключі, і їх прибирають до того, як вас запитають.
- Надсилаєте ви самі: Claude дає вам посилання на заповнену сторінку GitHub, і нічого не надсилається, доки ви не натиснете **Submit**. Вам потрібен безкоштовний обліковий запис GitHub. (Якщо ви користуєтеся інструментом командного рядка GitHub, Claude може надіслати це за вас після вашої згоди.)

### <a name="3-get-your-own-copy"></a>3. Майте власну копію
Власна копія означає, що ваше так на пропозицію одразу змінює ваш PersiAlgo, ви вирішуєте, що до нього потрапляє, і можете ділитися своєю версією з іншими.

**Чому копія на комп'ютері, а не лише на GitHub:** коли ви встановлюєте плагін, застосунок тримає власну копію й замінює її з кожним оновленням, тож PersiAlgo не може змінити ту копію. Щоб удосконалювати себе, PersiAlgo потрібна копія, яку застосунок завантажує прямо з вашої папки. Ваш fork на GitHub — це місце, де ця копія зберігається й звідки поширюється.

> [!NOTE]
> **Ліцензія простими словами:** ви можете використовувати PersiAlgo, змінювати й поширювати його. Якщо поширюєте змінену версію, поширюйте її під тією самою ліцензією (AGPL-3.0-or-later), разом із вихідним кодом. Якщо запускаєте змінену версію для інших людей через мережу, наприклад в онлайн-сервісі, запропонуйте і їм її вихідний код.

**Вам знадобиться** безкоштовний обліковий запис GitHub.

1. **Створіть свою копію на GitHub.** Відкрийте [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) і натисніть **Fork**. Тепер у вас є `github.com/YOUR-NAME/persialgo`.
2. **Нехай Claude усе налаштує.** Відкрийте вкладку Code у будь-якій папці й скажіть:
   > *Я зробив fork PersiAlgo у github.com/YOUR-NAME/persialgo. Завантаж його в папку persialgo в моїй домашній папці й налаштуй усе так, щоб застосунок Claude завантажував мою копію замість установленої. Поясни кожен крок, перш ніж його виконати.*

   Claude завантажить вашу копію й прив'яже її папку плагіна в `~/.claude/skills/`, звідки застосунок у кожному новому сеансі підхоплює особисті плагіни. Він також видалить установлений PersiAlgo: поки той установлений, він має пріоритет, а ваша копія ігнорується. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **Перевірте, чи спрацювало.** Почніть нову розмову й запитайте *"Яка копія PersiAlgo завантажена?"* Claude бачить папку, з якої його завантажено. Зміни у вашій копії діють з наступної нової розмови.

**Відтоді:**
- Коли ви кажете так на пропозицію, Claude змінює вашу копію й зберігає це як крок, який можна скасувати. Ваша наступна розмова використовує нову версію.
- Щоб зберегти зміни на GitHub, скажіть *"запуш мої зміни PersiAlgo в мій fork"*.
- Щоб запропонувати зміну оригінальному проєкту, скажіть *"відкрий pull request для цієї зміни"*. Діють ті самі правила приватності, що й під час обміну.
- Щоб отримати найновіше з оригіналу, скажіть *"підтягни останні зміни з kuialek/persialgo і скажи, що змінилося"*.

<details>
<summary><b>Як поділитися своєю версією з іншими</b></summary>

Вони додають `YOUR-NAME/persialgo` як marketplace і встановлюють з нього **persialgo**, так само як у [Встановіть його](#1-install-it-once). У терміналі це один рядок: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

Якщо в них уже є PersiAlgo, вони спершу видаляють marketplace **persialgo**, як у [Як вимкнути](#turning-it-off) (або `/plugin marketplace remove persialgo` у терміналі). Ваш marketplace має ту саму назву, що й оригінал, а Claude Code не додає другий marketplace під уже зайнятою назвою. Видалення прибирає PersiAlgo, але їхні проєкти зберігають свої папки `persi`, тож нотатки лишаються. Щоб згодом повернутися до оригіналу, вони роблять те саме з `kuialek/persialgo`.

Кожна зміна потребує нового номера версії, інакше ті, хто встановив вашу версію, її не отримають. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ Нагору</a></p>

---

## <a name="for-developers"></a>Для розробників

### <a name="layout"></a>Структура
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
Як це працює, і полярна зоря, за якою оцінюють кожну зміну: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). Що Claude чує на кожному кроці: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). Правила, яких самовдосконалення ніколи не може торкатися: [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>Запуск із клону
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` — це прапорець терміналу лише для одного сеансу. У настільному застосунку натомість прив'яжіть папку плагіна в `~/.claude/skills/`: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. Він завантажується як `persialgo@skills-dir` у кожному новому сеансі, і в застосунку, і в терміналі. Так чи інакше, спершу видаліть копію з marketplace: установлений плагін із тією самою назвою має пріоритет, а інша копія пропускається. У клоні `/persialgo:improve` перетворює схвалені пропозиції на коміти із записом у CHANGELOG і підвищенням патч-версії.

### <a name="tests"></a>Тести
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>Випуск
`plugin.json` задає версію, до якої прив'язуються встановлені копії: зміна доходить до користувачів, лише коли версія зростає. Сторонні marketplace за замовчуванням не оновлюються самі, тож користувачі оновлюють його самі (на екрані Plugins у застосунку або через `claude plugin update persialgo@persialgo`), а потім запускають `/reload-plugins` чи перезапускають.

### <a name="project-memory-layout"></a>Структура пам'яті проєкту
<details>
<summary>Що робить кожен файл у <code>persi/</code> і які з них ігнорує git</summary>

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

### <a name="troubleshooting-technical"></a>Усунення несправностей (технічне)
- Починаючи з v0.2, PersiAlgo працює всередині Claude Code як mod і не потребує Node.js, тож помилка "node not found" не може походити від нього.
- У сеансі терміналу `/context` після `/clear` показує, наскільки мала перезавантажена пам'ять, а `claude --debug` записує в журнал кожен hook PersiAlgo, що не спрацював.

### <a name="translations"></a>Переклади
Основним є англійський README. Переклади в [`i18n/`](./) ідуть за його розділами один за одним і зберігають команди, назви файлів і посилання точно такими, як там. Вони можуть відставати: якщо є розбіжність, правильною є англійська версія. Помітили помилку своєю мовою? Відкрийте issue або pull request.

Стан кожного перекладу і як його перевірити чи оновити: [i18n/README.md](README.md).

### <a name="contributing"></a>Як долучитися
Див. [CONTRIBUTING.md](../CONTRIBUTING.md). Внески приймаються під тією самою ліцензією, кожен pull request називає тертя, яке він усуває, нову поведінку оцінюють за полярною зорею (не втрачати нічого важливого, не завантажувати нічого зайвого), і ніщо не може йти проти неї, а issues — це публічний список пропозицій.

## <a name="license"></a>Ліцензія
AGPL-3.0-or-later (GNU Affero General Public License, версія 3 або будь-яка пізніша). Див. [LICENSE](../LICENSE). Версії до 0.2.2 включно випущено під GPL-3.0-or-later, і вони залишаються під нею.

<p align="right"><a href="#readme-top">↑ Нагору</a></p>
