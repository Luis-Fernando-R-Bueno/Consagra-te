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

Nada. O site não tem servidor, não guarda nada no navegador e não acessa nenhum serviço de fora: as fontes e os ícones vêm do próprio site. Quais orações estão abertas vale só enquanto a página está aberta.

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

Ainda não há lições no site. `TOTAL_LICOES` (`licoes/licoesDados`) guarda quantas a apostila tem. O formato de cada lição será decidido com a primeira digitada (ver `Conteúdo da apostila` em `docs/ideias.md`).

### Textos da página inicial (`apresentacao/apresentacaoDados`)

| Constante | Conteúdo |
|---|---|
| `PASSOS_CAMINHO` | Os três passos da seção "O caminho": `titulo`, `texto`, `cor` (da paleta expressiva) e `Icone`. |
| `CONTEUDOS_SITE` | Os três cartões da seção "No site": `titulo`, `texto`, `cor`, `Icone` e, quando há, `numero` (de `TOTAL_LICOES` e de `ORACOES.length`), `destino` (a tela; sem ele, o cartão não é link) e `etiqueta` (ex.: `Em breve`). |
| `CITACAO` | A frase da faixa do meio (`frase`) e a fonte dela (`fonte`). |

## Regras em constantes

| Constante | Valor | Onde | Para quê |
|---|---|---|---|
| `TOTAL_LICOES` | `34` | `licoes/licoesDados` | Quantas lições a apostila tem (selo da tela Lições, aviso e cartão da página inicial). |
| `ITENS_MENU` | Início, Lições e Orações | `compartilhado/marcacaoMenu` | Os itens do menu e do rodapé, na ordem. |
| `NOME_DO_SITE` | `Consagra-te` | `compartilhado/useTituloPagina` | O nome no título da aba (`Título · Consagra-te`). |
| `PORTA_DO_SITE` | `5190` | `frontend/vite.config.js` | A porta do `npm run dev`, só do Consagra-te. |
| `engines.node` | `>=24.15.0` | `package.json` da raiz | A versão do Node que todos os computadores usam; o `npm run dev` avisa quando é anterior. |

## Rotas

| Constante | Caminho | Tela |
|---|---|---|
| `ROTA_INICIO` | `/` | Página inicial (`telas/inicio`) |
| `ROTA_LICOES` | `/licoes` | Lições (`telas/licoes`) |
| `ROTA_ORACOES` | `/oracoes` | Orações (`telas/oracoes`); `rotaDaOracao(id)` monta `/oracoes#id` |
| — | qualquer outro | Página não encontrada (`telas/naoEncontrada`) |

Âncoras da página inicial: `#caminho`, `#no-site` e `#comece`.

## Variáveis de tema

Em `frontend/src/estilos/global.css`, com os valores do CSS do bible.com.

| Variável | Valor | Uso |
|---|---|---|
| `--color-background` | `#ffffff` | Fundo da página |
| `--color-surface-subtle` | `#f6f4f4` | Cartões das orações, selos e hover do menu |
| `--color-surface-quente` | `#f6efee` | Faixa da citação e fundo da arte da abertura |
| `--color-text` | `#121212` | Texto principal |
| `--color-text-muted` | `#636161` | Texto secundário |
| `--color-border` | `#edebeb` | Bordas e linhas |
| `--color-border-strong` | `#828080` | Contorno do botão secundário (3:1 com o branco) |
| `--color-inverse` / `--color-on-inverse` | `#121212` / `#ffffff` | Botão principal, item atual do menu e quadro da chamada |
| `--color-focus` | `#121212` | Contorno do foco do teclado |
| `--color-menu-fundo` | branco a 86% | Fundo do menu fixo, com desfoque |
| `--color-marca` | `#ff3d4d` | Símbolo da marca, ponto dos selos e itálico dos títulos grandes |
| `--color-azul-10` a `--color-azul-50` | `#e7f2fd` a `#1c2a3b` | Cartões azuis e o círculo da arte |
| `--color-amarelo-10` / `-30` | `#fef5eb` / `#f19c33` | Cartões amarelos e as estrelas da arte |
| `--color-roxo-10` / `-30` | `#f2eef3` / `#79518a` | Cartões roxos |
| `--color-magenta-10` / `-30` | `#f5eaee` / `#992c55` | Cartões magenta |
| `--color-verde-10` / `-30` | `#eef6f0` / `#57a16c` | Reservado para cartões verdes |
| `--raio-pilula` / `--raio-cartao` / `--raio-quadro` | `999px` / `24px` / `32px` | Botões e pílulas, cartões, quadros grandes |
| `--conteudo-largura` / `--conteudo-margem` | `1140px` / `clamp(16px, 4vw, 40px)` | Largura e margem do conteúdo |
| `--menu-altura` | `68px` | Altura do menu (e o espaço acima das âncoras) |
| `--fonte-titulo` | `Instrument Serif` | Títulos grandes, marca, números e citação |
| `--fonte-base` | `Inter Variable` | Texto do site |
| `--fonte-leitura` | `Source Serif 4 Variable` | Texto das orações (e das lições) |

As classes `.cor-azul`, `.cor-amarelo`, `.cor-roxo`, `.cor-magenta` e `.cor-verde` definem `--cor-fundo` (o tom claro) e `--cor-destaque` (o tom médio) de cada cartão.

## Mapa dos módulos

| Módulo | O que tem |
|---|---|
| `src/main.tsx` | Abre o site: as fontes, o CSS global, o roteador e o `App`. |
| `src/App.tsx` | As rotas e a rolagem a cada navegação. |
| `src/rotas.ts` | Os caminhos das rotas. |
| `src/telas/*` | Uma pasta por tela, só composição. |
| `componentes/apresentacao` | Os textos, as seções, a arte da coroa de estrelas e o aparecer em sequência da página inicial. |
| `componentes/licoes` | O total de lições e o aviso de lições vazias. |
| `componentes/oracoes` | Os textos das orações, a lista que abre e fecha e quais estão abertas. |
| `componentes/compartilhado` | Layout, menu (e a regra do item atual), marca, rodapé, topo das telas, pular para o conteúdo, título da aba, revelar ao rolar, rolagem suave e rolagem a cada navegação. |
| `src/configuracaoTestes.ts` | O que o jsdom não tem, para os testes das telas. |
| `scripts/preparar.mjs` | O acerto do computador: git, Node e dependências. |
| `scripts/dev.mjs` | O acerto e o site no ar (`npm run dev`). |
