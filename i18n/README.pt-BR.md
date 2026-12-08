<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>O Claude esquece. O PersiAlgo dá a ele um caderno.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Needs a native check](https://img.shields.io/badge/translation-needs_native_check-e3a008)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português (Brasil)** · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!NOTE]
> 🔍 **Precisa de revisão de um falante nativo.** Nenhum falante nativo revisou esta tradução ainda. Se algo soar estranho, abra uma issue ou um pull request.
>
> Traduzido do README em inglês com ajuda de IA. Botões e mensagens na tela ficam em inglês, do jeito que você vai vê-los. A versão em inglês é a referência e pode estar mais atualizada. Traduzido para o PersiAlgo 0.2.3.

Conversas longas com o Claude ficam lentas e confusas, e uma conversa nova começa do zero. O PersiAlgo mantém um caderno curto para cada projeto, numa pasta do seu computador: no que você está trabalhando, o que decidiu, o que vem a seguir. Toda conversa nova começa lendo esse caderno. Assim você pode recomeçar quantas vezes quiser, e nunca precisa explicar tudo de novo.

Tudo no PersiAlgo segue uma regra: **não perder nada que importa, não carregar nada que não importa.** Cada palavra que o Claude lê custa tempo e tokens, assim como cada minuto que você passa explicando as coisas de novo. O PersiAlgo mantém seu trabalho contínuo de uma conversa para a próxima, e em sintonia quando várias estão abertas ao mesmo tempo, enquanto o Claude lê o mínimo possível. ([O que ele economiza para você](#what-it-saves-you))

Ele também percebe o que dá errado e sugere formas de melhorar a si mesmo. Nada muda sem o seu sim.

> [!NOTE]
> Versão 0.2, ainda em testes. Espere mudanças.

**Por onde você quer começar?**
- 👀 [Só curiosidade: o que é isso?](#what-it-does)
- ⏱️ [Quero experimentar (uns 5 minutos)](#try-it-in-5-minutes)
- 🗂️ [Estou usando nos meus projetos](#everyday-use)
- 🍴 [Quero minha própria versão do PersiAlgo](#make-it-yours)
- 🛠️ [Sou desenvolvedor](#for-developers)

---

## <a name="what-it-does"></a>O que ele faz

<table>
<tr>
<th width="50%">Sem o PersiAlgo</th>
<th width="50%">Com o PersiAlgo</th>
</tr>
<tr>
<td valign="top">Você trabalha em algo com o Claude por uma hora. A conversa fica longa, o Claude começa a se perder, e cada resposta custa mais, porque o Claude relê a conversa inteira toda vez. Você começa uma conversa nova, e o Claude não faz ideia do que você estava fazendo.</td>
<td valign="top">Enquanto você trabalha, o Claude mantém um resumo de uma página sobre como as coisas estão, mais um diário de decisões. Quando uma tarefa termina, o Claude diz <b>"↻ Good reset point"</b>. Você começa uma conversa nova, e o Claude continua de onde você parou, porque parte do caderno e não da conversa antiga.</td>
</tr>
</table>

### <a name="how-it-works"></a>Como funciona

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 Você conversa com o Claude"] --> B["📓 O Claude mantém o caderno<br/>atualizado enquanto você trabalha"]
    B --> C{"Tarefa concluída, ou a<br/>conversa ficou longa?"}
    C -- "ainda não" --> A
    C -- "sim" --> D["↻ Good reset point:<br/>você digita /clear"]
    D --> E["✨ Uma conversa nova lê<br/>o caderno e suas últimas<br/>três trocas"]
    E --> A
```

### <a name="what-it-saves-you"></a>O que ele economiza para você
- **Explicar de novo.** Uma conversa nova começa pelo caderno, então você não reconta o projeto, e o Claude não gasta as primeiras respostas tentando entender em que pé as coisas estão.
- **Conversas inchadas.** O Claude relê a conversa inteira antes de cada resposta, então uma conversa longa custa mais a cada vez e fica confusa. O PersiAlgo avisa quando recomeçar, e nada importante se perde quando você recomeça.
- **O que a compactação joga fora.** Quando uma conversa enche, o Claude Code a compacta: escreve o próprio resumo do que veio antes, e detalhes de que você precisava podem sumir. Com o PersiAlgo você recomeça num bom momento, e o que segue adiante foi escrito de propósito, num lugar onde você pode ler e corrigir. Se a compactação acontecer mesmo assim, o Claude lê o caderno de novo junto com sua próxima mensagem.
- **Ler demais.** O Claude começa com poucos arquivos pequenos e só abre outras coisas quando sua pergunta precisa. Ele pesquisa no diário em vez de lê-lo inteiro.
- **Conversas fora de sintonia.** Várias conversas abertas no mesmo projeto compartilham um caderno, se revezam para atualizá-lo e veem o trabalho mais recente umas das outras, então todas ficam na mesma página.

Ele pesa os dois lados: vale gastar alguns tokens quando eles evitam que você explique algo de novo, e nada é carregado "só por garantia".

### <a name="how-is-this-different-from-claudes-own-memory"></a>Qual a diferença para a memória do próprio Claude?

O Claude já lembra de algumas coisas. O PersiAlgo faz outro trabalho, e funciona junto com os outros. Você não precisa desligar nada.

|  | Memória do app Claude (Chat) | Memória do próprio Claude Code | PersiAlgo |
|---|---|---|---|
| **Feito para** | Conversar no app Claude | Claude Code, em todos os seus projetos | Claude Code, um projeto por vez |
| **O que guarda** | Assuntos sobre você: seu papel, suas preferências, seu trabalho em andamento | Regras que você escreve para o Claude (CLAUDE.md), e anotações que o Claude faz sobre você e seus projetos | Onde este projeto está agora, as decisões e os porquês, o que deu errado, e um diário palavra por palavra de cada troca |
| **Onde fica guardado** | Na sua conta do Claude | O CLAUDE.md fica no seu projeto. As anotações do Claude ficam numa pasta oculta da sua pasta pessoal | Uma pasta `persi` dentro do seu projeto, ao lado do seu trabalho |
| **Uma conversa nova começa com** | O que ele lembra sobre você | Suas regras e as anotações do Claude | O estado atual do projeto, mais suas últimas três trocas |
| **Avisa quando recomeçar** | ❌ Não | ❌ Não | ✅ Sim |
| **Melhora a si mesmo** | ❌ Não | ❌ Não | ✅ Ele sugere mudanças em si mesmo, e você aprova cada uma |

Resumindo: a memória do Claude é sobre **você**. O PersiAlgo é sobre **o projeto**: onde ele está hoje, o que foi decidido e o que vem a seguir.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>E qual a diferença para outras ferramentas de memória?

Muita gente já inventou jeitos de dar memória a assistentes de IA. A maioria se encaixa em um de quatro tipos.

<details>
<summary><b>Comparar os quatro tipos</b></summary>

| Tipo | Exemplos | Como funciona | Comparado com o PersiAlgo |
|---|---|---|---|
| **Arquivos de regras que você escreve** | CLAUDE.md, AGENTS.md, regras do Cursor | Um arquivo de texto com instruções que o assistente lê no início | Ótimo para regras duradouras como "always reply in British English". Não acompanha em que pé está seu trabalho, a não ser que você mesmo o reescreva. O PersiAlgo acrescenta uma linha ao CLAUDE.md e guarda a parte que muda em `persi` |
| **Arquivos de caderno que você pede para atualizar** | Memory Bank do Cline | Um punhado de arquivos de texto. Você diz "update memory bank" quando quer atualizá-los | O parente mais próximo do PersiAlgo: arquivos simples que você consegue ler. A diferença: o PersiAlgo atualiza o caderno enquanto você trabalha sem precisar pedir, mantém o diário sozinho e avisa quando recomeçar |
| **Anotações que o assistente faz sozinho** | A memória automática do Claude Code | O assistente decide o que salvar, numa pasta oculta fora do seu projeto | Zero manutenção, mas fora de vista. O caderno do PersiAlgo fica no projeto, onde você pode vê-lo, editá-lo e levá-lo com você |
| **Bancos de dados de memória** | O plugin claude-mem. Para desenvolvedores criando apps: Mem0, Zep, Letta | Registra o que acontece num banco de dados e traz de volta as partes relevantes depois | Poderoso e automático, mas você não consegue simplesmente abrir e corrigir uma linha, e alguns precisam de software extra rodando em segundo plano. O PersiAlgo são arquivos de texto simples e nada mais |

</details>

O que diferencia o PersiAlgo é a combinação: um caderno que você consegue ler, mantido atualizado para você, que carrega só o que é relevante, avisa quando recomeçar e melhora com a sua aprovação.

**Posso usar junto com os outros?** Arquivos de regras e a memória do próprio Claude: sim, o PersiAlgo foi feito para conviver com eles. Ele diz ao Claude para guardar as anotações do projeto em `persi` e os fatos sobre você na memória do próprio Claude, então nada é salvo duas vezes. Outro plugin de memória é possível, mas aí dois sistemas carregam anotações no início de cada conversa, o que significa mais leitura para o Claude e talvez a mesma anotação em dois lugares. Experimente um de cada vez. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>É seguro? Quanto custa?
- 🔒 **Seu caderno fica no seu computador.** São arquivos de texto simples na pasta do seu projeto. Abra, leia, edite.
- 📵 **O PersiAlgo nunca envia nada para lugar nenhum por conta própria.** A única coisa que pode sair do seu computador é uma ideia de melhoria que você escolhe compartilhar. Você vê o texto exato antes, e nada sai sem o seu sim.
- 🆓 **É gratuito e de código aberto** (licença AGPL). Você precisa do Claude Code, que vem com os planos pagos do Claude (Pro ou superior). O plano gratuito não inclui.
- 🪶 **É leve.** No início de cada conversa, o Claude lê no máximo 10.000 caracteres do caderno, umas três páginas. Manter o diário não custa nada, porque o PersiAlgo o escreve sem pedir ao Claude.
- ↩️ **É fácil de desfazer.** Apague a pasta `persi` e o projeto volta ao normal.

<p align="right"><a href="#readme-top">↑ Voltar ao topo</a></p>

---

## <a name="try-it-in-5-minutes"></a>Experimente em 5 minutos

### <a name="what-you-need"></a>O que você precisa
- O **app de desktop do Claude** para Mac ou Windows ([baixar](https://claude.com/download)), com login feito.
- Um **plano pago do Claude** (Pro ou superior). O Claude Code não faz parte do plano gratuito.
- A aba **Code** desse app. Isso é o Claude Code: a parte do Claude que trabalha com os arquivos de uma pasta no seu computador.

> [!NOTE]
> **Só no Claude Code.** O PersiAlgo é um plugin do Claude Code, então funciona na aba Code do app de desktop do Claude e no Claude Code no terminal. Não funciona no Chat do app nem no claude.ai, que não rodam plugins do Claude Code.

### <a name="1-install-it-once"></a>1. Instale (uma vez)
1. Na aba Code, clique em **+** ao lado da caixa de mensagem e depois em **Plugins**.
2. Escolha **Add marketplace** e digite `kuialek/persialgo`. (Um marketplace é uma lista de plugins; esta contém o PersiAlgo.)
3. Instale o plugin **persialgo**.

> [!IMPORTANT]
> **Instale para você.** Aperte o próprio **Install**, ou escolha **Install for me** no menu dele, para que o PersiAlgo esteja em todos os seus projetos. As outras duas opções, **Install for project (shared)** e **Install for project (personal)**, colocam o PersiAlgo em uma pasta só, e a barra para ativá-lo nunca aparece em nenhum outro lugar.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

Você pode pular o outro plugin, **appbuildalgo**, por enquanto ([o que é](#add-on-appbuildalgo)).

<details><summary>Usa o Claude Code no terminal?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. Crie um projeto de teste
Um projeto é só uma pasta. Crie uma pasta vazia, por exemplo `trip-planner` em Documentos. Depois comece uma sessão nova na aba Code: clique no seletor de pasta do projeto, ao lado do seletor de ambiente, e escolha sua pasta. (Escolha ali, no app. Digitar o caminho de uma pasta num terminal não a abre.) Escolha a própria `trip-planner`, não Documentos: [por que isso importa](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>3. Ative o PersiAlgo
Uma barra acima da caixa de mensagem diz **PersiAlgo isn't on in this project**. Aperte **Turn on**.

> [!TIP]
> **Se nada acontecer:** digite `/persialgo:init` e aperte Enter. (Isso acontecia na versão 0.2.0 e foi corrigido na 0.2.1.)

O Claude pergunta se você quer a edição **Lite** ou **Obsidian**. Diga Lite ([qual a diferença?](#lite-or-obsidian)). Depois ele faz até três perguntas curtas: o que é o projeto, o que você está fazendo agora, e qualquer coisa que ele nunca deve fazer. Uma frase para cada já basta.

### <a name="4-watch-it-remember"></a>4. Veja ele lembrar
1. Conte algo ao Claude, por exemplo: *"Estou planejando quatro dias em Lisboa em maio. Orçamento de €800. Não gosto de museus."* Converse sobre isso um pouco.
2. Digite `/clear` e aperte Enter. Isso começa uma conversa nova: a antiga some da visão do Claude.
3. Pergunte: *"Onde a gente parou?"*

O Claude responde a partir do caderno: Lisboa, maio, €800, sem museus. Isso é o PersiAlgo funcionando. 🎉

### <a name="what-youll-see"></a>O que você vai ver

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| Onde | O que aparece | O que significa |
|---|---|---|
| Acima da caixa de mensagem | **PersiAlgo isn't on in this project** com dois botões, **Turn on** e **Not in this project** | O PersiAlgo está instalado, mas ainda não está ativado nesta pasta |
| Acima da caixa de mensagem, antes da sua primeira mensagem | **PersiAlgo · 2 recent conversations here. Load at start:** com **Standard**, **All recent** e **None** | Você tem outras conversas neste projeto. Standard carrega uma lista curta delas (e, depois de `/clear`, o final da que você limpou); All recent carrega as trocas mais recentes delas; None não carrega nada. Se você ignorar, vale o Standard |
| Abaixo da caixa de mensagem | **PersiAlgo on · 3 since reset · 18% full** | Está ativado. O primeiro número conta suas trocas desde a última vez que você recomeçou; o segundo diz o quanto esta conversa está cheia |
| No fim de uma resposta | **↻ Good reset point: type /clear.** | Um bom momento para começar uma conversa nova |
| No fim de uma resposta | **PersiAlgo proposal: … Approve?** | O Claude tem uma ideia para melhorar o próprio PersiAlgo. Diga sim ou não |
| Na pasta do seu projeto | Uma pasta **persi** nova | O caderno ([o que tem dentro](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ Voltar ao topo</a></p>

---

## <a name="everyday-use"></a>Uso no dia a dia

### <a name="the-rhythm"></a>O ritmo
1. **Abra a pasta do seu projeto** na aba Code e converse normalmente.
2. **Quando o Claude disser ↻ Good reset point, digite `/clear`.** O Claude diz isso quando uma tarefa termina, quando você muda de assunto, ou quando a conversa ficou longa (o PersiAlgo o lembra depois de 12 trocas, ou quando a conversa está pela metade). Nada importante se perde.
3. **Volte quando quiser,** amanhã ou no mês que vem, e pergunte *"Onde a gente parou?"*

Tenha uma pasta por projeto. Cada uma ganha seu próprio caderno.

### <a name="open-the-projects-own-folder"></a>Abra a pasta do próprio projeto
O PersiAlgo trabalha na pasta em que sua sessão foi aberta, e guarda o caderno (`persi`) bem dentro dela. Então sempre abra a pasta do próprio projeto, por exemplo `~/Documents/trip-planner`:

```
~/Documents/              ✗ não a pasta acima
└── trip-planner/         ✓ abra esta
    ├── persi/            ← o caderno mora aqui
    └── photos/           ✗ nem uma pasta dentro
```

- **Não a pasta acima** (`~/Documents`). O PersiAlgo manteria um caderno só para tudo que está em Documentos, misturando seus projetos, e não veria o caderno dentro de `trip-planner`.
- **Nem uma pasta dentro** (`~/Documents/trip-planner/photos`). O PersiAlgo procura o caderno em `photos`, não encontra e oferece ativar ali, o que criaria um segundo caderno. Se você vir **PersiAlgo isn't on in this project** numa pasta onde sabe que ele está ativado, provavelmente abriu a pasta errada.

Você pode ter várias conversas abertas no mesmo projeto ao mesmo tempo. Cada uma tem seu próprio diário e contagem, e todas compartilham o caderno: elas se revezam para mudar o `state.md`, e o Claude é avisado quando outra conversa o mudou.

### <a name="commands"></a>Comandos
Você não precisa decorar. Exceto `/clear` e `/persialgo:scout`, você também pode pedir com suas palavras, como *"ative o PersiAlgo aqui"* ou *"mande essa ideia para o projeto PersiAlgo"*.

| Digite isto | O que ele faz | Quando usar | Quem pode iniciar |
|---|---|---|---|
| Botão **Turn on**, ou `/persialgo:init` | Cria o caderno `persi` nesta pasta e faz algumas perguntas para preenchê-lo | Uma vez por projeto | Você, ou o Claude quando você pede |
| Botão **Not in this project** | Esconde de vez a barra de ativação nesta pasta | Para pastas que não precisam de caderno. Você ainda pode digitar `/persialgo:init` ali depois | Você |
| `/clear` | Começa uma conversa nova. O caderno fica | Quando o Claude diz ↻ Good reset point, ou quando você muda para outra coisa | **Só você** |
| `/persialgo:improve` | Transforma o que deu errado em sugestões para melhorar o PersiAlgo, ou aplica uma que você aprovou | Depois de dizer sim a uma **PersiAlgo proposal**, ou de vez em quando para revisar o que deu errado | Você, ou o Claude quando você diz sim |
| `/persialgo:share` | Envia uma ideia de melhoria ao projeto PersiAlgo no GitHub, depois de uma checagem de privacidade e do seu sim ([detalhes](#2-share-ideas-back)) | Quando você quiser que o PersiAlgo de todo mundo melhore também | Você, ou o Claude quando você diz sim |
| `/persialgo:scout` | Pesquisa na web o que há de novo em ferramentas de IA e conversa sobre como o PersiAlgo poderia usar isso. Ele só sugere; nunca muda nada | De vez em quando, digamos uma vez por mês | **Só você**: digite você mesmo |
| `/appbuildalgo:build` *o que construir* | Constrói uma funcionalidade passo a passo, com verificações pelo caminho ([complemento](#add-on-appbuildalgo)) | Trabalhos de construção maiores, se você instalou o complemento | Você, ou o Claude quando você pede |

### <a name="whats-in-the-persi-folder"></a>O que tem na pasta persi
| Arquivo | O que é | Você pode editar? |
|---|---|---|
| `state.md` | Uma página: o que é o projeto, o que está acontecendo agora, o que vem a seguir, perguntas em aberto, coisas a evitar. O Claude a atualiza conforme o trabalho avança | Sim. Se algo estiver errado, corrija, ou avise o Claude |
| `CONTEXT-MAP.md` | Placas de sinalização para o Claude: "quando falarmos de X, olhe Y". O Claude só abre um arquivo quando a placa dele combina, então não lê tudo toda vez | Sim. Ou diga *"adicione uma placa: quando falarmos do orçamento, olhe budget.md"* |
| `decisions.md` | Um diário de decisões e dos motivos delas. Só recebe acréscimos | Acrescente se quiser; não reescreva linhas antigas |
| `friction-log.md` | Coisas que deram errado, como o Claude entender mal ou refazer trabalho. O PersiAlgo aprende com isso | Acrescente se quiser |
| `thread.md` | As três trocas mais recentes entre suas conversas aqui, escritas automaticamente | Deixe: o PersiAlgo escreve |
| `log/` | Um diário palavra por palavra de cada troca, um arquivo por conversa e por dia | Deixe: o PersiAlgo escreve |
| `settings.json` | Quanto o PersiAlgo carrega no início de cada conversa (`limits`, em caracteres, de 500 a 30.000), e o que ele carrega das suas outras conversas (`recentAtStart`: `auto`, `all` ou `none`). Limites mais altos custam mais tokens em toda conversa | Sim. Projetos iniciados antes da 0.2.2 não têm: copie do modelo, ou peça ao Claude |
| `PRIVATE.md` | Opcional. Se existir, o PersiAlgo nunca oferece compartilhar nada deste projeto | Crie ou apague |
| `OBSIDIAN.md` | Opcional. Ativa a edição Obsidian | Crie ou apague |

### <a name="lite-or-obsidian"></a>Lite ou Obsidian?
- **Lite** (o padrão): arquivos de texto simples. Abrem em qualquer app, e o GitHub os exibe bem.
- **Obsidian**: os mesmos arquivos, mais um mapa mental das suas placas (`persi/map.canvas`) para o app de notas [Obsidian](https://obsidian.md). O PersiAlgo o redesenha depois de cada resposta. Para trocar, adicione ou apague `persi/OBSIDIAN.md`.

As duas edições usam o mesmo caderno, então cada melhoria ajuda as duas.

### <a name="private-projects"></a>Projetos privados
- O PersiAlgo em si nunca envia seu caderno para lugar nenhum.
- Se seu projeto está no git e você faz push dele para algum lugar, `state.md`, `decisions.md` e as outras páginas do caderno vão junto, porque fazem parte do projeto. O diário palavra por palavra (`log/`, `thread.md`) fica no seu computador por padrão.
- Nunca quer ser perguntado sobre compartilhar algo de um projeto? Responda **Never from this project** quando perguntarem, ou crie `persi/PRIVATE.md`.

### <a name="add-on-appbuildalgo"></a>Complemento: appBuildAlgo
Para construir apps ou código. Você descreve o que quer, e quatro ajudantes se revezam:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 Crítico<br/>confere o plano,<br/>pergunta o que não estiver claro"] --> B["🔨 Construtor<br/>constrói"]
    B --> V["🧪 Verificador<br/>testa"]
    V -- "falha (até 3 rodadas)" --> B
    V -- "passa" --> D["📝 Documentador<br/>registra o que foi feito"]
```

Antes de passos arriscados ele pergunta a você, usando uma lista que você controla em `persi/APPROVALS.md`. Ele precisa do PersiAlgo ativado no projeto. Instale **appbuildalgo** pelo mesmo marketplace, depois digite `/appbuildalgo:build` e diga o que quer construir.

### <a name="turning-it-off"></a>Desativar
- **Em um projeto:** apague ou renomeie a pasta `persi`. O PersiAlgo também acrescentou ao `CLAUDE.md` uma linha que aponta para o caderno; você pode apagar essa linha também.
- **Em todo lugar:** clique em **+** → **Plugins** → **Manage plugins**, encontre persialgo e remova. O app pergunta **Remove plugin?** antes de desinstalar qualquer coisa. Remover o marketplace **persialgo** faz o mesmo em um passo, porque remover um marketplace também desinstala os plugins dele. No terminal: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>Se algo parecer errado
- **Turn on não fez nada:** digite `/persialgo:init` e aperte Enter. Atualizar o PersiAlgo para a 0.2.1 ou posterior conserta o botão.
- **Não aparece a linha "PersiAlgo on" abaixo da caixa de mensagem:** ela só aparece em pastas onde o PersiAlgo está ativado. Digite `/clear` e olhe de novo depois da próxima resposta do Claude.
- **O PersiAlgo não aparece nos meus outros projetos:** provavelmente foi instalado só para um projeto. Remova e instale de novo com **Install** ou **Install for me**.
- **O Claude parece ter esquecido algo:** pergunte *"O que diz o persi/state.md?"* Se o Claude responder sem abrir o arquivo, o PersiAlgo está funcionando e a página só está desatualizada. Diga *"atualize o state.md com onde estamos"*.
- **Ainda travado?** Pergunte ao Claude *"O PersiAlgo está carregado nesta conversa?"* Ele consegue ver se o caderno do PersiAlgo chegou.

<p align="right"><a href="#readme-top">↑ Voltar ao topo</a></p>

---

## <a name="make-it-yours"></a>Deixe do seu jeito

São três passos, e você pode parar em qualquer um.

### <a name="1-shape-it-as-you-go-no-setup"></a>1. Molde enquanto usa (sem configuração)
- **Responda às propostas.** Toda **PersiAlgo proposal: … Approve?** vem de algo que deu errado para você. Se você disser sim, o Claude roda `/persialgo:improve`. O PersiAlgo instalado é substituído a cada atualização, então não consegue mudar a si mesmo. Em vez disso, o Claude oferece enviar a ideia ao projeto (passo 2). Quando você tiver sua própria cópia (passo 3), um sim muda sua cópia diretamente.
- **Adicione placas** ao `CONTEXT-MAP.md` para os arquivos aos quais você sempre volta.
- **Rode `/persialgo:scout`** de vez em quando para saber o que há de novo em ferramentas de IA que possa ajudar.

### <a name="2-share-ideas-back"></a>2. Devolva suas ideias
Quando você aprova uma proposta, o PersiAlgo pode enviá-la ao projeto como uma ideia pública (uma "issue" do GitHub) que qualquer um pode ler. Assim, cada cópia ajuda a melhorar o PersiAlgo.
- O Claude pergunta antes, e mostra o texto exato antes que qualquer coisa saia. Cada sim vale para uma ideia.
- O texto descreve o problema só em termos gerais. Uma checagem embutida encontra caminhos de arquivo, nomes de projetos e de pessoas, endereços de e-mail, links e chaves, e eles são removidos antes de você ser consultado.
- Quem envia é você: o Claude te dá um link para uma página do GitHub já preenchida, e nada é enviado até você apertar **Submit**. Você precisa de uma conta gratuita no GitHub. (Se você usa a ferramenta de linha de comando do GitHub, o Claude pode enviar por você depois do seu sim.)

### <a name="3-get-your-own-copy"></a>3. Tenha sua própria cópia
Ter sua própria cópia significa que um sim a uma proposta muda seu PersiAlgo na hora, você decide o que entra, e pode compartilhar sua versão com outras pessoas.

**Por que uma cópia no seu computador, e não só no GitHub:** quando você instala um plugin, o app guarda a própria cópia e a substitui a cada atualização, então o PersiAlgo não consegue mudar essa cópia. Para melhorar a si mesmo, o PersiAlgo precisa de uma cópia que o app carregue direto de uma pasta sua. Seu fork no GitHub é onde essa cópia fica guardada e é compartilhada.

> [!NOTE]
> **A licença em palavras simples:** você pode usar o PersiAlgo, alterá-lo e compartilhá-lo. Se compartilhar uma versão alterada, compartilhe sob a mesma licença (AGPL-3.0-or-later), com o código-fonte. Se rodar uma versão alterada para outras pessoas por uma rede, por exemplo dentro de um serviço online, ofereça a elas o código-fonte também.

**Você vai precisar** de uma conta gratuita no GitHub.

1. **Faça sua cópia no GitHub.** Abra [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) e aperte **Fork**. Agora você tem `github.com/YOUR-NAME/persialgo`.
2. **Deixe o Claude configurar.** Abra a aba Code em qualquer pasta e diga:
   > *Fiz um fork do PersiAlgo em github.com/YOUR-NAME/persialgo. Baixe para uma pasta chamada persialgo na minha pasta pessoal, e configure tudo para que o app Claude carregue a minha cópia em vez da instalada. Explique cada passo antes de fazer.*

   O Claude vai baixar sua cópia e criar um link da pasta do plugin em `~/.claude/skills/`, de onde o app carrega plugins pessoais em toda sessão nova. Ele também vai desinstalar o PersiAlgo instalado: enquanto aquele estiver instalado, ele tem prioridade e sua cópia é ignorada. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **Confira se funcionou.** Comece uma conversa nova e pergunte *"Qual cópia do PersiAlgo está carregada?"* O Claude consegue ver a pasta de onde ela foi carregada. Mudanças na sua cópia valem a partir da sua próxima conversa nova.

**Daí em diante:**
- Quando você diz sim a uma proposta, o Claude muda sua cópia e salva como um passo que você pode desfazer. Sua próxima conversa usa a versão nova.
- Para guardar suas mudanças no GitHub, diga *"faça push das minhas mudanças do PersiAlgo para o meu fork"*.
- Para oferecer uma mudança ao projeto original, diga *"abra um pull request para essa mudança"*. Valem as mesmas regras de privacidade do compartilhamento.
- Para trazer as novidades do original, diga *"traga as últimas mudanças de kuialek/persialgo e me diga o que mudou"*.

<details>
<summary><b>Compartilhar sua versão com outras pessoas</b></summary>

Elas adicionam `YOUR-NAME/persialgo` como marketplace e instalam **persialgo** a partir dele, igual em [Instale](#1-install-it-once). No terminal, é uma linha só: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

Se elas já têm o PersiAlgo, primeiro removem o marketplace **persialgo**, como em [Desativar](#turning-it-off) (ou `/plugin marketplace remove persialgo` no terminal). Seu marketplace tem o mesmo nome do original, e o Claude Code não adiciona um segundo marketplace com um nome já usado. Removê-lo desinstala o PersiAlgo, mas os projetos delas mantêm as pastas `persi`, então as anotações continuam. Para voltar ao original depois, elas fazem o mesmo com `kuialek/persialgo`.

Cada mudança precisa de um número de versão novo, senão quem instalou sua versão não vai recebê-la. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ Voltar ao topo</a></p>

---

## <a name="for-developers"></a>Para desenvolvedores

### <a name="layout"></a>Estrutura
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
Como funciona, e a estrela-guia pela qual toda mudança é julgada: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). O que o Claude ouve a cada turno: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). Regras que a automelhoria nunca pode tocar: [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>Rodar a partir de um clone
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` é uma opção de terminal que vale para uma sessão só. No app de desktop, crie um link da pasta do plugin em `~/.claude/skills/`: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. Ele carrega como `persialgo@skills-dir` em toda sessão nova, tanto no app quanto no terminal. De qualquer forma, desinstale antes a cópia do marketplace: um plugin instalado com o mesmo nome tem prioridade, e a outra cópia é ignorada. Num clone, `/persialgo:improve` transforma propostas aprovadas em commits com uma entrada no CHANGELOG e um aumento da versão de patch.

### <a name="tests"></a>Testes
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>Publicar versões
O `plugin.json` define uma versão, que fixa as cópias instaladas nela: uma mudança só chega aos usuários quando a versão sobe. Marketplaces de terceiros não se atualizam sozinhos por padrão, então os usuários atualizam por conta própria (na tela Plugins do app, ou com `claude plugin update persialgo@persialgo`), e depois rodam `/reload-plugins` ou reiniciam.

### <a name="project-memory-layout"></a>Estrutura da memória do projeto
<details>
<summary>O que cada arquivo em <code>persi/</code> faz, e quais o git ignora</summary>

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

### <a name="troubleshooting-technical"></a>Solução de problemas (técnica)
- Desde a v0.2, o PersiAlgo roda dentro do Claude Code como um mod e não precisa de Node.js, então um erro "node not found" não pode vir dele.
- Numa sessão de terminal, `/context` depois de `/clear` mostra o quanto a memória recarregada é pequena, e `claude --debug` registra qualquer hook do PersiAlgo que tenha falhado.

### <a name="translations"></a>Traduções
O README em inglês é a referência. As traduções em [`i18n/`](./) seguem as seções dele uma a uma, e mantêm comandos, nomes de arquivo e links exatamente como estão lá. Elas podem ficar para trás: quando divergirem, vale o inglês. Achou um erro no seu idioma? Abra uma issue ou um pull request.

Como está cada tradução, e como revisar ou atualizar uma: [i18n/README.md](README.md).

### <a name="contributing"></a>Contribuir
Veja o [CONTRIBUTING.md](../CONTRIBUTING.md). As contribuições entram sob a mesma licença, cada pull request diz qual atrito corrige, comportamentos novos são julgados pela estrela-guia (não perder nada que importa, não carregar nada que não importa), e nada pode ir contra ela, e as issues são a lista pública de propostas.

## <a name="license"></a>Licença
AGPL-3.0-or-later (GNU Affero General Public License, versão 3 ou qualquer versão posterior). Veja o [LICENSE](../LICENSE). As versões até a 0.2.2 foram lançadas sob GPL-3.0-or-later, e continuam sob ela.

<p align="right"><a href="#readme-top">↑ Voltar ao topo</a></p>
