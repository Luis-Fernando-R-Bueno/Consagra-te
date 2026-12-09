# Dicionário de Dados - Consagra-te

## Escopo

Este documento responde **que dados o site usa, como eles são e onde ficam**. Ele cobre:

- o que o site guarda (e o que não guarda);
- os conteúdos (lições, orações e curiosidades) e os campos de cada um;
- as constantes que são regras;
- as rotas, as variáveis de tema e um mapa curto dos módulos.

Ficam **fora** daqui e no próprio código (nos comentários): props, classes CSS, estados internos dos componentes e constantes de animação. O comportamento de cada tela está em `docs/sobre o projeto.md`, e o porquê das decisões em `docs/decisoes.md`.

**Como manter:** quando um tipo, um campo, uma constante de regra, uma rota ou um módulo mudar, a linha correspondente é reescrita no lugar, sem registro de "antes era…" (o histórico fica no git).

## Índice

- [O que o site guarda](#o-que-o-site-guarda)
- [Conteúdos](#conteúdos)
- [Regras em constantes](#regras-em-constantes)
- [Rotas](#rotas)
- [Variáveis de tema](#variáveis-de-tema)
- [Mapa dos módulos](#mapa-dos-módulos)

## O que o site guarda

O site não tem servidor e não acessa nenhum serviço de fora: as fontes e os ícones vêm do próprio site. A única coisa que ele guarda é o que a pessoa escreve em `O que senti`, em cada lição, no navegador dela (`localStorage`; ver `Lições`, abaixo), e isso não sai do aparelho. Quais orações estão abertas vale só enquanto a página está aberta.

## Conteúdos

### Oração (`Oracao`, em `oracoes/oracoesDados`)

| Campo | Tipo | Conteúdo |
|---|---|---|
| `id` | texto | O id no HTML e a âncora do endereço (ex.: `ave-maria` em `/oracoes#ave-maria`). Letras minúsculas, números e hífens; único. Não muda depois de publicado, porque pode estar em links e nas lições. |
| `titulo` | texto | O nome da oração (ex.: `Ave-Maria`). |
| `descricao` | texto | Uma frase sobre a oração, mostrada com ela fechada. |
| `paragrafos` | lista de textos | O texto, um parágrafo por item; versículo e resposta (`V.` e `R.`) em parágrafos próprios. O último termina com `Amém.`. |

`ORACOES` tem as 8 orações, na ordem da tela: `sinal-da-cruz`, `pai-nosso`, `ave-maria`, `gloria`, `creio`, `salve-rainha`, `lembrai-vos` e `o-senhora-minha`. Os textos são os usados no Brasil; o Pai-Nosso segue a 3ª edição do Missal Romano (2023).

### Lições

Em `licoes/licoesDados`. `TOTAL_LICOES` guarda quantas a apostila tem, e `LICOES` as que já estão no site, em ordem. Por enquanto, `LICOES` tem três lições de **exemplo** (1 a 3), com texto escrito só para ver o formato da tela; elas saem quando as lições da apostila entrarem (ver `Conteúdo da apostila` em `docs/ideias.md`).

Cada lição (`Licao`):

| Campo | Tipo | Conteúdo |
|---|---|---|
| `numero` | número | De 1 a `TOTAL_LICOES`; único. É também o endereço (`/licoes/1`). |
| `titulo` | texto | O título da lição. |
| `exemplo` | sim ou não | Lição de exemplo, com o texto escrito só para ver o formato (a tela avisa). |
| `blocos` | lista de `BlocoLicao` | O texto, na ordem (ver abaixo). |
| `oracaoFinal` | `OracaoEscrita` ou `OracaoDoSite` | A oração do fim, antes do espaço para escrever o que sentiu. |

Cada bloco (`BlocoLicao`) tem um `tipo`:

| `tipo` | Campos | O que é |
|---|---|---|
| `paragrafo` | `texto` | Um parágrafo. |
| `citacao` | `texto` e `fonte` | Uma citação da Bíblia ou de um santo (ex.: `Romanos 12,2`). |
| `oracao` | `oracao` (`OracaoEscrita` ou `OracaoDoSite`) | Uma oração no meio do texto, para rezar ali. |

Uma oração da lição é escrita nela (`OracaoEscrita`: `titulo` e `paragrafos`, como uma jaculatória) ou é uma das orações da tela Orações (`OracaoDoSite`: só o `id`, ex.: `ave-maria`), de onde vêm o nome e o texto.

O que a pessoa escreve em `O que senti` fica no navegador dela (`localStorage`), na chave `consagra-te:anotacao:<número>` (ex.: `consagra-te:anotacao:1`); com o texto apagado, a chave sai. Nada vai para fora do aparelho.

### Textos da página inicial (`apresentacao/apresentacaoDados`)

| Constante | Conteúdo |
|---|---|
| `PASSOS_CAMINHO` | Os três passos da seção "O caminho": `titulo`, `texto` e `Icone` (os três cartões têm a mesma cor). |
| `CONTEUDOS_SITE` | Os dois cartões da seção "No site" (Lições e Orações): `titulo`, `texto`, `numero` (de `TOTAL_LICOES` e de `ORACOES.length`) e `destino` (a tela). |
| `CITACAO` | A frase da faixa do meio (`frase`) e a fonte dela (`fonte`). |

### Textos de Quem somos (`quemSomos/quemSomosDados`)

| Constante | Conteúdo |
|---|---|
| `SECOES_QUEM_SOMOS` | As seções de texto, na ordem: `id` (único, usado no id do título), `titulo`, `paragrafos` e, quando há, `fecho` (a frase final, em destaque). |
| `AUTOR` | Quem faz o site: `nome`, `iniciais` (no círculo), `papel` e `texto`. |

## Regras em constantes

| Constante | Valor | Onde | Para quê |
|---|---|---|---|
| `TOTAL_LICOES` | `34` | `licoes/licoesDados` | Quantas lições a apostila tem (a grade, a caixa e o `Lição N de 34` das lições, e o cartão da página inicial). |
| `ITENS_MENU` | Início, Lições e Orações | `compartilhado/marcacaoMenu` | Os itens do menu e do rodapé, na ordem. |
| `CONTATOS` | Instagram (`luisnanddo`) e e-mail | `compartilhado/contatos` | As formas de contato do rodapé e de Quem somos, na ordem, com o endereço de cada uma. |
| `EMAIL_CONTATO` | `77luisnando@gmail.com` | `compartilhado/contatos` | O e-mail do contato (link `mailto:`). |
| `GRUPOS_RODAPE` | Explorar e Saiba mais | `compartilhado/rodape` | Os grupos de links do rodapé (cada link com a sua tela). |
| `NOME_DO_SITE` | `Consagra-te` | `compartilhado/useTituloPagina` | O nome no título da aba (`Título · Consagra-te`). |
| `PORTA_DO_SITE` | `5190` | `frontend/vite.config.js` | A porta do `npm run dev`, só do Consagra-te. |
| `engines.node` | `>=24.15.0` | `package.json` da raiz | A versão do Node que todos os computadores usam; o `npm run dev` avisa quando é anterior. |

## Rotas

| Constante | Caminho | Tela |
|---|---|---|
| `ROTA_INICIO` | `/` | Página inicial (`telas/inicio`) |
| `ROTA_LICOES` | `/licoes` | Lições (`telas/licoes`) |
| `ROTA_LICAO` | `/licoes/:numero` | Cada lição (`telas/licao`); `rotaDaLicao(numero)` monta `/licoes/1`. Número fora de 1 a 34 é página não encontrada. |
| `ROTA_ORACOES` | `/oracoes` | Orações (`telas/oracoes`); `rotaDaOracao(id)` monta `/oracoes#id` |
| `ROTA_QUEM_SOMOS` | `/quem-somos` | Quem somos (`telas/quemSomos`), aberta pelo rodapé |
| — | qualquer outro | Página não encontrada (`telas/naoEncontrada`) |

Âncoras da página inicial: `#caminho`, `#no-site` e `#comece`.

## Variáveis de tema

Em `frontend/src/estilos/global.css`, com os valores do tema escuro do CSS do bible.com (as versões `dm`, quando há). O tema escuro é o único.

| Variável | Valor | Uso |
|---|---|---|
| `--color-background` | `#121212` | Fundo da página |
| `--color-surface-subtle` | `#1c1a1a` | Cartões das orações, quadro da chamada, rodapé e hover do menu |
| `--color-surface-forte` | `#232121` | Faixa da citação e fundo da arte da abertura |
| `--color-text` | `#ffffff` | Texto principal |
| `--color-text-muted` | `#bfbdbd` | Texto secundário (10:1 com o fundo) |
| `--color-border` | `#353333` | Bordas e linhas |
| `--color-border-strong` | `#828080` | Contorno do botão secundário (3:1 com o fundo) |
| `--color-inverse` / `--color-on-inverse` | `#ffffff` / `#121212` | Botão principal e item atual do menu |
| `--color-focus` | `#ffffff` | Contorno do foco do teclado |
| `--color-menu-fundo` | `#121212` a 86% | Fundo do menu fixo, com desfoque |
| `--color-marca` | `#f04c59` | Itálico dos títulos grandes, círculo da arte da abertura e destaque dos cartões (5:1 com o fundo) |
| `--color-sobre-destaque` | `#121212` | O ícone sobre o círculo do destaque |
| `--raio-pilula` / `--raio-cartao` / `--raio-quadro` | `999px` / `24px` / `32px` | Botões e pílulas, cartões, quadros grandes |
| `--conteudo-largura` / `--conteudo-margem` | `1140px` / `clamp(16px, 4vw, 40px)` | Largura e margem do conteúdo |
| `--menu-altura` | `68px` (`104px` até 380px, com o menu em duas linhas) | Altura do menu (e o espaço acima das âncoras) |
| `--fonte-titulo` | `Playfair Display Variable` | Títulos grandes (seminegrito), nome do site, números e citação |
| `--fonte-base` | `Inter Variable` | Texto do site |
| `--fonte-leitura` | `Source Serif 4 Variable` | Texto das orações (e das lições) |

A classe `.cor-cartao`, a mesma em todos os cartões, define `--cor-fundo` (a superfície `#1c1a1a` misturada com 14% do cinza `#828080`, por `color-mix`) e `--cor-destaque` (o vermelho da marca, no número e no círculo do ícone).

## Mapa dos módulos

| Módulo | O que tem |
|---|---|
| `src/main.tsx` | Abre o site: as fontes, o CSS global, o roteador e o `App`. |
| `src/App.tsx` | As rotas e a rolagem a cada navegação. |
| `src/rotas.ts` | Os caminhos das rotas. |
| `src/telas/*` | Uma pasta por tela, só composição. |
| `componentes/apresentacao` | Os textos, as seções, a arte da coroa de estrelas e o aparecer em sequência da página inicial. |
| `componentes/licoes` | Os dados das lições, a grade, a caixa para trocar de lição, o texto com as orações no meio, a oração da lição, o espaço `O que senti` (e o que fica guardado no navegador) e a lição anterior e a próxima. |
| `componentes/oracoes` | Os textos das orações, a lista que abre e fecha e quais estão abertas. |
| `componentes/quemSomos` | Os textos de Quem somos, as seções de texto e o cartão do autor com os contatos. |
| `componentes/compartilhado` | Layout, menu (e a regra do item atual), nome do site (`marca`), letras que rolam (`textoQueRola`), rodapé, contatos, ícone do Instagram, topo das telas, pular para o conteúdo, título da aba, revelar ao rolar, rolagem suave e rolagem a cada navegação. |
| `src/configuracaoTestes.ts` | O que o jsdom não tem, para os testes das telas. |
| `scripts/preparar.mjs` | O acerto do computador: git, Node e dependências. |
| `scripts/dev.mjs` | O acerto e o site no ar (`npm run dev`). |
| `scripts/gerar-arte.mjs` | Gera a arte a partir do `M` da `Playfair Display` 600 (`npm run arte`): a coroa animada e a parada (`apresentacao/coroaEstrelas`) e o ícone da aba (`public/favicon.svg`). |
