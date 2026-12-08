<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude oublie. PersiAlgo lui donne un carnet.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Needs a native check](https://img.shields.io/badge/translation-needs_native_check-e3a008)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · **Français** · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!NOTE]
> 🔍 **À faire relire par un locuteur natif.** Aucun locuteur natif n'a encore relu cette traduction. Si quelque chose sonne faux, ouvrez une issue ou une pull request.
>
> Traduit du README anglais avec l'aide d'une IA. Les boutons et messages à l'écran restent en anglais, tels que vous les verrez. La version anglaise fait foi et peut être plus récente. Traduit pour PersiAlgo 0.2.3.

Les longues conversations avec Claude deviennent lentes et confuses, et une nouvelle conversation repart de zéro. PersiAlgo tient un petit carnet pour chaque projet, dans un dossier de votre ordinateur : ce sur quoi vous travaillez, ce que vous avez décidé, ce qui vient ensuite. Chaque nouvelle conversation commence par le lire. Vous pouvez donc repartir de zéro aussi souvent que vous le voulez, sans jamais avoir à tout réexpliquer.

Tout dans PersiAlgo suit une règle : **ne rien perdre de ce qui compte, ne rien charger de ce qui ne compte pas.** Chaque mot que Claude lit coûte du temps et des tokens, tout comme chaque minute que vous passez à réexpliquer. PersiAlgo garde votre travail continu d'une conversation à l'autre, et synchronisé quand plusieurs sont ouvertes en même temps, tandis que Claude lit le moins possible. ([Ce qu'il vous épargne](#what-it-saves-you))

Il remarque aussi ce qui se passe mal et propose des façons de s'améliorer. Rien ne change sans votre accord.

> [!NOTE]
> Version 0.2, encore en test. Attendez-vous à des changements.

**Par où voulez-vous commencer ?**
- 👀 [Simple curiosité : qu'est-ce que c'est ?](#what-it-does)
- ⏱️ [Je veux l'essayer (environ 5 minutes)](#try-it-in-5-minutes)
- 🗂️ [Je l'utilise sur mes projets](#everyday-use)
- 🍴 [Je veux ma propre version de PersiAlgo](#make-it-yours)
- 🛠️ [Je suis développeur](#for-developers)

---

## <a name="what-it-does"></a>Ce qu'il fait

<table>
<tr>
<th width="50%">Sans PersiAlgo</th>
<th width="50%">Avec PersiAlgo</th>
</tr>
<tr>
<td valign="top">Vous travaillez sur quelque chose avec Claude pendant une heure. La conversation s'allonge, Claude commence à perdre le fil, et chaque réponse coûte plus cher, car Claude relit toute la conversation à chaque fois. Vous démarrez une nouvelle conversation, et Claude n'a aucune idée de ce que vous faisiez.</td>
<td valign="top">Pendant que vous travaillez, Claude tient un résumé d'une page de l'état des choses, plus un journal des décisions. Quand une tâche est terminée, Claude dit <b>"↻ Good reset point"</b>. Vous démarrez une nouvelle conversation, et Claude reprend là où vous vous étiez arrêté, parce qu'il part du carnet et non de l'ancienne conversation.</td>
</tr>
</table>

### <a name="how-it-works"></a>Comment ça marche

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 Vous discutez avec Claude"] --> B["📓 Claude tient le carnet<br/>à jour au fil du travail"]
    B --> C{"Tâche terminée, ou<br/>conversation trop longue ?"}
    C -- "pas encore" --> A
    C -- "oui" --> D["↻ Good reset point :<br/>vous tapez /clear"]
    D --> E["✨ Une nouvelle conversation lit<br/>le carnet et vos trois<br/>derniers échanges"]
    E --> A
```

### <a name="what-it-saves-you"></a>Ce qu'il vous épargne
- **Réexpliquer.** Une nouvelle conversation part du carnet : vous ne racontez pas le projet à nouveau, et Claude ne passe pas ses premières réponses à comprendre où en sont les choses.
- **Les conversations qui gonflent.** Claude relit toute la conversation avant chaque réponse : une longue conversation coûte donc plus cher à chaque fois et devient confuse. PersiAlgo vous dit quand repartir de zéro, et rien d'important n'est perdu quand vous le faites.
- **Ce que le compactage jette.** Quand une conversation est pleine, Claude Code la compacte : il écrit son propre résumé de ce qui précède, et des détails dont vous aviez besoin peuvent disparaître. Avec PersiAlgo, vous repartez de zéro au bon moment, et ce qui est conservé a été écrit exprès, là où vous pouvez le lire et le corriger. Si le compactage a lieu quand même, Claude relit le carnet avec votre message suivant.
- **Lire trop.** Claude part de quelques petits fichiers et n'ouvre le reste que lorsque votre question en a besoin. Il fait des recherches dans le journal au lieu de le lire en entier.
- **Des conversations désynchronisées.** Plusieurs conversations ouvertes sur un même projet partagent un carnet, le mettent à jour à tour de rôle et voient le travail le plus récent des autres : elles restent toutes sur la même longueur d'onde.

Il pèse le pour et le contre : quelques tokens valent la peine s'ils vous évitent de réexpliquer quelque chose, et rien n'est chargé « au cas où ».

### <a name="how-is-this-different-from-claudes-own-memory"></a>En quoi est-ce différent de la mémoire de Claude ?

Claude se souvient déjà de certaines choses. PersiAlgo fait un autre travail, et fonctionne aux côtés des autres. Vous n'avez rien à désactiver.

|  | Mémoire de l'app Claude (Chat) | Mémoire propre de Claude Code | PersiAlgo |
|---|---|---|---|
| **Conçue pour** | Discuter dans l'app Claude | Claude Code, dans tous vos projets | Claude Code, un projet à la fois |
| **Ce qu'elle garde** | Des sujets qui vous concernent : votre rôle, vos préférences, votre travail en cours | Les règles que vous écrivez pour Claude (CLAUDE.md), et les notes que Claude prend sur vous et vos projets | Où en est ce projet en ce moment, les décisions et leurs raisons, ce qui s'est mal passé, et un journal mot pour mot de chaque échange |
| **Où c'est gardé** | Dans votre compte Claude | CLAUDE.md se trouve dans votre projet. Les notes de Claude se trouvent dans un dossier caché de votre dossier personnel | Un dossier `persi` dans votre projet, à côté de votre travail |
| **Une nouvelle conversation commence avec** | Ce qu'elle retient de vous | Vos règles et les notes de Claude | L'état actuel du projet, plus vos trois derniers échanges |
| **Vous dit quand repartir de zéro** | ❌ Non | ❌ Non | ✅ Oui |
| **S'améliore elle-même** | ❌ Non | ❌ Non | ✅ Il propose des changements à lui-même, et vous approuvez chacun d'eux |

En bref : la mémoire de Claude porte sur **vous**. PersiAlgo porte sur **le projet** : où il en est aujourd'hui, ce qui a été décidé et ce qui vient ensuite.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>Et en quoi est-ce différent des autres outils de mémoire ?

On a inventé bien des façons de donner une mémoire aux assistants d'IA. La plupart entrent dans l'une de quatre catégories.

<details>
<summary><b>Comparer les quatre catégories</b></summary>

| Catégorie | Exemples | Comment ça marche | Comparé à PersiAlgo |
|---|---|---|---|
| **Des fichiers de règles que vous écrivez** | CLAUDE.md, AGENTS.md, règles Cursor | Un fichier texte d'instructions que l'assistant lit au démarrage | Parfait pour des règles durables comme "always reply in British English". Il ne suit pas l'avancement de votre travail, à moins que vous ne le réécriviez vous-même. PersiAlgo ajoute une ligne à CLAUDE.md et garde la partie qui change dans `persi` |
| **Des fichiers carnet que vous lui demandez de mettre à jour** | Memory Bank de Cline | Une poignée de fichiers texte. Vous dites "update memory bank" quand vous voulez les rafraîchir | Le plus proche parent de PersiAlgo : des fichiers simples que vous pouvez lire. La différence : PersiAlgo met son carnet à jour au fil de l'eau sans qu'on le lui demande, tient le journal tout seul et vous dit quand repartir de zéro |
| **Des notes que l'assistant prend tout seul** | La mémoire automatique de Claude Code | L'assistant décide quoi garder, dans un dossier caché en dehors de votre projet | Aucun entretien, mais hors de vue. Le carnet de PersiAlgo est dans le projet, où vous pouvez le voir, le modifier et l'emporter |
| **Des bases de données de mémoire** | Le plugin claude-mem. Pour les développeurs qui créent des apps : Mem0, Zep, Letta | Enregistre ce qui se passe dans une base de données et en ressort les morceaux utiles plus tard | Puissant et automatique, mais vous ne pouvez pas simplement l'ouvrir et corriger une ligne, et certains nécessitent un logiciel supplémentaire en arrière-plan. PersiAlgo, ce sont des fichiers texte, rien d'autre |

</details>

Ce qui distingue PersiAlgo, c'est la combinaison : un carnet que vous pouvez lire, tenu à jour pour vous, qui ne charge que ce qui est utile, vous dit quand repartir de zéro et s'améliore avec votre accord.

**Puis-je l'utiliser avec les autres ?** Les fichiers de règles et la mémoire de Claude : oui, PersiAlgo est fait pour cohabiter avec eux. Il dit à Claude de garder les notes du projet dans `persi` et les faits qui vous concernent dans la mémoire de Claude, pour que rien ne soit enregistré deux fois. Un autre plugin de mémoire est possible, mais alors deux systèmes chargent des notes au début de chaque conversation : plus de lecture pour Claude, et peut-être la même note à deux endroits. Essayez-en un à la fois. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>Est-ce sûr ? Combien ça coûte ?
- 🔒 **Votre carnet reste sur votre ordinateur.** Ce sont des fichiers texte dans le dossier de votre projet. Ouvrez-les, lisez-les, modifiez-les.
- 📵 **PersiAlgo n'envoie jamais rien nulle part de lui-même.** La seule chose qui peut quitter votre ordinateur est une idée d'amélioration que vous choisissez de partager. Vous voyez d'abord le texte exact, et rien ne part sans votre accord.
- 🆓 **Il est gratuit et open source** (licence AGPL). Il vous faut Claude Code, inclus dans les forfaits payants de Claude (Pro et au-delà). Le forfait gratuit ne l'inclut pas.
- 🪶 **Il est léger.** Au début de chaque conversation, Claude lit au plus 10 000 caractères de carnet, environ trois pages. Tenir le journal ne coûte rien, car PersiAlgo l'écrit sans le demander à Claude.
- ↩️ **Il est facile à retirer.** Supprimez le dossier `persi` et le projet redevient comme avant.

<p align="right"><a href="#readme-top">↑ Retour en haut</a></p>

---

## <a name="try-it-in-5-minutes"></a>Essayez-le en 5 minutes

### <a name="what-you-need"></a>Ce qu'il vous faut
- L'**app de bureau Claude** pour Mac ou Windows ([télécharger](https://claude.com/download)), connectée à votre compte.
- Un **forfait Claude payant** (Pro ou supérieur). Claude Code ne fait pas partie du forfait gratuit.
- L'onglet **Code** de cette app. C'est Claude Code : la partie de Claude qui travaille avec les fichiers d'un dossier de votre ordinateur.

> [!NOTE]
> **Claude Code uniquement.** PersiAlgo est un plugin Claude Code : il fonctionne dans l'onglet Code de l'app de bureau Claude et dans Claude Code en terminal. Il ne fonctionne pas dans le Chat de l'app ni sur claude.ai, qui n'exécutent pas les plugins Claude Code.

### <a name="1-install-it-once"></a>1. Installez-le (une fois)
1. Dans l'onglet Code, cliquez sur **+** à côté de la zone de message, puis sur **Plugins**.
2. Choisissez **Add marketplace** et tapez `kuialek/persialgo`. (Un marketplace est une liste de plugins ; celle-ci contient PersiAlgo.)
3. Installez le plugin **persialgo**.

> [!IMPORTANT]
> **Installez-le pour vous.** Appuyez directement sur **Install**, ou choisissez **Install for me** dans son menu, pour que PersiAlgo soit présent dans tous vos projets. Les deux autres choix, **Install for project (shared)** et **Install for project (personal)**, ne placent PersiAlgo que dans un seul dossier, et la barre d'activation n'apparaît nulle part ailleurs.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

Vous pouvez ignorer l'autre plugin, **appbuildalgo**, pour l'instant ([ce que c'est](#add-on-appbuildalgo)).

<details><summary>Vous utilisez Claude Code dans un terminal ?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. Créez un projet d'essai
Un projet, c'est juste un dossier. Créez un dossier vide, par exemple `trip-planner` dans vos Documents. Puis démarrez une nouvelle session dans l'onglet Code : cliquez sur le sélecteur de dossier du projet, à côté du sélecteur d'environnement, et choisissez votre dossier. (Choisissez-le là, dans l'app. Taper le chemin d'un dossier dans un terminal ne l'ouvre pas.) Choisissez `trip-planner` lui-même, pas Documents : [pourquoi c'est important](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>3. Activez PersiAlgo
Une barre au-dessus de la zone de message indique **PersiAlgo isn't on in this project**. Appuyez sur **Turn on**.

> [!TIP]
> **Si rien ne se passe :** tapez `/persialgo:init` et appuyez sur Entrée. (Cela arrivait dans la version 0.2.0 et c'est corrigé dans la 0.2.1.)

Claude vous demande si vous voulez l'édition **Lite** ou **Obsidian**. Dites Lite ([quelle différence ?](#lite-or-obsidian)). Il pose ensuite jusqu'à trois courtes questions : ce qu'est le projet, ce que vous faites en ce moment, et ce qu'il ne doit jamais faire. Une phrase pour chacune suffit.

### <a name="4-watch-it-remember"></a>4. Regardez-le se souvenir
1. Dites quelque chose à Claude, par exemple : *"Je prépare quatre jours à Lisbonne en mai. Budget 800 €. Je n'aime pas les musées."* Discutez-en un peu.
2. Tapez `/clear` et appuyez sur Entrée. Cela démarre une nouvelle conversation : l'ancienne disparaît de la vue de Claude.
3. Demandez : *"Où en étions-nous ?"*

Claude répond à partir du carnet : Lisbonne, mai, 800 €, pas de musées. C'est PersiAlgo à l'œuvre. 🎉

### <a name="what-youll-see"></a>Ce que vous verrez

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| Où | Ce qui s'affiche | Ce que ça veut dire |
|---|---|---|
| Au-dessus de la zone de message | **PersiAlgo isn't on in this project** avec deux boutons, **Turn on** et **Not in this project** | PersiAlgo est installé mais pas encore activé dans ce dossier |
| Au-dessus de la zone de message, avant votre premier message | **PersiAlgo · 2 recent conversations here. Load at start:** avec **Standard**, **All recent** et **None** | Vous avez d'autres conversations dans ce projet. Standard en charge une courte liste (et, après `/clear`, la fin de celle que vous avez effacée) ; All recent charge leurs échanges les plus récents ; None ne charge rien. Ignorez-la et Standard s'applique |
| Sous la zone de message | **PersiAlgo on · 3 since reset · 18% full** | Il est activé. Le premier nombre compte vos échanges depuis votre dernier nouveau départ ; le second indique à quel point cette conversation est pleine |
| À la fin d'une réponse | **↻ Good reset point: type /clear.** | Un bon moment pour démarrer une nouvelle conversation |
| À la fin d'une réponse | **PersiAlgo proposal: … Approve?** | Claude a une idée pour améliorer PersiAlgo lui-même. Répondez oui ou non |
| Dans le dossier de votre projet | Un nouveau dossier **persi** | Le carnet ([ce qu'il contient](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ Retour en haut</a></p>

---

## <a name="everyday-use"></a>Au quotidien

### <a name="the-rhythm"></a>Le rythme
1. **Ouvrez le dossier de votre projet** dans l'onglet Code et discutez comme d'habitude.
2. **Quand Claude dit ↻ Good reset point, tapez `/clear`.** Claude le dit quand une tâche est terminée, quand vous changez de sujet, ou quand la conversation s'est allongée (PersiAlgo le lui rappelle après 12 échanges, ou quand la conversation est à moitié pleine). Rien d'important n'est perdu.
3. **Revenez quand vous voulez,** demain ou le mois prochain, et demandez *"Où en étions-nous ?"*

Gardez un dossier par projet. Chacun a son propre carnet.

### <a name="open-the-projects-own-folder"></a>Ouvrez le dossier propre au projet
PersiAlgo travaille dans le dossier avec lequel votre session a été ouverte, et range le carnet (`persi`) juste à l'intérieur. Ouvrez donc toujours le dossier propre au projet, par exemple `~/Documents/trip-planner` :

```
~/Documents/              ✗ pas le dossier au-dessus
└── trip-planner/         ✓ ouvrez celui-ci
    ├── persi/            ← le carnet vit ici
    └── photos/           ✗ pas un dossier à l'intérieur
```

- **Pas le dossier au-dessus** (`~/Documents`). PersiAlgo tiendrait un seul carnet pour tout ce qui est dans Documents, en mélangeant vos projets, et il ne verrait pas le carnet qui se trouve dans `trip-planner`.
- **Pas un dossier à l'intérieur** (`~/Documents/trip-planner/photos`). PersiAlgo cherche le carnet dans `photos`, ne le trouve pas et propose de s'activer là, ce qui créerait un deuxième carnet. Si vous voyez **PersiAlgo isn't on in this project** dans un dossier où vous savez qu'il est activé, vous avez probablement ouvert le mauvais dossier.

Vous pouvez avoir plusieurs conversations ouvertes en même temps dans un projet. Chacune tient son propre journal et son propre compteur, et elles partagent le carnet : elles modifient `state.md` à tour de rôle, et Claude est prévenu quand une autre conversation l'a modifié.

### <a name="commands"></a>Commandes
Inutile de les retenir. Sauf pour `/clear` et `/persialgo:scout`, vous pouvez aussi demander avec vos mots, comme *"active PersiAlgo ici"* ou *"envoie cette idée au projet PersiAlgo"*.

| Tapez ceci | Ce qu'il fait | Quand l'utiliser | Qui peut le lancer |
|---|---|---|---|
| Bouton **Turn on**, ou `/persialgo:init` | Crée le carnet `persi` dans ce dossier et pose quelques questions pour le remplir | Une fois par projet | Vous, ou Claude quand vous le demandez |
| Bouton **Not in this project** | Masque définitivement la barre d'activation dans ce dossier | Pour les dossiers qui n'ont pas besoin de carnet. Vous pouvez toujours taper `/persialgo:init` plus tard | Vous |
| `/clear` | Démarre une nouvelle conversation. Le carnet reste | Quand Claude dit ↻ Good reset point, ou quand vous passez à autre chose | **Vous seul** |
| `/persialgo:improve` | Transforme ce qui s'est mal passé en suggestions pour améliorer PersiAlgo, ou applique une suggestion que vous avez approuvée | Après avoir dit oui à une **PersiAlgo proposal**, ou de temps en temps pour revoir ce qui s'est mal passé | Vous, ou Claude quand vous dites oui |
| `/persialgo:share` | Envoie une idée d'amélioration au projet PersiAlgo sur GitHub, après une vérification de confidentialité et votre accord ([détails](#2-share-ideas-back)) | Quand vous aimeriez que le PersiAlgo de tout le monde s'améliore aussi | Vous, ou Claude quand vous dites oui |
| `/persialgo:scout` | Cherche sur le web les nouveautés des outils d'IA et discute de la manière dont PersiAlgo pourrait s'en servir. Il ne fait que suggérer ; il ne change jamais rien | De temps en temps, disons une fois par mois | **Vous seul** : tapez-la vous-même |
| `/appbuildalgo:build` *ce qu'il faut construire* | Construit une fonctionnalité étape par étape, avec des vérifications en chemin ([module complémentaire](#add-on-appbuildalgo)) | Les gros chantiers, si vous avez installé le module complémentaire | Vous, ou Claude quand vous le demandez |

### <a name="whats-in-the-persi-folder"></a>Ce que contient le dossier persi
| Fichier | Ce que c'est | Pouvez-vous le modifier ? |
|---|---|---|
| `state.md` | Une page : ce qu'est le projet, ce qui se passe en ce moment, ce qui vient ensuite, les questions ouvertes, les choses à éviter. Claude la met à jour au fil du travail | Oui. Si quelque chose est faux, corrigez-le, ou dites-le à Claude |
| `CONTEXT-MAP.md` | Des panneaux pour Claude : "quand on parle de X, regarde Y". Claude n'ouvre un fichier que lorsque son panneau correspond, il ne lit donc pas tout à chaque fois | Oui. Ou dites *"ajoute un panneau : quand on parle du budget, regarde budget.md"* |
| `decisions.md` | Un journal des décisions et de leurs raisons. On ne fait qu'y ajouter | Ajoutez si vous voulez ; ne réécrivez pas les anciennes lignes |
| `friction-log.md` | Ce qui s'est mal passé, comme un malentendu de Claude ou du travail refait. PersiAlgo en tire des leçons | Ajoutez si vous voulez |
| `thread.md` | Les trois échanges les plus récents de vos conversations ici, écrits automatiquement | Laissez-le : PersiAlgo l'écrit |
| `log/` | Un journal mot pour mot de chaque échange, un fichier par conversation et par jour | Laissez-le : PersiAlgo l'écrit |
| `settings.json` | Ce que PersiAlgo charge au début de chaque conversation (`limits`, en caractères, de 500 à 30 000), et ce qu'il charge de vos autres conversations (`recentAtStart` : `auto`, `all` ou `none`). Des limites plus hautes coûtent plus de tokens dans chaque conversation | Oui. Les projets commencés avant la 0.2.2 ne l'ont pas : copiez-le depuis le modèle, ou demandez à Claude |
| `PRIVATE.md` | Facultatif. S'il existe, PersiAlgo ne propose jamais de partager quoi que ce soit de ce projet | Créez-le ou supprimez-le |
| `OBSIDIAN.md` | Facultatif. Active l'édition Obsidian | Créez-le ou supprimez-le |

### <a name="lite-or-obsidian"></a>Lite ou Obsidian ?
- **Lite** (par défaut) : des fichiers texte. Ils s'ouvrent dans n'importe quelle app, et GitHub les affiche joliment.
- **Obsidian** : les mêmes fichiers, plus une carte mentale de vos panneaux (`persi/map.canvas`) pour l'app de notes [Obsidian](https://obsidian.md). PersiAlgo la redessine après chaque réponse. Pour changer, ajoutez ou supprimez `persi/OBSIDIAN.md`.

Les deux éditions utilisent le même carnet : chaque amélioration profite donc aux deux.

### <a name="private-projects"></a>Projets privés
- PersiAlgo lui-même n'envoie jamais votre carnet nulle part.
- Si votre projet est dans git et que vous le poussez quelque part, `state.md`, `decisions.md` et les autres pages du carnet partent avec lui, puisqu'elles font partie du projet. Le journal mot pour mot (`log/`, `thread.md`) reste sur votre ordinateur par défaut.
- Vous ne voulez jamais qu'on vous propose de partager depuis un projet ? Répondez **Never from this project** quand on vous le demande, ou créez `persi/PRIVATE.md`.

### <a name="add-on-appbuildalgo"></a>Module complémentaire : appBuildAlgo
Pour créer des apps ou du code. Vous décrivez ce que vous voulez, et quatre assistants se relaient :

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 Critique<br/>vérifie le plan,<br/>vous demande ce qui n'est pas clair"] --> B["🔨 Constructeur<br/>le construit"]
    B --> V["🧪 Vérificateur<br/>le teste"]
    V -- "échoue (jusqu'à 3 tours)" --> B
    V -- "réussit" --> D["📝 Rédacteur<br/>consigne ce qui a été fait"]
```

Avant les étapes risquées, il vous demande, à l'aide d'une liste que vous contrôlez dans `persi/APPROVALS.md`. Il faut que PersiAlgo soit activé dans le projet. Installez **appbuildalgo** depuis le même marketplace, puis tapez `/appbuildalgo:build` et dites ce que vous voulez construire.

### <a name="turning-it-off"></a>Le désactiver
- **Dans un projet :** supprimez ou renommez le dossier `persi`. PersiAlgo a aussi ajouté à `CLAUDE.md` une ligne qui pointe vers le carnet ; vous pouvez supprimer cette ligne aussi.
- **Partout :** cliquez sur **+** → **Plugins** → **Manage plugins**, trouvez persialgo et retirez-le. L'app demande **Remove plugin?** avant de désinstaller quoi que ce soit. Retirer le marketplace **persialgo** fait la même chose en une étape, car retirer un marketplace désinstalle aussi ses plugins. Dans un terminal : `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>Si quelque chose semble anormal
- **Turn on n'a rien fait :** tapez `/persialgo:init` et appuyez sur Entrée. Mettre PersiAlgo à jour en 0.2.1 ou plus répare le bouton.
- **Pas de ligne "PersiAlgo on" sous la zone de message :** elle n'apparaît que dans les dossiers où PersiAlgo est activé. Tapez `/clear` et regardez à nouveau après la prochaine réponse de Claude.
- **PersiAlgo n'apparaît pas dans mes autres projets :** il a probablement été installé pour un seul projet. Retirez-le, puis réinstallez-le avec **Install** ou **Install for me**.
- **Claude semble avoir oublié quelque chose :** demandez *"Que dit persi/state.md ?"* Si Claude répond sans ouvrir le fichier, PersiAlgo fonctionne et la page n'est simplement pas à jour. Dites *"mets à jour state.md avec où nous en sommes"*.
- **Toujours bloqué ?** Demandez à Claude *"PersiAlgo est-il chargé dans cette conversation ?"* Il peut voir si le carnet de PersiAlgo est bien arrivé.

<p align="right"><a href="#readme-top">↑ Retour en haut</a></p>

---

## <a name="make-it-yours"></a>Faites-en le vôtre

Il y a trois étapes, et vous pouvez vous arrêter à n'importe laquelle.

### <a name="1-shape-it-as-you-go-no-setup"></a>1. Façonnez-le au fil de l'eau (sans configuration)
- **Répondez aux propositions.** Chaque **PersiAlgo proposal: … Approve?** vient de quelque chose qui s'est mal passé pour vous. Si vous dites oui, Claude lance `/persialgo:improve`. Le PersiAlgo installé est remplacé à chaque mise à jour, il ne peut donc pas se modifier lui-même. À la place, Claude propose d'envoyer l'idée au projet (étape 2). Une fois que vous avez votre propre copie (étape 3), un oui modifie directement votre copie.
- **Ajoutez des panneaux** dans `CONTEXT-MAP.md` pour les fichiers auxquels vous revenez sans cesse.
- **Lancez `/persialgo:scout`** de temps en temps pour découvrir les nouveautés des outils d'IA qui pourraient aider.

### <a name="2-share-ideas-back"></a>2. Partagez vos idées en retour
Quand vous approuvez une proposition, PersiAlgo peut l'envoyer au projet sous forme d'idée publique (une "issue" GitHub) que tout le monde peut lire. Ainsi, chaque copie aide à améliorer PersiAlgo.
- Claude demande d'abord, et vous montre le texte exact avant que quoi que ce soit ne parte. Chaque oui couvre une seule idée.
- Le texte décrit le problème en termes généraux seulement. Une vérification intégrée repère les chemins de fichiers, les noms de projets et de personnes, les adresses e-mail, les liens et les clés, et les retire avant qu'on vous demande quoi que ce soit.
- C'est vous qui l'envoyez : Claude vous donne un lien vers une page GitHub déjà remplie, et rien n'est envoyé tant que vous n'appuyez pas sur **Submit**. Il vous faut un compte GitHub gratuit. (Si vous utilisez l'outil en ligne de commande de GitHub, Claude peut l'envoyer pour vous après votre accord.)

### <a name="3-get-your-own-copy"></a>3. Ayez votre propre copie
Avoir votre propre copie, c'est qu'un oui à une proposition modifie votre PersiAlgo tout de suite, que vous décidez de ce qui y entre, et que vous pouvez partager votre version avec d'autres.

**Pourquoi une copie sur votre ordinateur, et pas seulement sur GitHub :** quand vous installez un plugin, l'app garde sa propre copie et la remplace à chaque mise à jour, donc PersiAlgo ne peut pas modifier cette copie. Pour s'améliorer, PersiAlgo a besoin d'une copie que l'app charge directement depuis un de vos dossiers. Votre fork sur GitHub, c'est là où cette copie est sauvegardée et partagée.

> [!NOTE]
> **La licence en termes simples :** vous pouvez utiliser PersiAlgo, le modifier et le partager. Si vous partagez une version modifiée, partagez-la sous la même licence (AGPL-3.0-or-later), avec son code source. Si vous faites tourner une version modifiée pour d'autres personnes via un réseau, par exemple dans un service en ligne, proposez-leur aussi son code source.

**Il vous faudra** un compte GitHub gratuit.

1. **Créez votre copie sur GitHub.** Ouvrez [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) et appuyez sur **Fork**. Vous avez maintenant `github.com/YOUR-NAME/persialgo`.
2. **Laissez Claude la configurer.** Ouvrez l'onglet Code dans n'importe quel dossier et dites :
   > *J'ai forké PersiAlgo sur github.com/YOUR-NAME/persialgo. Télécharge-le dans un dossier nommé persialgo dans mon dossier personnel, et configure les choses pour que l'app Claude charge ma copie au lieu de celle installée. Explique chaque étape avant de la faire.*

   Claude téléchargera votre copie et liera son dossier de plugin dans `~/.claude/skills/`, où l'app récupère les plugins personnels à chaque nouvelle session. Il désinstallera aussi le PersiAlgo installé : tant qu'il est installé, il a la priorité et votre copie est ignorée. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **Vérifiez que ça a marché.** Démarrez une nouvelle conversation et demandez *"Quelle copie de PersiAlgo est chargée ?"* Claude voit le dossier depuis lequel il est chargé. Les changements dans votre copie s'appliquent à partir de votre prochaine nouvelle conversation.

**Ensuite :**
- Quand vous dites oui à une proposition, Claude modifie votre copie et l'enregistre comme une étape que vous pouvez annuler. Votre conversation suivante utilise la nouvelle version.
- Pour garder vos changements sur GitHub, dites *"pousse mes changements de PersiAlgo vers mon fork"*.
- Pour proposer un changement au projet d'origine, dites *"ouvre une pull request pour ce changement"*. Les mêmes règles de confidentialité que pour le partage s'appliquent.
- Pour récupérer les nouveautés de l'original, dites *"récupère les derniers changements de kuialek/persialgo et dis-moi ce qui a changé"*.

<details>
<summary><b>Partager votre version avec d'autres</b></summary>

Ils ajoutent `YOUR-NAME/persialgo` comme marketplace et installent **persialgo** depuis celui-ci, exactement comme dans [Installez-le](#1-install-it-once). Dans un terminal, c'est une seule ligne : `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

S'ils ont déjà PersiAlgo, ils retirent d'abord le marketplace **persialgo**, comme dans [Le désactiver](#turning-it-off) (ou `/plugin marketplace remove persialgo` dans un terminal). Votre marketplace a le même nom que l'original, et Claude Code n'ajoute pas un deuxième marketplace sous un nom déjà pris. Le retirer désinstalle PersiAlgo, mais leurs projets gardent leurs dossiers `persi`, donc leurs notes restent. Pour revenir à l'original plus tard, ils font la même chose avec `kuialek/persialgo`.

Chaque changement a besoin d'un nouveau numéro de version, sinon ceux qui ont installé votre version ne le recevront pas. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ Retour en haut</a></p>

---

## <a name="for-developers"></a>Pour les développeurs

### <a name="layout"></a>Organisation
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
Comment ça marche, et l'étoile polaire à laquelle chaque changement est mesuré : [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). Ce qu'on dit à Claude à chaque tour : [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). Les règles que l'auto-amélioration ne peut jamais toucher : [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>Lancer depuis un clone
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` est une option de terminal valable pour une seule session. Dans l'app de bureau, liez plutôt le dossier du plugin dans `~/.claude/skills/` : `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. Il se charge comme `persialgo@skills-dir` à chaque nouvelle session, dans l'app comme dans le terminal. Dans les deux cas, désinstallez d'abord la copie du marketplace : un plugin installé portant le même nom a la priorité, et l'autre copie est ignorée. Dans un clone, `/persialgo:improve` transforme les propositions approuvées en commits avec une entrée de CHANGELOG et une montée de version de correctif.

### <a name="tests"></a>Tests
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>Publier une version
`plugin.json` fixe une version, qui y épingle les copies installées : un changement n'atteint les utilisateurs que quand la version monte. Les marketplaces tiers ne se mettent pas à jour tout seuls par défaut, donc les utilisateurs le mettent à jour eux-mêmes (dans l'écran Plugins de l'app, ou avec `claude plugin update persialgo@persialgo`), puis lancent `/reload-plugins` ou redémarrent.

### <a name="project-memory-layout"></a>Organisation de la mémoire du projet
<details>
<summary>Ce que fait chaque fichier de <code>persi/</code>, et lesquels git ignore</summary>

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

### <a name="troubleshooting-technical"></a>Dépannage (technique)
- Depuis la v0.2, PersiAlgo tourne dans Claude Code en tant que mod et n'a pas besoin de Node.js : une erreur "node not found" ne peut donc pas venir de lui.
- Dans une session de terminal, `/context` après `/clear` montre à quel point la mémoire rechargée est petite, et `claude --debug` journalise tout hook de PersiAlgo qui a échoué.

### <a name="translations"></a>Traductions
Le README anglais fait référence. Les traductions dans [`i18n/`](./) suivent ses sections une à une, et gardent les commandes, les noms de fichiers et les liens exactement comme dans l'original. Elles peuvent avoir du retard : en cas de désaccord, c'est l'anglais qui a raison. Vous avez repéré une erreur dans votre langue ? Ouvrez une issue ou une pull request.

Où en est chaque traduction, et comment la relire ou la mettre à jour : [i18n/README.md](README.md).

### <a name="contributing"></a>Contribuer
Voir [CONTRIBUTING.md](../CONTRIBUTING.md). Les contributions sont acceptées sous la même licence, chaque pull request indique la friction qu'elle corrige, tout nouveau comportement est jugé à l'aune de l'étoile polaire (ne rien perdre de ce qui compte, ne rien charger de ce qui ne compte pas), et rien ne doit aller à son encontre, et les issues forment la liste publique des propositions.

## <a name="license"></a>Licence
AGPL-3.0-or-later (GNU Affero General Public License, version 3 ou toute version ultérieure). Voir [LICENSE](../LICENSE). Les versions jusqu'à la 0.2.2 ont été publiées sous GPL-3.0-or-later, et le restent.

<p align="right"><a href="#readme-top">↑ Retour en haut</a></p>
