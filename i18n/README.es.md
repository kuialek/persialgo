<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude olvida. PersiAlgo le da una libreta.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Needs a native check](https://img.shields.io/badge/translation-needs_native_check-e3a008)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · **Español** · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!NOTE]
> 🔍 **Necesita revisión de un hablante nativo.** Ningún hablante nativo ha revisado todavía esta traducción. Si algo suena raro, abre un issue o un pull request.
>
> Traducido del README en inglés con ayuda de IA. Los botones y mensajes en pantalla se dejan en inglés, tal como los verás. La versión en inglés es la de referencia y puede estar más actualizada. Traducido para PersiAlgo 0.2.3.

Las conversaciones largas con Claude se vuelven lentas y confusas, y una conversación nueva empieza de cero. PersiAlgo lleva una libreta breve para cada proyecto, en una carpeta de tu computadora: en qué estás trabajando, qué decidiste, qué sigue. Cada conversación nueva empieza leyéndola. Así puedes empezar de nuevo tantas veces como quieras, y nunca tienes que volver a explicarlo todo.

Todo en PersiAlgo sigue una regla: **no perder nada que importe, no cargar nada que no.** Cada palabra que Claude lee cuesta tiempo y tokens, y también cada minuto que pasas explicando cosas otra vez. PersiAlgo mantiene tu trabajo continuo de una conversación a la siguiente, y sincronizado cuando hay varias abiertas a la vez, mientras Claude lee lo menos posible. ([Lo que te ahorra](#what-it-saves-you))

También detecta lo que sale mal y propone formas de mejorarse a sí mismo. Nada cambia sin tu sí.

> [!NOTE]
> Versión 0.2, todavía en pruebas. Habrá cambios.

**¿Por dónde quieres empezar?**
- 👀 [Solo tengo curiosidad: ¿qué es esto?](#what-it-does)
- ⏱️ [Quiero probarlo (unos 5 minutos)](#try-it-in-5-minutes)
- 🗂️ [Lo uso en mis proyectos](#everyday-use)
- 🍴 [Quiero mi propia versión de PersiAlgo](#make-it-yours)
- 🛠️ [Soy desarrollador](#for-developers)

---

## <a name="what-it-does"></a>Qué hace

<table>
<tr>
<th width="50%">Sin PersiAlgo</th>
<th width="50%">Con PersiAlgo</th>
</tr>
<tr>
<td valign="top">Trabajas con Claude en algo durante una hora. La conversación se alarga, Claude empieza a perder el hilo y cada respuesta cuesta más, porque Claude vuelve a leer toda la conversación cada vez. Empiezas una conversación nueva y Claude no tiene idea de lo que estabas haciendo.</td>
<td valign="top">Mientras trabajas, Claude mantiene un resumen de una página sobre cómo van las cosas, más un diario de decisiones. Cuando termina una tarea, Claude dice <b>"↻ Good reset point"</b>. Empiezas una conversación nueva y Claude retoma donde lo dejaste, porque parte de la libreta y no de la conversación anterior.</td>
</tr>
</table>

### <a name="how-it-works"></a>Cómo funciona

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 Conversas con Claude"] --> B["📓 Claude mantiene la libreta<br/>al día mientras avanzas"]
    B --> C{"¿Tarea terminada, o la<br/>conversación se alarga?"}
    C -- "todavía no" --> A
    C -- "sí" --> D["↻ Good reset point:<br/>escribes /clear"]
    D --> E["✨ Una conversación nueva lee<br/>la libreta y tus últimos<br/>tres intercambios"]
    E --> A
```

### <a name="what-it-saves-you"></a>Lo que te ahorra
- **Volver a explicar.** Una conversación nueva parte de la libreta, así que no repites la historia del proyecto, y Claude no gasta sus primeras respuestas averiguando en qué punto están las cosas.
- **Conversaciones infladas.** Claude vuelve a leer toda la conversación antes de cada respuesta, así que una larga cuesta más cada vez y se enreda. PersiAlgo te avisa cuándo empezar de nuevo, y no se pierde nada importante al hacerlo.
- **Lo que la compactación tira.** Cuando una conversación se llena, Claude Code la compacta: escribe su propio resumen de lo anterior, y pueden perderse detalles que necesitabas. Con PersiAlgo empiezas de nuevo en un buen momento, y lo que pasa a la siguiente se escribió a propósito, donde puedes leerlo y corregirlo. Si aun así hay compactación, Claude vuelve a leer la libreta con tu siguiente mensaje.
- **Leer de más.** Claude empieza con unos pocos archivos pequeños y abre algo más solo cuando tu pregunta lo necesita. Busca en el diario en vez de leerlo entero.
- **Conversaciones desfasadas.** Varias conversaciones abiertas en un mismo proyecto comparten una libreta, se turnan para actualizarla y ven el trabajo más reciente de las demás, así que todas están en sintonía.

Sopesa ambos lados: vale la pena gastar unos pocos tokens si te ahorran volver a explicar algo, y no se carga nada «por si acaso».

### <a name="how-is-this-different-from-claudes-own-memory"></a>¿En qué se diferencia de la memoria propia de Claude?

Claude ya recuerda algunas cosas. PersiAlgo hace otro trabajo y funciona junto a lo demás. No necesitas desactivar nada.

|  | Memoria de la app de Claude (Chat) | Memoria propia de Claude Code | PersiAlgo |
|---|---|---|---|
| **Pensada para** | Conversar en la app de Claude | Claude Code, en todos tus proyectos | Claude Code, un proyecto a la vez |
| **Qué guarda** | Temas sobre ti: tu rol, tus preferencias, tu trabajo en curso | Reglas que escribes para Claude (CLAUDE.md), y notas que Claude guarda sobre ti y tus proyectos | En qué punto está este proyecto ahora mismo, las decisiones y su porqué, lo que salió mal, y un diario palabra por palabra de cada intercambio |
| **Dónde se guarda** | En tu cuenta de Claude | CLAUDE.md está en tu proyecto. Las notas propias de Claude están en una carpeta oculta de tu carpeta personal | Una carpeta `persi` dentro de tu proyecto, junto a tu trabajo |
| **Una conversación nueva empieza con** | Lo que recuerda de ti | Tus reglas y las notas de Claude | El estado actual del proyecto, más tus últimos tres intercambios |
| **Te avisa cuándo empezar de nuevo** | ❌ No | ❌ No | ✅ Sí |
| **Se mejora a sí misma** | ❌ No | ❌ No | ✅ Propone cambios para sí misma, y tú apruebas cada uno |

En resumen: la memoria de Claude trata sobre **ti**. PersiAlgo trata sobre **el proyecto**: dónde está hoy, qué se decidió y qué viene después.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>¿Y en qué se diferencia de otras herramientas de memoria?

Se han inventado muchas formas de dar memoria a los asistentes de IA. La mayoría encaja en uno de cuatro tipos.

<details>
<summary><b>Comparar los cuatro tipos</b></summary>

| Tipo | Ejemplos | Cómo funciona | Comparado con PersiAlgo |
|---|---|---|---|
| **Archivos de reglas que escribes tú** | CLAUDE.md, AGENTS.md, reglas de Cursor | Un archivo de texto con instrucciones que el asistente lee al empezar | Ideal para reglas duraderas como "responde siempre en inglés británico". No lleva la cuenta de cómo va tu trabajo, a menos que tú mismo lo reescribas. PersiAlgo añade una línea a CLAUDE.md y guarda la parte cambiante en `persi` |
| **Archivos de libreta que le pides actualizar** | Memory Bank de Cline | Un puñado de archivos de texto. Dices "update memory bank" cuando quieres refrescarlos | El pariente más cercano de PersiAlgo: archivos simples que puedes leer. La diferencia: PersiAlgo actualiza su libreta sobre la marcha sin que se lo pidas, lleva el diario por sí solo y te avisa cuándo empezar de nuevo |
| **Notas que el asistente guarda por su cuenta** | La memoria automática de Claude Code | El asistente decide qué guardar, en una carpeta oculta fuera de tu proyecto | Cero mantenimiento, pero fuera de la vista. La libreta de PersiAlgo está en el proyecto, donde puedes verla, editarla y llevártela |
| **Bases de datos de memoria** | El plugin claude-mem. Para desarrolladores que crean apps: Mem0, Zep, Letta | Captura lo que pasa en una base de datos y recupera las partes relevantes más tarde | Potente y automático, pero no puedes simplemente abrirlo y corregir una línea, y algunos necesitan software extra funcionando en segundo plano. PersiAlgo son archivos de texto simple y nada más |

</details>

Lo que distingue a PersiAlgo es la combinación: una libreta que puedes leer, que se mantiene al día por ti, que carga solo lo relevante, te avisa cuándo empezar de nuevo y mejora con tu aprobación.

**¿Puedo usarlo con los demás?** Archivos de reglas y la memoria propia de Claude: sí, PersiAlgo está hecho para convivir con ellos. Le indica a Claude que guarde las notas del proyecto en `persi` y los datos sobre ti en la memoria propia de Claude, así nada se guarda dos veces. Otro plugin de memoria es posible, pero entonces dos sistemas cargan notas al inicio de cada conversación, lo que significa más lectura para Claude y quizá la misma nota en dos lugares. Prueba uno a la vez. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>¿Es seguro? ¿Cuánto cuesta?
- 🔒 **Tu libreta se queda en tu computadora.** Son archivos de texto simple en la carpeta de tu proyecto. Ábrelos, léelos, edítalos.
- 📵 **PersiAlgo nunca envía nada a ningún sitio por su cuenta.** Lo único que puede salir de tu computadora es una idea de mejora que decidas compartir. Primero ves el texto exacto, y nada sale sin tu sí.
- 🆓 **Es gratis y de código abierto** (licencia AGPL). Necesitas Claude Code, que viene con los planes de pago de Claude (Pro o superior). El plan gratuito no lo incluye.
- 🪶 **Es ligero.** Al inicio de cada conversación, Claude lee como máximo 10.000 caracteres de la libreta, unas tres páginas. Llevar el diario no cuesta nada, porque PersiAlgo lo escribe sin pedírselo a Claude.
- ↩️ **Es fácil de deshacer.** Borra la carpeta `persi` y el proyecto vuelve a la normalidad.

<p align="right"><a href="#readme-top">↑ Volver arriba</a></p>

---

## <a name="try-it-in-5-minutes"></a>Pruébalo en 5 minutos

### <a name="what-you-need"></a>Qué necesitas
- La **app de escritorio de Claude** para Mac o Windows ([descarga](https://claude.com/download)), con tu sesión iniciada.
- Un **plan de pago de Claude** (Pro o superior). Claude Code no forma parte del plan gratuito.
- La pestaña **Code** de esa app. Eso es Claude Code: la parte de Claude que trabaja con los archivos de una carpeta de tu computadora.

> [!NOTE]
> **Solo Claude Code.** PersiAlgo es un plugin de Claude Code, así que funciona en la pestaña Code de la app de escritorio de Claude y en Claude Code en una terminal. No funciona en el Chat de la app ni en claude.ai, que no ejecutan plugins de Claude Code.

### <a name="1-install-it-once"></a>1. Instálalo (una vez)
1. En la pestaña Code, haz clic en **+** junto al cuadro de mensaje y luego en **Plugins**.
2. Elige **Add marketplace** y escribe `kuialek/persialgo`. (Un marketplace es una lista de plugins; este contiene PersiAlgo.)
3. Instala el plugin **persialgo**.

> [!IMPORTANT]
> **Instálalo para ti.** Pulsa **Install** directamente, o elige **Install for me** en su menú, para que PersiAlgo esté en todos tus proyectos. Las otras dos opciones, **Install for project (shared)** e **Install for project (personal)**, ponen PersiAlgo en una sola carpeta, y la barra para activarlo no aparece en ningún otro sitio.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

Puedes saltarte el otro plugin, **appbuildalgo**, por ahora ([qué es](#add-on-appbuildalgo)).

<details><summary>¿Usas Claude Code en una terminal?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. Crea un proyecto de práctica
Un proyecto es solo una carpeta. Crea una carpeta vacía, por ejemplo `trip-planner` en tus Documentos. Luego inicia una sesión nueva en la pestaña Code: haz clic en el selector de carpeta del proyecto, junto al selector de entorno, y elige tu carpeta. (Elígela ahí, en la app. Escribir la ruta de una carpeta en una terminal no la abre.) Elige `trip-planner` en sí, no Documentos: [por qué importa](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>3. Activa PersiAlgo
Una barra sobre el cuadro de mensaje dice **PersiAlgo isn't on in this project**. Pulsa **Turn on**.

> [!TIP]
> **Si no pasa nada:** escribe `/persialgo:init` y pulsa Enter. (Esto ocurría en la versión 0.2.0 y está corregido en la 0.2.1.)

Claude pregunta si quieres la edición **Lite** u **Obsidian**. Di Lite ([¿cuál es la diferencia?](#lite-or-obsidian)). Luego hace hasta tres preguntas cortas: de qué trata el proyecto, qué estás haciendo ahora y cualquier cosa que nunca deba hacer. Con una frase por respuesta basta.

### <a name="4-watch-it-remember"></a>4. Mira cómo recuerda
1. Cuéntale algo a Claude, por ejemplo: *"Estoy planeando cuatro días en Lisboa en mayo. Presupuesto: 800 €. No me gustan los museos."* Conversa sobre ello un rato.
2. Escribe `/clear` y pulsa Enter. Esto empieza una conversación nueva: la anterior desaparece de la vista de Claude.
3. Pregunta: *"¿Dónde nos quedamos?"*

Claude responde a partir de la libreta: Lisboa, mayo, 800 €, sin museos. Eso es PersiAlgo funcionando. 🎉

### <a name="what-youll-see"></a>Lo que verás

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| Dónde | Qué dice | Qué significa |
|---|---|---|
| Sobre el cuadro de mensaje | **PersiAlgo isn't on in this project** con dos botones, **Turn on** y **Not in this project** | PersiAlgo está instalado pero aún no está activado en esta carpeta |
| Sobre el cuadro de mensaje, antes de tu primer mensaje | **PersiAlgo · 2 recent conversations here. Load at start:** con **Standard**, **All recent** y **None** | Tienes otras conversaciones en este proyecto. Standard carga una lista breve de ellas (y, después de `/clear`, el final de la que borraste); All recent carga sus intercambios más recientes; None no carga nada. Si lo ignoras, se aplica Standard |
| Bajo el cuadro de mensaje | **PersiAlgo on · 3 since reset · 18% full** | Está activado. El primer número cuenta tus intercambios desde la última vez que empezaste de nuevo; el segundo dice qué tan llena está esta conversación |
| Al final de una respuesta | **↻ Good reset point: type /clear.** | Un buen momento para empezar una conversación nueva |
| Al final de una respuesta | **PersiAlgo proposal: … Approve?** | Claude tiene una idea para mejorar el propio PersiAlgo. Di sí o no |
| En la carpeta de tu proyecto | Una carpeta **persi** nueva | La libreta ([qué contiene](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ Volver arriba</a></p>

---

## <a name="everyday-use"></a>Uso diario

### <a name="the-rhythm"></a>El ritmo
1. **Abre la carpeta de tu proyecto** en la pestaña Code y conversa como siempre.
2. **Cuando Claude diga ↻ Good reset point, escribe `/clear`.** Claude lo dice cuando termina una tarea, cuando cambias de tema o cuando la conversación se ha alargado (PersiAlgo se lo recuerda tras 12 intercambios, o cuando la conversación está a la mitad de su capacidad). No se pierde nada importante.
3. **Vuelve cuando quieras,** mañana o el mes que viene, y pregunta *"¿Dónde nos quedamos?"*

Ten una carpeta por proyecto. Cada una tiene su propia libreta.

### <a name="open-the-projects-own-folder"></a>Abre la carpeta propia del proyecto
PersiAlgo trabaja en la carpeta con la que se abrió tu sesión, y guarda la libreta (`persi`) justo dentro de ella. Así que abre siempre la carpeta propia del proyecto, por ejemplo `~/Documents/trip-planner`:

```
~/Documents/              ✗ no la carpeta de arriba
└── trip-planner/         ✓ abre esta
    ├── persi/            ← aquí vive la libreta
    └── photos/           ✗ no una carpeta de dentro
```

- **No la carpeta de arriba** (`~/Documents`). PersiAlgo llevaría una sola libreta para todo lo que hay en Documentos, mezclando tus proyectos, y no vería la libreta que hay dentro de `trip-planner`.
- **No una carpeta de dentro** (`~/Documents/trip-planner/photos`). PersiAlgo busca la libreta en `photos`, no la encuentra y ofrece activarse ahí, lo que crearía una segunda libreta. Si ves **PersiAlgo isn't on in this project** en una carpeta donde sabes que está activado, probablemente abriste la carpeta equivocada.

Puedes tener varias conversaciones abiertas en un mismo proyecto a la vez. Cada una lleva su propio diario y su propio conteo, y comparten la libreta: se turnan para cambiar `state.md`, y a Claude se le avisa cuando otra conversación lo cambió.

### <a name="commands"></a>Comandos
No tienes que memorizarlos. Salvo `/clear` y `/persialgo:scout`, también puedes pedirlo con tus propias palabras, como *"activa PersiAlgo aquí"* o *"envía esa idea al proyecto PersiAlgo"*.

| Escribe esto | Qué hace | Cuándo usarlo | Quién puede iniciarlo |
|---|---|---|---|
| Botón **Turn on**, o `/persialgo:init` | Crea la libreta `persi` en esta carpeta y hace algunas preguntas para llenarla | Una vez por proyecto | Tú, o Claude cuando se lo pides |
| Botón **Not in this project** | Oculta para siempre la barra para activarlo en esta carpeta | Para carpetas que no necesitan libreta. Más adelante aún puedes escribir `/persialgo:init` ahí | Tú |
| `/clear` | Empieza una conversación nueva. La libreta se queda | Cuando Claude dice ↻ Good reset point, o cuando pasas a otra cosa | **Solo tú** |
| `/persialgo:improve` | Convierte lo que salió mal en sugerencias para mejorar PersiAlgo, o aplica una que aprobaste | Después de decir sí a una **PersiAlgo proposal**, o de vez en cuando para revisar lo que salió mal | Tú, o Claude cuando dices que sí |
| `/persialgo:share` | Envía una idea de mejora al proyecto PersiAlgo en GitHub, tras una revisión de privacidad y tu sí ([detalles](#2-share-ideas-back)) | Cuando quieras que el PersiAlgo de todos mejore también | Tú, o Claude cuando dices que sí |
| `/persialgo:scout` | Busca en la web novedades en herramientas de IA y habla contigo de cómo PersiAlgo podría aprovecharlas. Solo sugiere; nunca cambia nada | De vez en cuando, digamos una vez al mes | **Solo tú**: escríbelo tú mismo |
| `/appbuildalgo:build` *qué construir* | Construye una función paso a paso, con comprobaciones en el camino ([complemento](#add-on-appbuildalgo)) | Trabajos de construcción más grandes, si instalaste el complemento | Tú, o Claude cuando se lo pides |

### <a name="whats-in-the-persi-folder"></a>Qué hay en la carpeta persi
| Archivo | Qué es | ¿Puedes editarlo? |
|---|---|---|
| `state.md` | Una página: de qué trata el proyecto, qué está pasando ahora, qué sigue, preguntas abiertas, cosas que evitar. Claude la actualiza a medida que avanza el trabajo | Sí. Si algo está mal, corrígelo, o díselo a Claude |
| `CONTEXT-MAP.md` | Señales para Claude: "cuando hablemos de X, mira Y". Claude abre un archivo solo cuando su señal coincide, así no lo lee todo cada vez | Sí. O di *"añade una señal: cuando hablemos del presupuesto, mira budget.md"* |
| `decisions.md` | Un diario de decisiones y de por qué se tomaron. Solo se le añaden líneas | Añade si quieres; no reescribas líneas antiguas |
| `friction-log.md` | Cosas que salieron mal, como que Claude malinterprete o rehaga trabajo. PersiAlgo aprende de ello | Añade si quieres |
| `thread.md` | Los tres intercambios más recientes de tus conversaciones aquí, escritos automáticamente | Déjalo: lo escribe PersiAlgo |
| `log/` | Un diario palabra por palabra de cada intercambio, un archivo por conversación y día | Déjalo: lo escribe PersiAlgo |
| `settings.json` | Cuánto carga PersiAlgo al inicio de cada conversación (`limits`, en caracteres, de 500 a 30.000), y qué carga de tus otras conversaciones (`recentAtStart`: `auto`, `all` o `none`). Límites más altos cuestan más tokens en cada conversación | Sí. Los proyectos empezados antes de la 0.2.2 no lo tienen: cópialo de la plantilla, o pídeselo a Claude |
| `PRIVATE.md` | Opcional. Si existe, PersiAlgo nunca ofrece compartir nada de este proyecto | Créalo o bórralo |
| `OBSIDIAN.md` | Opcional. Activa la edición Obsidian | Créalo o bórralo |

### <a name="lite-or-obsidian"></a>¿Lite u Obsidian?
- **Lite** (la predeterminada): archivos de texto simple. Se abren en cualquier app, y GitHub los muestra bien.
- **Obsidian**: los mismos archivos, más un mapa mental de tus señales (`persi/map.canvas`) para la app de notas [Obsidian](https://obsidian.md). PersiAlgo lo redibuja después de cada respuesta. Para cambiar, añade o borra `persi/OBSIDIAN.md`.

Ambas ediciones usan la misma libreta, así que cada mejora ayuda a las dos.

### <a name="private-projects"></a>Proyectos privados
- PersiAlgo en sí nunca envía tu libreta a ningún sitio.
- Si tu proyecto está en git y lo subes a algún sitio, `state.md`, `decisions.md` y las demás páginas de la libreta van con él, porque forman parte del proyecto. El diario palabra por palabra (`log/`, `thread.md`) se queda en tu computadora de forma predeterminada.
- ¿No quieres que te pregunten nunca por compartir algo de un proyecto? Responde **Never from this project** cuando te pregunten, o crea `persi/PRIVATE.md`.

### <a name="add-on-appbuildalgo"></a>Complemento: appBuildAlgo
Para crear apps o código. Describes lo que quieres, y cuatro ayudantes se turnan:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 Crítico<br/>revisa el plan,<br/>te pregunta lo que no esté claro"] --> B["🔨 Constructor<br/>lo construye"]
    B --> V["🧪 Verificador<br/>lo prueba"]
    V -- "falla (hasta 3 rondas)" --> B
    V -- "pasa" --> D["📝 Documentador<br/>escribe lo que se hizo"]
```

Antes de pasos arriesgados te pregunta, usando una lista que controlas en `persi/APPROVALS.md`. Necesita PersiAlgo activado en el proyecto. Instala **appbuildalgo** desde el mismo marketplace, luego escribe `/appbuildalgo:build` y di qué quieres construir.

### <a name="turning-it-off"></a>Desactivarlo
- **En un proyecto:** borra o renombra la carpeta `persi`. PersiAlgo también añadió una línea a `CLAUDE.md` que apunta a la libreta; puedes borrar esa línea también.
- **En todas partes:** haz clic en **+** → **Plugins** → **Manage plugins**, busca persialgo y quítalo. La app pregunta **Remove plugin?** antes de desinstalar nada. Quitar el marketplace **persialgo** hace lo mismo en un paso, porque quitar un marketplace también desinstala sus plugins. En una terminal: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>Si algo no va bien
- **Turn on no hizo nada:** escribe `/persialgo:init` y pulsa Enter. Actualizar PersiAlgo a la 0.2.1 o posterior arregla el botón.
- **No aparece la línea "PersiAlgo on" bajo el cuadro de mensaje:** solo se muestra en carpetas donde PersiAlgo está activado. Escribe `/clear` y vuelve a mirar después de la siguiente respuesta de Claude.
- **PersiAlgo no aparece en mis otros proyectos:** probablemente se instaló solo para un proyecto. Quítalo y vuelve a instalarlo con **Install** o **Install for me**.
- **Claude parece haber olvidado algo:** pregunta *"¿Qué dice persi/state.md?"* Si Claude responde sin abrir el archivo, PersiAlgo funciona y la página simplemente está desactualizada. Di *"actualiza state.md con dónde estamos"*.
- **¿Sigues atascado?** Pregúntale a Claude *"¿Está PersiAlgo cargado en esta conversación?"* Puede ver si llegó la libreta de PersiAlgo.

<p align="right"><a href="#readme-top">↑ Volver arriba</a></p>

---

## <a name="make-it-yours"></a>Hazlo tuyo

Hay tres pasos, y puedes detenerte en cualquiera.

### <a name="1-shape-it-as-you-go-no-setup"></a>1. Dale forma sobre la marcha (sin configurar nada)
- **Responde a las propuestas.** Cada **PersiAlgo proposal: … Approve?** viene de algo que te salió mal. Si dices que sí, Claude ejecuta `/persialgo:improve`. El PersiAlgo instalado se reemplaza en cada actualización, así que no puede cambiarse a sí mismo. En su lugar, Claude ofrece enviar la idea al proyecto (paso 2). Una vez que tengas tu propia copia (paso 3), un sí cambia tu copia directamente.
- **Añade señales** a `CONTEXT-MAP.md` para los archivos a los que vuelves una y otra vez.
- **Ejecuta `/persialgo:scout`** de vez en cuando para enterarte de novedades en herramientas de IA que podrían ayudar.

### <a name="2-share-ideas-back"></a>2. Comparte ideas de vuelta
Cuando apruebas una propuesta, PersiAlgo puede enviarla al proyecto como una idea pública (un "issue" de GitHub) que cualquiera puede leer. Así cada copia ayuda a mejorar PersiAlgo.
- Claude pregunta primero y te muestra el texto exacto antes de que salga nada. Cada sí cubre una idea.
- El texto describe el problema solo en términos generales. Una revisión integrada detecta rutas de archivos, nombres de proyectos y de personas, direcciones de correo, enlaces y claves, y los quita antes de preguntarte.
- Lo envías tú: Claude te da un enlace a una página de GitHub ya rellenada, y nada se envía hasta que pulses **Submit**. Necesitas una cuenta gratuita de GitHub. (Si usas la herramienta de línea de comandos de GitHub, Claude puede enviarlo por ti tras tu sí.)

### <a name="3-get-your-own-copy"></a>3. Ten tu propia copia
Tener tu propia copia significa que un sí a una propuesta cambia tu PersiAlgo al instante, tú decides qué entra, y puedes compartir tu versión con otros.

**Por qué una copia en tu computadora y no solo en GitHub:** cuando instalas un plugin, la app guarda su propia copia y la reemplaza en cada actualización, así que PersiAlgo no puede cambiar esa copia. Para mejorarse a sí mismo, PersiAlgo necesita una copia que la app cargue directamente desde una carpeta tuya. Tu fork en GitHub es donde esa copia se respalda y se comparte.

> [!NOTE]
> **La licencia en palabras sencillas:** puedes usar PersiAlgo, cambiarlo y compartirlo. Si compartes una versión modificada, compártela bajo la misma licencia (AGPL-3.0-or-later), con su código fuente. Si ejecutas una versión modificada para otras personas a través de una red, por ejemplo dentro de un servicio en línea, ofréceles también su código fuente.

**Necesitarás** una cuenta gratuita de GitHub.

1. **Haz tu copia en GitHub.** Abre [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) y pulsa **Fork**. Ahora tienes `github.com/YOUR-NAME/persialgo`.
2. **Deja que Claude la configure.** Abre la pestaña Code en cualquier carpeta y di:
   > *Hice un fork de PersiAlgo en github.com/YOUR-NAME/persialgo. Descárgalo en una carpeta llamada persialgo en mi carpeta personal, y configura las cosas para que la app de Claude cargue mi copia en lugar de la instalada. Explícame cada paso antes de hacerlo.*

   Claude descargará tu copia y enlazará su carpeta de plugin en `~/.claude/skills/`, donde la app recoge los plugins personales en cada sesión nueva. También desinstalará el PersiAlgo instalado: mientras ese esté instalado, tiene prioridad y tu copia se ignora. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **Comprueba que funcionó.** Empieza una conversación nueva y pregunta *"¿Qué copia de PersiAlgo está cargada?"* Claude puede ver la carpeta desde la que se carga. Los cambios en tu copia se aplican desde tu siguiente conversación nueva.

**A partir de ahí:**
- Cuando dices sí a una propuesta, Claude cambia tu copia y lo guarda como un paso que puedes deshacer. Tu siguiente conversación usa la versión nueva.
- Para guardar tus cambios en GitHub, di *"sube mis cambios de PersiAlgo a mi fork"*.
- Para ofrecer un cambio al proyecto original, di *"abre un pull request para ese cambio"*. Se aplican las mismas reglas de privacidad que al compartir.
- Para traer lo último del original, di *"trae los últimos cambios de kuialek/persialgo y dime qué cambió"*.

<details>
<summary><b>Compartir tu versión con otros</b></summary>

Añaden `YOUR-NAME/persialgo` como marketplace e instalan **persialgo** desde ahí, igual que en [Instalarlo](#1-install-it-once). En una terminal es una sola línea: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

Si ya tienen PersiAlgo, primero quitan el marketplace **persialgo**, como en [Desactivarlo](#turning-it-off) (o `/plugin marketplace remove persialgo` en una terminal). Tu marketplace tiene el mismo nombre que el original, y Claude Code no añade un segundo marketplace con un nombre ya ocupado. Quitarlo desinstala PersiAlgo, pero sus proyectos conservan sus carpetas `persi`, así que sus notas se quedan. Para volver al original más tarde, hacen lo mismo con `kuialek/persialgo`.

Cada cambio necesita un número de versión nuevo, o quienes instalaron tu versión no lo recibirán. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ Volver arriba</a></p>

---

## <a name="for-developers"></a>Para desarrolladores

### <a name="layout"></a>Estructura
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
Cómo funciona, y la estrella polar con la que se juzga cada cambio: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). Lo que se le dice a Claude en cada turno: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). Reglas que la automejora nunca puede tocar: [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>Ejecutar desde un clon
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` es una opción de terminal para una sola sesión. En la app de escritorio, enlaza la carpeta del plugin en `~/.claude/skills/`: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. Se carga como `persialgo@skills-dir` en cada sesión nueva, tanto en la app como en la terminal. En ambos casos, desinstala antes la copia del marketplace: un plugin instalado con el mismo nombre tiene prioridad, y la otra copia se omite. En un clon, `/persialgo:improve` convierte las propuestas aprobadas en commits con una entrada en el CHANGELOG y un aumento de versión de parche.

### <a name="tests"></a>Pruebas
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>Publicar versiones
`plugin.json` fija una versión, que ancla las copias instaladas a ella: un cambio llega a los usuarios solo cuando sube la versión. Los marketplaces de terceros no se actualizan solos de forma predeterminada, así que los usuarios lo actualizan ellos mismos (en la pantalla Plugins de la app, o con `claude plugin update persialgo@persialgo`), y luego ejecutan `/reload-plugins` o reinician.

### <a name="project-memory-layout"></a>Estructura de la memoria del proyecto
<details>
<summary>Qué hace cada archivo de <code>persi/</code>, y cuáles ignora git</summary>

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

### <a name="troubleshooting-technical"></a>Solución de problemas (técnica)
- Desde la v0.2, PersiAlgo funciona dentro de Claude Code como un mod y no necesita Node.js, así que un error "node not found" no puede venir de él.
- En una sesión de terminal, `/context` después de `/clear` muestra lo pequeña que es la memoria recargada, y `claude --debug` registra cualquier hook de PersiAlgo que haya fallado.

### <a name="translations"></a>Traducciones
El README en inglés es la referencia. Las traducciones de [`i18n/`](./) siguen sus secciones una por una, y mantienen los comandos, nombres de archivo y enlaces exactamente como están allí. Pueden ir por detrás: cuando no coincidan, vale el inglés. ¿Encontraste un error en tu idioma? Abre un issue o un pull request.

Cómo va cada traducción, y cómo revisarla o actualizarla: [i18n/README.md](README.md).

### <a name="contributing"></a>Contribuir
Consulta [CONTRIBUTING.md](../CONTRIBUTING.md). Las contribuciones entran bajo la misma licencia, cada pull request indica qué fricción corrige, el comportamiento nuevo se juzga según la estrella polar (no perder nada que importe, no cargar nada que no), y nada puede ir en su contra, y los issues son la lista pública de propuestas.

## <a name="license"></a>Licencia
AGPL-3.0-or-later (GNU Affero General Public License, versión 3 o cualquier versión posterior). Consulta [LICENSE](../LICENSE). Las versiones hasta la 0.2.2 se publicaron bajo GPL-3.0-or-later, y siguen bajo ella.

<p align="right"><a href="#readme-top">↑ Volver arriba</a></p>
