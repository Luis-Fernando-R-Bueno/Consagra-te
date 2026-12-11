# Dicionário de Dados - Consagra-te

## Escopo

Este documento responde **que dados o site usa, como eles são e onde ficam**. Ele cobre:

- o que o site guarda (e o que não guarda);
- os conteúdos (lições, orações, curiosidades e as leituras do dia) e os campos de cada um;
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

O site não tem servidor, e as fontes e os ícones vêm do próprio site. O único serviço de fora é a API Liturgia Diária, que o navegador chama ao abrir a tela Evangelho do dia, só para ler as leituras do dia (nada da pessoa vai junto; ver `Leituras do dia`, abaixo). A única coisa que ele guarda é o que a pessoa escreve em `O que senti`, em cada lição, no navegador dela (`localStorage`; ver `Lições`, abaixo), e isso não sai do aparelho. Quais orações estão abertas e as leituras já buscadas valem só enquanto a página está aberta.

## Conteúdos

### Oração (`Oracao`, em `oracoes/oracoesDados`)

| Campo | Tipo | Conteúdo |
|---|---|---|
| `id` | texto | O id no HTML e a âncora do endereço (ex.: `ave-maria` em `/oracoes#ave-maria`). Letras minúsculas, números e hífens; único. Não muda depois de publicado, porque pode estar em links e nas lições. |
| `titulo` | texto | O nome da oração (ex.: `Ave-Maria`). |
| `descricao` | texto | Uma frase sobre a oração, mostrada com ela fechada. |
| `paragrafos` | lista de textos | O texto, um parágrafo por item; versículo e resposta (`V.` e `R.`) em parágrafos próprios. O último termina com `Amém.`. |

`ORACOES` tem as 10 orações, na ordem da tela, que é a alfabética pelo título (um teste confere): `ave-maria`, `creio`, `gloria`, `lembrai-vos`, `o-meu-jesus`, `o-senhora-minha`, `pai-nosso`, `salve-rainha`, `santo-anjo` e `sinal-da-cruz`. Todas terminam com `Amém`, menos o `Ó meu Jesus`, rezado dentro do terço (outro teste confere). Uma oração nova entra no lugar dela na ordem alfabética. Os textos são os usados no Brasil; o Pai-Nosso segue a 3ª edição do Missal Romano (2023).

### Lições

Em `licoes/licoesDados`. `TOTAL_LICOES` guarda quantas a apostila tem. O nome de cada lição (`TITULOS_LICOES`) e o texto dela (`CONTEUDOS_LICOES`) ficam separados: os nomes das 34 já estão no site, e os textos entram aos poucos, conforme são digitados. Por enquanto, `CONTEUDOS_LICOES` tem só o texto de **exemplo** da lição 1, escrito só para ver o formato da tela; ele sai quando as lições da apostila entrarem (ver `Conteúdo da apostila` em `docs/ideias.md`).

O nome de cada lição (`TituloLicao`), como no sumário da apostila. `TITULOS_LICOES` tem as 34, em ordem:

| Campo | Tipo | Conteúdo |
|---|---|---|
| `numero` | número | De 1 a `TOTAL_LICOES`; único e em ordem. É também o endereço (`/licoes/1`). |
| `titulo` | texto | O título da lição, com o capítulo nas lições do mesmo tema, em sequência, separado do tema por um travessão (ex.: `Verdades fundamentais — Capítulo I` a `Capítulo VI`). Único. |
| `subtitulo` | texto, opcional | O que vem entre parênteses no sumário da apostila (ex.: `Pertencemos a Jesus e a Maria na qualidade de escravos`). Aparece só no topo da tela da lição. |

O texto de uma lição (`ConteudoLicao`), em `CONTEUDOS_LICOES`, em ordem:

| Campo | Tipo | Conteúdo |
|---|---|---|
| `numero` | número | O número da lição em `TITULOS_LICOES`; um texto por lição. |
| `exemplo` | sim ou não | Texto de exemplo, escrito só para ver o formato. Não aparece na tela: marca os textos que saem quando os da apostila entrarem. |
| `blocos` | lista de `BlocoLicao` | O texto, na ordem (ver abaixo). |
| `oracaoFinal` | `OracaoEscrita` ou `OracaoDoSite` | A oração do fim, antes do espaço para escrever o que sentiu. |

`LICOES` junta os dois: as 34 lições (`Licao`), em ordem, cada uma com o nome e, quando já está no site, o texto (`conteudo`). `licaoDoNumero(numero)` devolve uma delas. A lição sem `conteudo` já tem a tela, só com o título, o subtítulo, o quadro `Medite` e o espaço `O que senti`.

Cada bloco (`BlocoLicao`) tem um `tipo`:

| `tipo` | Campos | O que é |
|---|---|---|
| `paragrafo` | `texto` | Um parágrafo. |
| `citacao` | `texto` e `fonte` | Uma citação da Bíblia ou de um santo (ex.: `Romanos 12,2`). |
| `oracao` | `oracao` (`OracaoEscrita` ou `OracaoDoSite`) | Uma oração no meio do texto, para rezar ali. |

Uma oração da lição é escrita nela (`OracaoEscrita`: `titulo` e `paragrafos`, como uma jaculatória) ou é uma das orações da tela Orações (`OracaoDoSite`: só o `id`, ex.: `ave-maria`), de onde vêm o nome e o texto.

O quadro `Medite`, igual em todas as lições, não é um bloco: a tela o põe sozinha, depois do texto. Os textos dele ficam em `licoesDados`: `ORACAO_DO_MEDITE` (a `ave-maria` da tela Orações, de onde vem só o nome), `SAUDACOES_DO_MEDITE` (as três saudações, sem os dois-pontos, que a tela põe) e `RESPOSTA_DAS_SAUDACOES` (`Ave Maria…`, o que vem depois de cada saudação).

O que a pessoa escreve em `O que senti` fica no navegador dela (`localStorage`), na chave `consagra-te:anotacao:<número>` (ex.: `consagra-te:anotacao:1`); com o texto apagado (ou só com espaços), a chave sai. Uma aba avisa as outras abertas do site quando a anotação muda. Se o navegador bloquear o armazenamento, o texto vale só enquanto a página estiver aberta. Nada vai para fora do aparelho.

### Textos da página inicial (`apresentacao/apresentacaoDados`)

| Constante | Conteúdo |
|---|---|
| `PASSOS_CAMINHO` | Os três passos da seção "O caminho": `titulo`, `texto` e `Icone` (os três cartões têm a mesma cor). |
| `CONTEUDOS_SITE` | Os dois cartões da seção "No site" (Lições e Orações): `titulo`, `texto`, `numero` (de `TOTAL_LICOES` e de `ORACOES.length`) e `destino` (a tela). |
| `CITACAO` | A frase da faixa do meio (`frase`) e a fonte dela (`fonte`). |

### Leituras do dia (`LeiturasDoDia`, `Leitura` e `Salmo`, em `evangelho/leiturasDados`)

Não ficam no site: vêm a cada dia da API Liturgia Diária (`GET https://liturgia.up.railway.app/v2/?dia=10&mes=12&ano=2026`), que traz a liturgia da CNBB. Da resposta, a tela usa `data`, `liturgia` e o primeiro item de `leituras.primeiraLeitura`, `leituras.salmo`, `leituras.segundaLeitura` e `leituras.evangelho` (alguns dias trazem mais de uma opção); `extrairLeituras` confere esses campos e, sem o Evangelho, a tela mostra o aviso de erro. O dia pedido é o de hoje no horário de Brasília (`dataDeHoje`, em `America/Sao_Paulo`).

**`LeiturasDoDia`**

| Campo | Tipo | Obrigatório | Regra |
|---|---|---|---|
| `data` | `string` | sim | O dia por extenso (`10 de dezembro de 2026`), feito do `10/12/2026` da API por `dataPorExtenso`. |
| `liturgia` | `string` | sim | O dia na liturgia (ex.: `5ª feira da 2ª Semana do Advento`). |
| `primeiraLeitura` | `Leitura` | não | Vem todo dia; se faltar, a tela mostra só o resto. |
| `salmo` | `Salmo` | não | O salmo responsorial; vem todo dia. |
| `segundaLeitura` | `Leitura` | não | Só nos domingos e nas solenidades; nos outros dias a API manda a lista vazia. |
| `evangelho` | `Leitura` | sim | Sem ele, a resposta não vale. |

**`Leitura`**

| Campo | Tipo | Obrigatório | Regra |
|---|---|---|---|
| `referencia` | `string` | sim | Ex.: `Is 41,13-20`. |
| `titulo` | `string` | sim | Ex.: `Leitura do livro do profeta Isaías`; sem ele, `Primeira leitura`, `Segunda leitura` ou `Proclamação do Evangelho de Jesus Cristo`. |
| `texto` | `string` | sim | O texto, às vezes com quebras de linha entre os parágrafos (`dividirParagrafos`) e com o número de cada versículo colado na palavra seguinte (`15Quem tem ouvidos`); `dividirVersiculos` separa os números, e os seguidos de espaço, pontuação, `ª` ou `º` ficam no texto. |

**`Salmo`**

| Campo | Tipo | Obrigatório | Regra |
|---|---|---|---|
| `referencia` | `string` | sim | Ex.: `Sl 144(145)`. |
| `refrao` | `string` | não | O refrão que o povo responde (ex.: `Misericórdia e piedade é o Senhor!`), no lugar do título. |
| `texto` | `string` | sim | As estrofes, separadas por quebras de linha e começando com um travessão (`– Ó meu Deus`); `dividirEstrofes` põe uma por parágrafo, sem o travessão. |

### Textos de Quem somos (`quemSomos/quemSomosDados`)

| Constante | Conteúdo |
|---|---|
| `SECOES_QUEM_SOMOS` | As seções de texto, na ordem: `id` (único, usado no id do título), `titulo`, `paragrafos` e, quando há, `fecho` (a frase final, em destaque). |
| `AUTOR` | Quem faz o site: `nome`, `iniciais` (no círculo), `papel` e `texto`. |

## Regras em constantes

| Constante | Valor | Onde | Para quê |
|---|---|---|---|
| `TOTAL_LICOES` | `34` | `licoes/licoesDados` | Quantas lições a apostila tem (a grade, a caixa e o `Lição N de 34` das lições, e o cartão da página inicial). |
| `ITENS_MENU` | Início, Evangelho, Orações e Lições | `compartilhado/marcacaoMenu` | Os itens do menu e do rodapé, na ordem. |
| `CONTATOS` | Instagram (`luisnanddo`) e e-mail | `compartilhado/contatos` | As formas de contato do rodapé e de Quem somos, na ordem, com o endereço de cada uma. |
| `EMAIL_CONTATO` | `77luisnando@gmail.com` | `compartilhado/contatos` | O e-mail do contato (link `mailto:`). |
| `GRUPOS_RODAPE` | Explorar e Saiba mais | `compartilhado/rodape` | Os grupos de links do rodapé (cada link com a sua tela). |
| `NOME_DO_SITE` | `Consagra-te` | `compartilhado/useTituloPagina` | O nome no título da aba (`Título · Consagra-te`). |
| `TITULOS_DAS_TELAS` | Lições, Orações, Evangelho do dia, Quem somos e Página não encontrada | `compartilhado/useTituloPagina` | O título de cada tela na aba e nas páginas geradas no build; o de cada lição vem de `tituloDaLicao` (`Lição 1: Maria no desígnio de Deus`). |
| `ENDERECO_DO_SITE` | `https://consagrate.vercel.app` | `src/paginas.ts` | O endereço do site publicado, no `canonical`, no `og:url`, no sitemap, no `robots.txt` e no `llms.txt`. |
| `DESCRICAO_DO_SITE` | `A consagração a Nossa Senhora, lição por lição, aberta a todos.` | `compartilhado/useTituloPagina` | A frase que resume o site: no rodapé e na descrição da página inicial (e da 404) para buscadores e prévias de link. |
| `PAGINAS` | as 39 páginas | `src/paginas.ts` | Cada endereço gerado no build, com `rota`, `nome` (no `llms.txt`), `titulo` (da aba) e `descricao`; a de cada lição traz o título e o subtítulo dela. A 404 fica em `PAGINA_NAO_ENCONTRADA`. |
| `ENDERECO_DA_API` | `https://liturgia.up.railway.app/v2/` | `evangelho/leiturasDados` | De onde vêm as leituras do dia; o mesmo endereço (sem o `/v2/`) está no `connect-src` do `frontend/vercel.json`. |
| `ENDERECO_DA_LITURGIA_CNBB` | `https://www.cnbb.org.br/liturgia-diaria/` | `evangelho/leiturasDados` | A fonte dos textos, citada embaixo das leituras, e onde ler quando a API não responde. |
| `TEMPO_MAXIMO_MS` | `15000` | `evangelho/useLeiturasDoDia` | Quanto esperar a API antes do aviso de erro (o servidor dela dorme e pode demorar a acordar). |
| `PORTA_DO_SITE` | `5190` | `frontend/vite.config.js` | A porta do `npm run dev`, só do Consagra-te. |
| `engines.node` | `>=24.15.0` | `package.json` da raiz | A versão do Node que todos os computadores usam; o `npm run dev` avisa quando é anterior. |

## Rotas

| Constante | Caminho | Tela |
|---|---|---|
| `ROTA_INICIO` | `/` | Página inicial (`telas/inicio`) |
| `ROTA_LICOES` | `/licoes` | Lições (`telas/licoes`) |
| `ROTA_LICAO` | `/licoes/:numero` | Cada lição (`telas/licao`); `rotaDaLicao(numero)` monta `/licoes/1`. Número fora de 1 a 34 é página não encontrada. |
| `ROTA_ORACOES` | `/oracoes` | Orações (`telas/oracoes`); `rotaDaOracao(id)` monta `/oracoes#id` |
| `ROTA_EVANGELHO` | `/evangelho` | Evangelho do dia (`telas/evangelho`) |
| `ROTA_QUEM_SOMOS` | `/quem-somos` | Quem somos (`telas/quemSomos`), aberta pelo rodapé |
| — | qualquer outro | Página não encontrada (`telas/naoEncontrada`) |

Âncoras da página inicial: `#caminho`, `#no-site` e `#comece`.

## Variáveis de tema

Em `frontend/src/estilos/global.css`, com os valores do tema escuro do CSS do bible.com (as versões `dm`, quando há). O tema escuro é o único.

| Variável | Valor | Uso |
|---|---|---|
| `--color-background` | `#121212` | Fundo da página |
| `--color-surface-subtle` | `#1c1a1a` | Cartões das orações e das lições (a grade, `Lição anterior` e `Próxima lição` e a oração da lição), quadro da chamada, rodapé e hover do menu |
| `--color-surface-forte` | `#232121` | Faixa da citação e fundo da arte da abertura |
| `--color-text` | `#ffffff` | Texto principal |
| `--color-text-muted` | `#bfbdbd` | Texto secundário (10:1 com o fundo) |
| `--color-border` | `#353333` | Bordas e linhas |
| `--color-border-strong` | `#828080` | Contorno do botão secundário (3:1 com o fundo) |
| `--color-inverse` / `--color-on-inverse` | `#ffffff` / `#121212` | Botão principal e item atual do menu |
| `--color-focus` | `#ffffff` | Contorno do foco do teclado |
| `--color-menu-fundo` | `#121212` a 86% | Fundo do menu fixo, com desfoque |
| `--color-marca` | `#f04c59` | Itálico dos títulos grandes, `-te` do nome do site no menu e no rodapé, círculo da arte da abertura e destaque dos cartões (5:1 com o fundo) |
| `--color-sobre-destaque` | `#121212` | O ícone sobre o círculo do destaque |
| `--raio-pilula` / `--raio-cartao` / `--raio-quadro` | `999px` / `24px` / `32px` | Botões e pílulas, cartões, quadros grandes |
| `--conteudo-largura` / `--conteudo-margem` | `1140px` / `clamp(16px, 4vw, 40px)` | Largura e margem do conteúdo |
| `--menu-altura` | `68px` (`104px` até 480px, com o menu em duas linhas) | Altura do menu (e o espaço acima das âncoras) |
| `--fonte-titulo` | `Playfair Display Variable` | Títulos grandes (seminegrito), nome do site, números e citação |
| `--fonte-base` | `Inter Variable` | Texto do site |
| `--fonte-leitura` | `Source Serif 4 Variable` | Texto das orações (e das lições) |

A classe `.cor-cartao`, a mesma nos cartões cinza da página inicial, define `--cor-fundo` (a superfície `#1c1a1a` misturada com 14% do cinza `#828080`, por `color-mix`) e `--cor-destaque` (o vermelho da marca, no número e no círculo do ícone).

## Mapa dos módulos

| Módulo | O que tem |
|---|---|
| `src/main.tsx` | Abre o site: as fontes, o CSS global, o roteador e o `App`; assume a página gerada no build quando ela é do endereço aberto. |
| `src/App.tsx` | As rotas e a rolagem a cada navegação. |
| `src/rotas.ts` | Os caminhos das rotas. |
| `src/paginas.ts` | As páginas geradas no build: a lista, o arquivo de cada uma, o HTML montado e o `sitemap.xml`, o `robots.txt` e o `llms.txt`. |
| `src/entradaServidor.tsx` | A entrada do build das páginas (`vite build --ssr`): o HTML da tela de cada endereço. |
| `frontend/gerarPaginas.mjs` | Depois do build, grava as páginas geradas em `dist`. |
| `public/sem-javascript.css` | Só sem JavaScript: mostra o que espera uma animação. |
| `src/telas/*` | Uma pasta por tela, só composição. |
| `componentes/apresentacao` | Os textos, as seções, a arte da coroa de estrelas e o aparecer em sequência da página inicial. |
| `componentes/licoes` | Os dados das lições, a grade, a caixa para trocar de lição, o texto com as orações no meio, a oração da lição, o espaço `O que senti` (e o que fica guardado no navegador) e a lição anterior e a próxima. |
| `componentes/oracoes` | Os textos das orações, a lista que abre e fecha e quais estão abertas. |
| `componentes/evangelho` | Os dados das leituras do dia (o dia, o endereço da API, a leitura da resposta, os parágrafos, as estrofes do salmo e os versículos), a busca no navegador (`useLeiturasDoDia`) e as leituras (`leiturasDoDia`), com o aviso enquanto busca e o de erro. |
| `componentes/quemSomos` | Os textos de Quem somos, as seções de texto e o cartão do autor com os contatos. |
| `componentes/compartilhado` | Layout, menu (e a regra do item atual), nome do site (`marca`), letras que rolam (`textoQueRola`), rodapé, contatos, ícone do Instagram, topo das telas, pular para o conteúdo, título da aba, revelar ao rolar, rolagem suave e rolagem a cada navegação. |
| `src/configuracaoTestes.ts` | O que o jsdom não tem, para os testes das telas. |
| `scripts/preparar.mjs` | O acerto do computador: git, Node e dependências. |
| `scripts/dev.mjs` | O acerto e o site no ar (`npm run dev`). |
| `scripts/gerar-arte.mjs` | Gera a arte a partir do `M` da `Playfair Display` 600 (`npm run arte`): a coroa animada e a parada (`apresentacao/coroaEstrelas`) e o ícone da aba (`public/favicon.svg`). |
