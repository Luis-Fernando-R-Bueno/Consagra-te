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

Nada. O site não tem servidor, não guarda nada no navegador e não acessa nenhum serviço de fora.

## Conteúdos

Ainda não há conteúdos no site. As lições, as orações e as curiosidades entram quando o formato for decidido (ver `Conteúdo da apostila` em `docs/ideias.md`).

## Regras em constantes

| Constante | Valor | Onde | Para quê |
|---|---|---|---|
| `NOME_DO_SITE` | `Consagra-te` | `compartilhado/useTituloPagina` | O nome no título da aba (`Título · Consagra-te`). |
| `PORTA_DO_SITE` | `5190` | `frontend/vite.config.js` | A porta do `npm run dev`, só do Consagra-te. |
| `engines.node` | `>=24.15.0` | `package.json` da raiz | A versão do Node que todos os computadores usam; o `npm run dev` avisa quando é anterior. |

## Rotas

| Constante | Caminho | Tela |
|---|---|---|
| `ROTA_INICIO` | `/` | Página inicial (`telas/inicio`) |
| — | qualquer outro | Página não encontrada (`telas/naoEncontrada`) |

## Variáveis de tema

Em `frontend/src/estilos/global.css`. Provisórias, até a identidade visual ser decidida.

| Variável | Valor | Uso |
|---|---|---|
| `--color-background` | `#ffffff` | Fundo da página |
| `--color-surface-subtle` | `#f5f5f2` | Fundo de blocos discretos |
| `--color-text` | `#141414` | Texto principal |
| `--color-text-muted` | `#595959` | Texto secundário |
| `--color-border` | `#e4e4e0` | Bordas |
| `--color-focus` | `#1f4e8c` | Contorno do foco do teclado |
| `--conteudo-largura` | `1100px` | Largura máxima do conteúdo |
| `--conteudo-margem` | `clamp(16px, 4vw, 40px)` | Margem lateral do conteúdo |
| `--fonte-base` | fontes do sistema | Fonte do site |

## Mapa dos módulos

| Módulo | O que tem |
|---|---|
| `src/main.tsx` | Abre o site: o CSS global, o roteador e o `App`. |
| `src/App.tsx` | As rotas e o layout de cada uma. |
| `src/rotas.ts` | Os caminhos das rotas. |
| `src/telas/*` | Uma pasta por tela, só composição. |
| `src/componentes/compartilhado/layoutPrincipal` | O layout de todas as telas. |
| `src/componentes/compartilhado/useTituloPagina` | O título da aba. |
| `src/configuracaoTestes.ts` | O que o jsdom não tem, para os testes das telas. |
| `scripts/preparar.mjs` | O acerto do computador: git, Node e dependências. |
| `scripts/dev.mjs` | O acerto e o site no ar (`npm run dev`). |
