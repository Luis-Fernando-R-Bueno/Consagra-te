# Debates e decisões - Consagra-te

Este arquivo guarda os debates já fechados: o que foi decidido, **por quê** e o que foi descartado. O objetivo é que, no futuro, dê para entender o motivo de cada escolha sem precisar lembrar da conversa.

## Regras deste arquivo

- **Este arquivo não é um histórico de registros.** Cada decisão descreve o que vale **hoje**. Quando uma decisão muda, ela é reescrita no lugar: o texto passa a dizer o que vale agora, e a versão anterior entra em **Descartado**, com o motivo da troca. Não se acumulam linhas de "revista em", e uma mudança feita e desfeita no mesmo dia só fica registrada se o motivo de desfazer ajuda a entender a decisão atual.
- Cada decisão tem **Decisão** e **Por quê** e, quando houver:
  - **Descartado:** as alternativas que perderam, inclusive as versões anteriores, e o motivo;
  - **Escolhas da implementação:** o que foi decidido ao implementar, sem debate com o usuário;
  - **Em aberto:** só o que continua aberto. Cada item também está em `docs/ideias.md`; quando ele é resolvido, a linha sai daqui e de lá.
- **Data:** quando a decisão foi tomada e, se ela mudou depois, a data da versão atual.
- Quando o motivo não foi dito na época, a decisão diz `motivo não registrado`, em vez de inventar um.
- Os debates **abertos** ficam em `docs/ideias.md`. Quando um deles fecha, sai de lá e entra aqui, com o motivo.
- O que foi feito no código, arquivo por arquivo, não entra aqui: isso fica no git (commits). A descrição do estado atual fica em `docs/sobre o projeto.md` e em `docs/dicionário de dados.md`.

## Índice

- [Produto](#produto)
- [Telas](#telas)
- [Visual](#visual)
- [Técnica e organização](#técnica-e-organização)

## Produto

### A apostila da consagração como site

- **Decisão:** transformar a apostila da formação Consagra-te, de consagração a Nossa Senhora no caminho de São Luís Maria Grignion de Montfort (34 lições, além de orações e curiosidades), num site com o nome dela. O usuário está fazendo a formação, mas não a criou: o site só leva o material dela para a internet, e nenhum texto do site o apresenta como criador do Consagra-te. A apostila é física: o usuário vai digitar as lições aos poucos, e o site vai ao ar antes, com a página inicial e as orações.
- **Por quê:** facilitar o acesso à apostila e levar a consagração a mais pessoas (pedido do usuário, que está fazendo o processo com ela). Sobre o texto: "A apostila é física e provavelmente eu vou digitalizar com o tempo as lições". Sobre o nome: "Vale dizer que 'Consagra-te' é uma formação, eu não estipulei ela, apenas tornei como um site".
- **Em aberto:** quem tem os direitos sobre o texto e como cada lição é organizada (ver `Conteúdo da apostila` em `docs/ideias.md`).
- **Data:** 09/12/2026.

### Site público, sem conta

- **Decisão:** todo o conteúdo é aberto, sem login nem cadastro.
- **Por quê:** decisão do usuário ("fazendo tudo de maneira pública"): qualquer pessoa com o link pode fazer a consagração.
- **Em aberto:** se o site guarda no navegador o andamento de cada pessoa (ver `Andamento da consagração` em `docs/ideias.md`).
- **Data:** 09/12/2026.

## Telas

### Menu com Início, Evangelho, Orações e Lições

- **Decisão:** um menu "extremamente básico", fixo no topo: o nome `Consagra-te`, só escrito, à esquerda, em serifa itálica, como a palavra em itálico dos títulos grandes, com o `-te` em vermelho (o mesmo no rodapé), e quatro itens (`Início`, `Evangelho`, `Orações` e `Lições`) no centro, o da tela aberta em branco. O símbolo do site (o `M` branco num círculo vermelho) fica só no ícone da aba.
- **Por quê:** pedido do usuário ("um menu extremamente básico com a tela inicial, lições e orações"; "Centralize as opções de tela no menu"; "Remova o logo tipo, deixe apenas na guia"; "Eu pedi para tirar a logo, mas era para manter a parte escrita Consagra-te"; "Deixe a palavra Consagra-te do menu e do rodapé com o mesmo css de 'de cada vez.' na frase 'Uma lição de cada vez.'"; depois, "Melhor! Volte como estava antes e deixe apenas o '-te'" e "Deixa toda a palavra com a fonte de -te"; e, com o Evangelho do dia, "numa tela própria só com o Evangelho no Menu"; e a ordem, "Organize o Menu para ser: Início, Evangelho, Orações e Lições").
- **Descartado:**
  - a ordem `Início`, `Lições`, `Orações` e `Evangelho` (o Evangelho no fim, por ter chegado depois): o usuário pediu `Início`, `Evangelho`, `Orações` e `Lições`;
  - o símbolo com o nome à esquerda e os itens à direita, a primeira versão: o usuário pediu os itens no centro e o símbolo só na aba;
  - o menu só com os itens, sem o nome: o pedido era tirar só o símbolo, e não o nome escrito;
  - o nome inteiro em serifa branca, sem itálico, a primeira versão: o usuário pediu o estilo do itálico vermelho dos títulos;
  - o nome inteiro em itálico vermelho: o usuário achou melhor que o branco, mas preferiu o vermelho só no `-te`;
  - o `Consagra` sem itálico, com só o `-te` em itálico vermelho: o usuário pediu a palavra inteira na fonte do `-te`.
- **Escolhas da implementação:**
  - a palavra inteira fica em serifa seminegrito itálica, com o `Consagra` em branco e o `-te` em vermelho; o tamanho de cada lugar não muda (no menu, 24px no computador e 20px no celular; no rodapé, 28px), e o leitor de tela continua lendo `Consagra-te` numa palavra só;
  - os itens ficam no centro da barra inteira, e não no centro do espaço ao lado do nome;
  - sem gaveta no celular, como a do Divulga: até 640px, o nome fica à esquerda e os itens à direita, mais justos; até 480px, onde os quatro itens não cabem ao lado do nome (eles pedem uns 470px), o nome fica em cima e os itens embaixo, e até 360px os itens ficam um pouco mais juntos. Assim, a maioria dos celulares (de 360px a 430px) vê o menu em duas linhas;
  - o rodapé (`Explorar`) mostra os mesmos itens, na mesma ordem, e as páginas geradas no build (o sitemap e o `llms.txt`) seguem a ordem do menu.
- **Data:** 09/12/2026.

### Rodapé como o do Divulga

- **Decisão:** o rodapé segue o do Divulga: à esquerda, o nome do site, uma linha sobre ele e as formas de contato (Instagram e e-mail); à direita, os grupos `Explorar` (as telas do menu) e `Saiba mais` (`Quem somos`); embaixo, `© ano Consagra-te`.
- **Por quê:** pedido do usuário ("Organize o rodapé igual do Divulga, com explorar, quem somos e as formas de contato (email e instagram)").
- **Escolhas da implementação:**
  - no lugar do logotipo do Divulga entra o nome `Consagra-te` escrito, o mesmo do menu;
  - os contatos são o Instagram `luisnanddo` (abre em outra aba) e o e-mail `77luisnando@gmail.com`; o `lucide-react` não tem ícones de marcas, então o do Instagram é desenhado no mesmo traço dos outros ícones (`compartilhado/iconeInstagram`);
  - o grupo `Suporte` do Divulga ficou de fora: o pedido citou só explorar, quem somos e os contatos.
- **Data:** 09/12/2026.

### Tela Quem somos

- **Decisão:** a tela `Quem somos` (`/quem-somos`), aberta pelo rodapé, numa versão inicial: `Nossa história`, `De onde vem o conteúdo` e `Quem faz` (o autor, com os contatos).
- **Por quê:** pedido do usuário ("faça a tela quem somos (versão inicial)").
- **Escolhas da implementação:**
  - o formato segue o `Quem somos` do Divulga (a história, depois o cartão do autor com as iniciais e os contatos em pílulas), sem a missão, os valores e a chamada final, para uma primeira versão curta;
  - os textos foram escritos a partir do que o usuário contou do projeto (a formação Consagra-te que está fazendo, a apostila física e a vontade de levá-la a mais pessoas) e ficam em `quemSomos/quemSomosDados`, para ele revisar. A tela diz que o Consagra-te é uma formação e que o site não a criou, e o cartão do autor diz que ele fez o site (`Fez o site do Consagra-te`), e não a formação;
  - a `Nossa história` começa pela origem da consagração, a partir de um texto de referência que o usuário passou sobre o Tratado da Verdadeira Devoção, de São Luís Maria Grignion de Montfort ("Adicione apenas o que for útil para o consagra-te na história"). Entrou o que explica a consagração: o livro e o manuscrito redescoberto em 1842, a devoção a Maria como caminho para Jesus, a preparação de 33 dias e o `Totus Tuus` de São João Paulo II. Ficaram de fora as outras obras de Montfort, a Legião de Maria, a profecia dos "animais ferozes" e os detalhes da vida de João Paulo II;
  - a tela diz que a formação Consagra-te segue o caminho de Montfort (confirmado pelo usuário: "sim, segue o Montfort"), sem dizer como as 34 lições se dividem nos 33 dias do Tratado, que ainda não foi visto na apostila;
  - o autor é o mesmo do Divulga, com o nome completo, como no `Quem somos` de lá;
  - a fonte e os créditos da apostila ainda não entram: a tela diz que vão aparecer junto com as lições (ver `Conteúdo da apostila` em `docs/ideias.md`);
  - a tela não entra no menu, que continua com três itens: fica no `Saiba mais` do rodapé, como no Divulga.
- **Em aberto:** a revisão do texto pelo autor e os créditos da apostila (ver `Quem somos` em `docs/ideias.md`).
- **Data:** 09/12/2026.

### Página inicial no formato do Divulga

- **Decisão:** a página inicial é longa e de apresentação, com a mesma mecânica da do Divulga: o menu fixo com desfoque, os textos de cada seção subindo em sequência (desfocados na abertura), os cartões que sobem ao rolar, o quadro escuro que entra pela esquerda, a rolagem suave com a roda do mouse (Lenis), as letras que rolam nos botões do topo (ver `Letras que rolam nos botões`) e o botão com a seta no hover nos outros. As seções: a abertura, `O caminho`, `No site`, a citação e a chamada (ver `Página inicial` em `docs/sobre o projeto.md`).
- **Descartado:** o cartão `Curiosidades` na seção `No site`, que ainda não tinha tela: saiu a pedido do usuário ("retire o card de curiosidades"), e a seção ficou com os dois cartões, Lições e Orações.
- **Por quê:** pedido do usuário ("uma página inicial de apresentação como a do Divulga (menu, seções e mecânica de css)"; "A tela inicial é longa e de apresentação").
- **Escolhas da implementação:**
  - a arte da abertura, no lugar das ilustrações do bible.com, é um SVG animado (`apresentacao/coroaEstrelas/coroa.svg`), como o banner do awesome-healthcare-brasil, a pedido do usuário ("um gif detalhado"): o monograma `M` num círculo vermelho com reflexo de luz, a coroa de doze estrelas brancas (Ap 12,1), uma aura vermelha que respira em volta do círculo e faíscas que piscam. As estrelas acendem uma a uma ao abrir, e depois uma onda de brilho dá a volta na coroa. É SVG, e não GIF de verdade, porque fica nítido em qualquer tamanho, mantém as cores e os degradês sem perda (o GIF só tem 256 cores) e pesa 18 kB (2,4 kB comprimido). As animações são do próprio SVG (SMIL), sem `<style>` nem script, para funcionarem dentro de `<img>` e com a política de conteúdo do site. O `M` é o contorno da `Playfair Display` 600, porque a fonte da web não carrega dentro de uma imagem. Quem pede menos movimento no sistema recebe a versão parada (`coroa-parada.svg`), pelo `<picture>`;
  - os textos são escritos sobre a consagração em geral, sem citar o conteúdo da apostila, que ainda não foi digitado;
  - a citação do meio é `Fazei tudo o que ele vos disser.` (Jo 2,5), a frase de Maria em Caná;
  - todo movimento para com o `menos movimento` do sistema, e a rolagem suave fica desligada em telas de toque, como no Divulga.
- **Data:** 09/12/2026.

### Letras que rolam nos botões

- **Decisão:** nos dois botões do topo da página inicial (`Ver as lições` e `Rezar as orações`), as letras "rolam" no hover e no foco pelo teclado, como nos botões do topo do Divulga: cada letra sobe uma linha, e uma cópia dela entra por baixo, uma letra depois da outra, da esquerda para a direita.
- **Por quê:** pedido do usuário ("Mude o css dos botões ... para o efeito de rolagem de texto igual tem no Divulga").
- **Descartado:** a seta que aparecia no hover do `Ver as lições`: o efeito das letras entrou no lugar dela.
- **Escolhas da implementação:**
  - o mesmo componente do Divulga, `compartilhado/textoQueRola`, com os mesmos tempos (`0,9s` por letra e `15ms` de espera entre uma e a seguinte);
  - o leitor de tela ouve a frase inteira, e não letra por letra;
  - só com mouse (no toque, o hover ficaria preso depois do toque) e desligado para quem pede menos movimento;
  - os outros botões (`Ir para as orações`, na chamada e na tela Lições) continuam com a seta no hover: o pedido foi para os dois do topo.
- **Data:** 09/12/2026.

### Sem selos nem etiquetas

- **Decisão:** os títulos não têm o selo (a etiqueta pequena com o ponto vermelho) acima deles, e os cartões da seção `No site` não têm etiquetas nem setas: saíram o `Consagração a Nossa Senhora` da abertura, o `34 lições` da tela Lições, o `8 orações` da tela Orações, as etiquetas `Chegando aos poucos` e `Em breve` e as setas brancas no canto dos cartões com link.
- **Por quê:** pedidos do usuário ("Remova 'Consagração a Nossa Senhora', '34 lições' e '8 orações'"; "remova as setas brancas dos cards"; "remova os selos também", sobre as etiquetas dos cartões).
- **Escolhas da implementação:**
  - eram os únicos selos e etiquetas do site, então o estilo deles saiu também. Os números grandes dos cartões (`34` e `8`) continuam;
  - sem a seta, o cartão com link mostra que é clicável só por subir um pouco no hover;
  - os números grandes usam algarismos alinhados: a `Playfair Display` usa, por padrão, algarismos que descem abaixo da linha, e o `34` ficava mais baixo que o `8` (pedido do usuário: "Alinhe o número 34 com o 8").
- **Data:** 09/12/2026.

### Orações que abrem e fecham

- **Decisão:** a tela Orações lista as orações em cartões que abrem e fecham (acordeão), em ordem alfabética. São dez: Ave-Maria, Creio, Glória ao Pai, Lembrai-vos, Ó meu Jesus, Ó Senhora minha, Pai-Nosso, Salve-Rainha, Santo Anjo e Sinal da Cruz.
- **Por quê:** pedidos do usuário ("a de orações seriam comprimíveis (coloque algumas bem básicas)"; depois, "Deixe as orações em ordem alfabética" e "Adicione a oração 'Ó meu Jesus' e 'Santo Anjo'").
- **Descartado:**
  - a primeira ordem, com as quatro orações de todo dia (Sinal da Cruz, Pai-Nosso, Ave-Maria e Glória ao Pai) antes das outras: o usuário pediu a ordem alfabética;
  - a primeira lista, com oito orações: o usuário pediu o `Ó meu Jesus` e o `Santo Anjo`.
- **Escolhas da implementação:**
  - quatro das primeiras oito, além das de todo dia, são de Nossa Senhora, por ser uma consagração a ela; o `Ó Senhora minha` é uma consagração breve, para rezar todos os dias;
  - o `Ó meu Jesus` é a oração ensinada por Nossa Senhora em Fátima, rezada no terço depois do Glória de cada dezena; por isso, é a única que não termina com `Amém` (o teste que confere o `Amém` abre essa exceção);
  - o `Santo Anjo` é o do anjo da guarda, na versão mais usada no Brasil (`sempre me rege, me guarda, me governa e me ilumina`);
  - a ordem alfabética é a do português (o `Ó` entra junto do `O`), e um teste confere que a lista continua em ordem quando entra uma oração nova;
  - os textos são os usados no Brasil; o Pai-Nosso segue a 3ª edição do Missal Romano, em vigor desde 2023 (`e não nos deixeis cair em tentação`);
  - várias orações podem ficar abertas ao mesmo tempo, e a âncora do endereço (`/oracoes#ave-maria`) abre e mostra a oração dela, para as lições poderem apontar para uma oração;
  - o acordeão segue o padrão da WAI-ARIA (um botão com `aria-expanded` dentro do título), e o texto fechado fica inerte (fora do Tab e do leitor de tela).
- **Data:** 09/12/2026.

### Telas das lições com lições de exemplo

- **Decisão:** a tela Lições mostra a grade das 34 lições, e cada lição tem a própria tela (`/licoes/1` até `/licoes/34`): o texto com orações no meio, o quadro `Medite` (igual em todas), a oração da lição no fim, um espaço para escrever o que sentiu (5 linhas) e a lição anterior e a próxima, além de uma caixa no topo para pular para qualquer lição. Enquanto a apostila é digitada, a lição 1 tem um texto de exemplo, escrito só para isso, que mostra o formato, também no site publicado; o site não avisa quais são exemplos. As outras lições já têm a tela, só com o título, o subtítulo e o espaço para escrever o que sentiu. Os títulos são os da apostila (ver `Títulos e subtítulos das lições, da apostila`).
- **Por quê:** pedido do usuário, a partir de como é a apostila: "As lições do consagrate são textos muitas vezes com orações no meio. Ao final de cada lição possui uma oração específica e uma área para escrever o que sentiu (4 a 5 linhas). Quero que replique um modelo aleatório só para eu entender como ficaria o css e a formatação da tela. Lembre-se que o usuário deve poder selecionar qual lição ele quer e mudar de uma para a outra". Para as lições ainda sem texto: "Crie o escopo das lições faltando, pode deixar apenas o título e o subtítulos junto da seção 'o que eu senti'". Para o site publicado: "pode manter os textos de exemplos"; depois, "limpe os modelos de lições 2 e 3".
- **Descartado:**
  - a tela Lições vazia, só com o aviso de que as lições estavam a caminho (substituída pela grade);
  - as lições sem texto como `Em breve`: tracejadas e sem link na grade e nos cartões, sem poder ser escolhidas na caixa e com uma tela só com o aviso de que estavam sendo digitadas. Saíram quando o usuário pediu o escopo de todas as lições;
  - o aviso `Texto de exemplo` embaixo do título de cada lição de exemplo: no topo, ele parecia o subtítulo (o usuário o leu como o subtítulo da lição 1, que não tem). O aviso foi para a tela Lições;
  - o aviso na tela Lições, acima da grade, de quais lições têm textos de exemplo ("As lições 1, 2 e 3 têm textos de exemplo, só para ver o formato da tela. [...]"): saiu a pedido do usuário (motivo não registrado);
  - tirar os textos de exemplo antes de publicar a versão sem o aviso (sugestão da implementação, para eles não parecerem da apostila): o usuário pediu para mantê-los;
  - os textos de exemplo também nas lições 2 e 3: o usuário pediu para limpá-los, e elas ficaram como as outras lições sem texto, com o título, o subtítulo e o `O que senti`;
  - a nota embaixo do `O que senti` ("Fica guardado só neste aparelho, neste navegador. Ninguém mais vê."): saiu a pedido do usuário (motivo não registrado). O texto continua guardado só no navegador.
- **Escolhas da implementação:**
  - os trechos das lições para rezar Ave-Marias têm um formato próprio, a pedido do usuário ("existem alguns trechos que são voltados para rezar uma Ave Maria. Todos eles possuem um formato específico com um padrão próprio"; o exemplo, "Salve Virgem Maria em honra a Deus Pai que nos criou: Ave Maria…" e as outras duas saudações, entrou no `Reze` da Ave-Maria da lição 1). Depois, o usuário disse que o quadro é padrão: "Esse é um quadro padrão, adicione ele em todas as lições". Por isso, ele é um componente da tela (`QuadroMedite`), igual em todas as 34 lições, depois do texto e antes da oração da lição (na lição sem texto, logo depois do título), com as saudações guardadas uma vez só em `licoesDados`; a tela põe `: Ave Maria…` depois de cada uma, em vermelho e itálico. O quadro tem o rótulo `Medite` e o nome da oração (`Ave-Maria`), sem o texto dela, e as saudações ficam em branco, com uma barra vermelha no começo de cada uma (pedidos do usuário: "Deixe a cor cinza igual do texto da Ave Maria, adicione uma barra vertical cinza no começo de cada frase, troque o nome dessa seção por "Medite" e remova o Nome Ave Maria"; depois, ""Ave Maria…" - deixe em vermelho como era antes" e "Remova a oração Ave Maria abaixo junto da divisória"; "volte o nome Ave Maria"; e, por fim, "troque a letra de cinza para branco e a barra lateral para vermelho"). Foram descartados: um bloco do texto (`aveMarias`), que cada lição teria de repetir, junto com o parágrafo que levava a ele na lição 1; o rótulo `Reze`, o quadro sem o nome `Ave-Maria`, as saudações em cinza com a barra cinza, o `Ave Maria…` em cinza e a Ave-Maria inteira embaixo das saudações, depois de uma linha;
  - a lição é guardada em blocos tipados (parágrafo, citação e oração), e não em HTML ou Markdown, como as orações; uma oração da lição pode ser escrita nela ou ser uma das da tela Orações, pelo id, para não repetir o texto;
  - os textos de exemplo não são da apostila nem copiados dela (ver `Direitos sobre o texto` em `docs/ideias.md`); as orações neles são as tradicionais;
  - a troca de lição é por uma caixa nativa do navegador (o leitor de tela a reconhece, e a lista dela abre no centro da tela; ver `Lista da caixa de troca de lição`), pelo link `Todas as lições` e pelos cartões da anterior e da próxima no fim;
  - todas as lições abrem pela grade, pela caixa e pelos cartões, com ou sem o texto, para a pessoa ver o caminho inteiro e poder escrever o que sentiu enquanto segue a apostila de papel;
  - o que a pessoa escreve em `O que senti` fica só no navegador dela (`localStorage`), separado por lição: o site não tem conta nem servidor (ver `Site público, sem conta`), e nada sai do aparelho. Se o navegador bloquear o armazenamento, o texto vale enquanto a tela estiver aberta;
  - a caixa de texto é pautada, como a apostila de papel, com 5 linhas; quando a pessoa aumenta a caixa, a pauta vai até o fim dela (o usuário viu que as linhas não acompanhavam: "QUANDO UM USUÁRIO AUMENTA O QUADRO "O QUE EU SENTI" AS LISTRAS NÃO ACOMPANHAM"). Foi descartada a pauta fixa de 5 linhas, que deixava o resto da caixa aumentada sem linhas.
- **Em aberto:** o texto real das lições, como digitá-lo e se as lições se agrupam nas etapas de Montfort (ver `Conteúdo da apostila` em `docs/ideias.md`).
- **Data:** 09/12/2026.

### Títulos e subtítulos das lições, da apostila

- **Decisão:** as 34 lições têm o título e, em algumas, o subtítulo do sumário da apostila, passados pelo usuário, também as que ainda não têm o texto digitado. O título aparece na grade, na caixa de troca, nos cartões da anterior e da próxima e no topo de cada lição; o subtítulo, só no topo da lição, embaixo do título.
- **Por quê:** o usuário passou a lista ("Tenho a lista dos nomes de cada lição e seu subtítulo (informação da lista em parênteses)") e, depois, uma lista nova de títulos ("Mude o nome dos títulos por esses [...] Não mude nada de subtítulo"). Sobre o subtítulo: "O subtítulo pode ser removido dos cards, ele deve estar na parte interna das páginas"; e, sobre o visual dele, "Deixe os subtítulos com o css igual da frase 'As lições 1, 2 e 3 têm textos de exemplo [...]'" (o aviso da tela Lições, que depois saiu). Sobre o separador do capítulo: "É um hífen ou um travessão? Deixe o travessão".
- **Descartado:**
  - os títulos inventados das lições de exemplo (`O começo do caminho`, `O que ocupa o coração` e `Maria, o caminho mais curto`), que saíram com a lista da apostila;
  - os títulos da primeira lista, em que o capítulo recomeçava a cada subtítulo (a 13 era `Verdades fundamentais - Capítulo I`, como a 11) e algumas lições do mesmo tema não tinham capítulo (a 15 e a 16 eram só `Verdades fundamentais`): trocados pela lista nova do usuário, com os capítulos em sequência em cada tema, sem mudar os subtítulos;
  - o subtítulo também nos cartões da grade e da anterior e da próxima, a primeira versão: o usuário pediu o subtítulo só dentro da página da lição;
  - o subtítulo em serifa itálica, maior, a primeira versão: o usuário pediu o mesmo estilo do aviso da tela Lições;
  - o hífen da lista entre o tema e o capítulo (`Verdades fundamentais - Capítulo I`): o usuário pediu o travessão.
- **Escolhas da implementação:**
  - os nomes (`TITULOS_LICOES`) ficam separados dos textos (`CONTEUDOS_LICOES`): o sumário inteiro já está no site, e o texto de cada lição entra quando for digitado;
  - o subtítulo é o que vinha entre parênteses na lista; o capítulo fica no título, separado do tema por um travessão com espaços (`Verdades fundamentais — Capítulo I`), e um teste confere que nenhum título usa o hífen no lugar dele. O hífen de `Consagra-te` não muda: ali ele faz parte da palavra;
  - o título da lição 1 entrou como `Maria no desígnio de Deus`: a lista dizia `designo`, lido como erro de digitação;
  - o texto de exemplo continua na lição 1, agora sob o título verdadeiro, sem aviso no site;
  - a caixa de troca, como os cartões, mostra só o número e o título; com os capítulos em sequência, cada título é único (um teste confere). A caixa tem largura fixa (360px, ou a largura toda no celular), e o título longo é cortado antes da seta (num degradê, ou em reticências na lista nativa; ver `Lista da caixa de troca de lição`): solta, ela ficava da largura da opção mais longa, caía para a linha de baixo do `Todas as lições` e deixava a seta fora dela;
  - no topo da lição, o título fica menor que o das outras telas (até 52px, e não 68px), porque os títulos da apostila têm até 76 caracteres;
  - o subtítulo usa a classe `.texto-com-linha` (no CSS global: texto cinza-claro com a linha vermelha ao lado), a mesma da frase do topo das telas Lições e Orações (ver `Frase do topo das telas Lições e Orações`), para ficarem sempre iguais.
- **Em aberto:** conferir na apostila a grafia de dois títulos (ver `Conteúdo da apostila` em `docs/ideias.md`).
- **Data:** 09/12/2026.

### Frase do topo das telas Lições e Orações

- **Decisão:** a frase embaixo do título das telas Lições e Orações tem o mesmo estilo do subtítulo das lições: texto cinza-claro, na fonte do site, com a linha vermelha ao lado.
- **Por quê:** pedido do usuário ("'O caminho da consagração, passo a passo [...]' e 'As orações básicas da vida cristã e as de Nossa Senhora.' - deixe com o mesmo css de subtítulo").
- **Descartado:** a frase no estilo do texto das seções (maior e sem a linha), a primeira versão: o usuário pediu o estilo do subtítulo.
- **Escolhas da implementação:**
  - a frase usa a mesma classe do subtítulo (`.texto-com-linha`) e fica à mesma distância do título (20px);
  - o topo das telas é um componente só (`compartilhado/cabecalhoTela`), e o estilo novo é uma opção dele (`textoComLinha`): a tela Quem somos, que usa o mesmo topo, continua com a frase no estilo do texto das seções, porque o pedido citou só as duas frases;
  - a tela Evangelho do dia, que veio depois, usa o mesmo estilo das telas Lições e Orações, porque também é uma tela de leitura.
- **Data:** 09/12/2026.

### Lista da caixa de troca de lição

- **Decisão:** a lista que a caixa de troca de lição abre fica fixa no centro da tela, por cima da página escurecida, nas cores do site: um quadro na superfície `#1c1a1a`, com cantos de `24px`, cada lição numa linha que quebra quando o título é longo e uma bolinha vermelha no fim da lição aberta.
- **Por quê:** pedido do usuário, com a captura da lista nativa do Windows ("faça o css dessa lista interna. Deixe ela como posição fixa no centro da tela"); depois, "troque o check da lista por uma bolinha vermelha".
- **Descartado:**
  - a lista nativa do sistema, a primeira versão: presa embaixo da caixa, branca e azul no Windows e sem o estilo do site. O usuário pediu a lista com CSS, no centro;
  - o check vermelho (o sinal que a lista personalizável traz) na lição aberta: o usuário pediu uma bolinha vermelha;
  - trocar a caixa nativa por uma lista feita do zero (um botão que abre um quadro), que funcionaria igual em todos os navegadores: perderia o que a caixa nativa já faz (o teclado, o leitor de tela, o teste da troca e a página gerada no build igual à do navegador), e o pedido era o CSS da lista.
- **Escolhas da implementação:**
  - continua a caixa nativa, com a lista personalizável do navegador (`appearance: base-select`), que o Chrome, o Edge e o Safari 27 aceitam, também no celular. Nos outros (o Firefox, por enquanto), fica a lista nativa: as regras ficam num `@supports (appearance: base-select)`;
  - a lista sai do lugar de sempre, embaixo da caixa, e fica no centro com `position: fixed`, `inset: 0` e `margin: auto`, até 560px de largura e 600px de altura, com rolagem;
  - a página em volta escurece com uma sombra enorme da própria lista, que aparece e some junto com ela (subindo 12px e aparecendo, em 0,2s; sem movimento para quem pede menos movimento no sistema);
  - com a lista aberta, um clique fora só a fecha: a página para de receber cliques (`pointer-events: none` no `body`) enquanto ela está aberta. Sem isso, o clique na página escurecida também seguia o link que estivesse embaixo dele (testado no `Todas as lições`);
  - na caixa fechada, o título fica numa linha e some num degradê antes da seta: com a lista personalizável, o texto mora num elemento interno do navegador, que não aceita as reticências. Na lista nativa, continuam as reticências;
  - a regra da lista aberta usa `:open` na caixa (`.seletor-licao__caixa:open::picker(select)`), e não `:popover-open` na lista: o minificador de CSS do build (lightningcss) recusa a segunda forma.
- **Data:** 09/12/2026.

### Evangelho do dia pela API Liturgia Diária

- **Decisão:** a tela `Evangelho do dia` (`/evangelho`), com um item no menu, mostra as leituras da missa de hoje: a primeira leitura, o salmo responsorial, a segunda leitura (nos domingos e nas solenidades) e o Evangelho, nessa ordem. Os textos não ficam no site: ao abrir a tela, o navegador os busca na API Liturgia Diária (`https://liturgia.up.railway.app/v2/`, projeto livre em `github.com/Dancrf/liturgia-diaria`), que traz a liturgia da CNBB de cada dia. O site nunca precisa ser atualizado para as leituras mudarem.
- **Por quê:** pedido do usuário ("quero colocar o evangelho do dia no site, mas não quero ter que atualizar todos os dias. Pensei uma API livre que permita fazer isso"; depois, "faça o A, numa tela própria só com o Evangelho no Menu"; e, em seguida, "Adicione antes do evangelho a primeira e a segunda leitura diária" e "Inclua o salmo"). Das três formas apresentadas, a escolhida foi a A, a busca direto no navegador: a API aceita pedidos de qualquer site (CORS aberto), e o site continua só frontend, sem nada para manter.
- **Descartado:**
  - **B, uma função na Vercel entre o site e a API:** guardaria a resposta em cache e esconderia a API do navegador, mas tira o site do "só frontend" e não ajuda quando a API cai (a função também ficaria sem o texto). Fica como caminho se a API ficar lenta ou instável;
  - **a tela só com o Evangelho**, a primeira versão: o usuário pediu a primeira e a segunda leitura antes dele;
  - **cada leitura num quadro na cor dos cartões**, a primeira versão: o usuário pediu para tirar o quadro da primeira e da segunda leitura e do Evangelho ("Remova o quadro que envolve a primeira/segunda leitura e o evangelho do dia"); o salmo, que o pedido não citou, continua no quadro;
  - **a bolinha na cor litúrgica do dia** ao lado da data: o usuário pediu para trocar ("Mude a bolinha roxa [...]. Pode alterar até por algum ícone"); entrou o ícone de calendário, e a cor litúrgica saiu da tela;
  - **C, o Evangelho gravado no build, com um build por dia:** o texto chegaria pronto no HTML, para buscadores e IAs, mas pede um agendamento diário na Vercel (ou no GitHub), e um dia de falha deixaria o Evangelho do dia anterior no ar.
- **Escolhas da implementação:**
  - o dia pedido à API é o de hoje no horário de Brasília (`America/Sao_Paulo`), e não no fuso do aparelho, para ser o do calendário da CNBB;
  - a tela mostra, no alto, o ícone de calendário em vermelho com o dia por extenso e o dia na liturgia; depois, as leituras, uma embaixo da outra e bem separadas, cada uma com o nome e a referência, o título, o texto e a aclamação da missa (`Palavra do Senhor.` nas leituras e `Palavra da Salvação.` no Evangelho); e cita a fonte embaixo (`Textos da Liturgia Diária da CNBB.`, com o link), sem citar a API;
  - o título da primeira e da segunda leitura e o do Evangelho têm o mesmo tamanho do título da tela de cada lição, a pedido do usuário ("Deixe o título da primeira/segunda leitura e o evangelho com o mesmo tamanho de fonte dos títulos de lições"); o refrão do salmo, que o pedido não citou, continua menor. O título quebra na forma normal, enchendo a largura da coluna antes de passar para a linha de baixo, e não em linhas do mesmo tamanho (`text-wrap: balance`), que deixavam as linhas curtas, só à esquerda ("Saiu quebrado na esquerda, deixe completo na div");
  - as leituras e o Evangelho ficam direto na página, sem quadro; o salmo, que o povo responde, continua num quadro na cor dos cartões, o que também separa a primeira leitura da segunda e do Evangelho;
  - a segunda leitura só aparece quando a API a traz (domingos e solenidades);
  - o salmo fica entre a primeira e a segunda leitura, como na missa: o refrão no lugar do título, com um `R.` em vermelho, e as estrofes uma por parágrafo, sem o travessão que vem no texto da API, com uma linha cinza ao lado e sem aclamação no fim;
  - quando a API separa o texto em parágrafos (com quebras de linha), a tela mantém os parágrafos;
  - os números dos versículos vêm colados na palavra seguinte (`15Quem tem ouvidos`); a tela os separa e mostra pequenos, em vermelho e acima da linha;
  - a busca espera até 15 segundos (o servidor da API dorme quando ninguém usa e demora a acordar). Se ela falha, ou se a resposta vem sem o Evangelho, a tela mostra um aviso, o link da Liturgia Diária da CNBB e o botão `Tentar de novo`;
  - o HTML gerado no build traz só o topo e o `Buscando as leituras de hoje…` (o texto só chega no navegador), e o React assume a página sem diferenças. A página entra no sitemap e no `llms.txt` com uma descrição que diz que ela muda a cada dia;
  - as leituras buscadas ficam guardadas enquanto o site está aberto: ao voltar para a tela, elas aparecem na hora, sem buscar de novo;
  - a política de conteúdo do `frontend/vercel.json` abre só o endereço da API no `connect-src`.
- **Em aberto:**
  - os direitos do texto da CNBB (a tradução oficial da liturgia) e se a citação da fonte basta (ver `Evangelho do dia` em `docs/ideias.md`);
  - a API é um projeto pessoal, num servidor gratuito: se ela sair do ar, a tela fica só com o aviso (ver `Evangelho do dia` em `docs/ideias.md`).
- **Data:** 10/12/2026.

## Visual

### Visual inspirado no bible.com

- **Decisão:** as cores e as fontes seguem o bible.com, no tema escuro dele (ver `Tema escuro como padrão`) e só com os cinzas, o branco e o vermelho da marca dele (ver `Paleta em preto, branco, cinza e vermelho`); títulos grandes em serifa encorpada com uma palavra em itálico, títulos de seção em sans negrito, o texto de leitura em `Source Serif 4` e botões em pílula.
- **Por quê:** pedido do usuário ("Quero fazer as páginas baseado nesse site https://www.bible.com/pt (paleta de cores e fontes)").
- **Escolhas da implementação:**
  - as cores são as do CSS do próprio bible.com (lido em 09/12/2026), com os mesmos tons, e não aproximações;
  - o bible.com usa fontes pagas da Adobe (a `IvyPresto Headline` nos títulos e a `Aktiv Grotesk` no texto). No lugar delas entram fontes livres parecidas: a `Playfair Display`, uma serifa de títulos de alto contraste, com itálico e todos os pesos, e a `Inter`, uma sans do mesmo estilo. A `Source Serif 4`, que o bible.com usa no texto bíblico, é livre e é a mesma. As três são servidas pelo próprio site (Fontsource), sem acessar o Google;
  - os títulos grandes ficam em seminegrito (`600`), para ficarem mais encorpados;
  - o vermelho da marca fica no itálico dos títulos grandes, no `-te` do nome do site (menu e rodapé), na arte da abertura e no destaque dos cartões, nunca em texto corrido nem em botões, que são brancos ou de contorno, como os principais do bible.com no escuro;
  - só as cores e as fontes vêm do bible.com: o nome, o logo, as ilustrações e os textos dele não são usados;
  - o símbolo do site é o monograma de Maria: o `M` branco em `Playfair Display` seminegrito num círculo vermelho com luz no alto à esquerda, igual ao da arte da página inicial, no ícone da aba (`favicon.svg`) e no topo do README (pedido do usuário: "mude o ícone da guia e do readme para uma logo igual a da imagem fixada (print da tela inicial)");
  - o `M` do ícone é o contorno da própria letra da fonte, convertido em desenho, porque o ícone da aba não carrega a fonte do site;
  - a coroa e o ícone saem do mesmo gerador, `scripts/gerar-arte.mjs` (`npm run arte`), que lê a `Playfair Display` 600 com o `opentype.js` (os dois nas dependências de desenvolvimento do frontend). Para mudar a arte, muda-se o gerador e roda-se o comando; um teste confere que os SVGs do repositório são os que ele gera.
- **Descartado:** a `Instrument Serif` nos títulos, a primeira versão: só tem o peso normal, e os títulos ficavam finos. O usuário pediu os títulos "mais volumosos".
- **Descartado:** a arte da abertura feita só com CSS (o círculo, o `M` e as estrelas), trocada pelo SVG animado, mais detalhado, a pedido do usuário. No SVG, a lua crescente debaixo do círculo e os raios de sol em volta dele saíram, também a pedido do usuário.
- **Descartado:** a estrela branca num quadrado vermelho, o símbolo provisório da primeira versão: trocada pelo `M` da arte da página inicial, a pedido do usuário.
- **Em aberto:** a imagem da prévia ao compartilhar (ver `Identidade visual` em `docs/ideias.md`).
- **Data:** 09/12/2026.

### Tema escuro como padrão

- **Decisão:** o site tem só o tema escuro, no estilo do quadro da chamada da página inicial (`Comece hoje, pela oração.`): fundo `#121212`, texto branco, texto secundário cinza-claro, o itálico vermelho nos títulos e o botão branco em pílula.
- **Por quê:** pedido do usuário ("Deixe em tema escuro padrão"), que apontou o quadro da chamada como "o estilo perfeito".
- **Descartado:**
  - o tema claro do bible.com (fundo branco, com o quadro da chamada preto), a primeira versão: trocado pelo escuro a pedido do usuário;
- **Escolhas da implementação:**
  - os valores são os do modo escuro do CSS do bible.com (as versões `dm`): `#121212` no fundo, `#1c1a1a` na superfície, `#232121` na superfície mais forte, `#bfbdbd` no texto secundário e o vermelho `#f04c59`, que tem 5:1 de contraste com o fundo;
  - o quadro da chamada, que já era escuro, ganhou a superfície um pouco mais clara e uma borda, para continuar se destacando do fundo.
- **Data:** 09/12/2026.

### Paleta em preto, branco, cinza e vermelho

- **Decisão:** a paleta do site é só preto, branco, cinza e vermelho. Os cartões da página inicial ficam iguais, no fundo cinza com o destaque (o número ou o círculo do ícone) em vermelho; os das lições ficam na cor dos cartões das orações (ver `Cor dos cartões das lições`). A arte da abertura tem o círculo vermelho e as estrelas brancas.
- **Por quê:** pedido do usuário ("procure deixar entre cores de branco, preto, cinza e vermelho (essa deve ser a paleta de cores do site)"; depois, para os cartões: "ajuste para os 3 cards ficarem com a cor do primeiro e o ícone vermelho igual do terceiro", e "faça o mesmo para esses cards", nos de `No site`).
- **Descartado:**
  - a paleta "expressiva" do bible.com (azul, amarelo, roxo e magenta) nos cartões e na arte, a primeira versão: trocada pela paleta do site;
  - os cartões em três tons (cinza, branco e vermelho), um por cartão: o usuário pediu todos no cinza, com o destaque vermelho;
  - o neutro quente `#373231` do bible.com na faixa da citação: puxa para o marrom, fora da paleta pedida, e entrou um cinza (`#232121`).
- **Escolhas da implementação:** uma só classe de cor (`.cor-cartao`) para os cartões cinza da página inicial: o fundo é a superfície escura misturada com 14% do cinza `#828080` (o mesmo do contorno do botão secundário), e o destaque é o vermelho da marca, com o ícone escuro por cima.
- **Data:** 09/12/2026.

### Cor dos cartões das lições

- **Decisão:** os cartões das lições têm a mesma cor dos cartões das orações (a superfície `#1c1a1a`, um pouco mais clara que o fundo), com o destaque em vermelho: os da grade da tela Lições e, dentro de cada lição, os de `Lição anterior` e `Próxima lição` e o quadro da oração da lição.
- **Por quê:** pedidos do usuário ("Deixe a cor dos cards de lições igual a cor do card de orações"; depois, "Deixe os cards de dentro da lição na mesma cor também").
- **Descartado:**
  - os cartões das lições no fundo cinza dos cartões da página inicial (`.cor-cartao`), a primeira versão: o usuário pediu a cor dos cartões das orações;
  - só a grade da tela Lições na cor nova, com os cartões de dentro da lição no cinza: o usuário pediu os de dentro na mesma cor.
- **Escolhas da implementação:**
  - o vermelho do número, das setas e do rótulo `Oração da lição` vem direto da cor da marca, sem a classe `.cor-cartao`, que ficou só nos cartões da página inicial;
  - o hover continua o mesmo (a borda e o cartão subindo um pouco).
- **Data:** 09/12/2026.

## Técnica e organização

### O modelo do Divulga

- **Decisão:** a estrutura, as convenções de código e a documentação seguem o repositório Divulga (que segue o SC Censo Diário): pastas `frontend/`, `docs/` e `scripts/` na raiz, tudo em português, telas como camada de composição, testes ao lado do código, o `npm run dev` que acerta o computador e os documentos `sobre o projeto.md`, `dicionário de dados.md`, `decisoes.md` e `ideias.md`, com as mesmas regras.
- **Por quê:** pedido do usuário ("Com base nesse modelo do divulga, vamos criar esse novo repositório"). É o formato que ele já conhece e mantém.
- **Escolhas da implementação:** o `.gitattributes` (texto sempre em LF), as configurações do ESLint e do TypeScript e o `preparar.mjs` foram trazidos do Divulga, sem as partes do backend (o `.env`, o banco e as portas da API).
- **Data:** 09/12/2026.

### Só frontend, na Vercel

- **Decisão:** o site é só frontend (React, TypeScript e Vite), publicado na Vercel (em `https://consagrate.vercel.app`), com a pasta `frontend/` como raiz do projeto.
- **Por quê:** decisão do usuário ("como o site é apenas frontend, vou usar o mesmo modelo. Vercel, typescript…"). Público e sem conta, o site não tem o que guardar num servidor.
- **Escolhas da implementação:**
  - a pasta `frontend/` fica separada da raiz, como no Divulga, para um backend poder entrar depois sem reorganizar o projeto;
  - o `frontend/vercel.json` serve cada página gerada no build sem o `.html` no endereço (`cleanUrls`) e sem a barra no fim (`trailingSlash`), deixa a Vercel servir a `404.html` para o que não existe e põe os cabeçalhos de segurança do Divulga, sem os endereços do mapa e do CEP, que aqui não são usados, e com o da API do Evangelho do dia no `connect-src` (ver `Evangelho do dia pela API Liturgia Diária`). Ele também fixa o comando do build (`npm run build`), que é o que gera as páginas (ver `Site aberto a buscadores e IAs`);
  - só as bibliotecas que uma tela pede: React, React Router, `lucide-react` (os ícones, os mesmos do Divulga), `lenis` (a rolagem suave da página inicial) e as fontes do Fontsource;
  - com poucas telas, todas vão no mesmo arquivo do site; quando as lições entrarem, cada tela pode passar a ser baixada só quando aberta, como no Divulga, desde que a tela do endereço esteja carregada antes de o React assumir a página gerada no build;
  - a rolagem a cada navegação é uma versão curta da do Divulga: topo ou âncora ao navegar, e a posição devolvida pelo próprio navegador ao voltar.
- **Data:** 09/12/2026.

### TypeScript estrito

- **Decisão:** `strict: true` no `tsconfig.json`, com `noUnusedLocals` e `noUnusedParameters`.
- **Por quê:** herdado do Divulga; o projeto começa em TypeScript, sem migração de JavaScript.
- **Data:** 09/12/2026.

### Telas como camada de composição

- **Decisão:** o `index.tsx` de cada tela só compõe componentes. Estado, efeitos, regras, formatadores e dados ficam em hooks e módulos em `src/componentes`. O que é usado por mais de uma área vai para `componentes/compartilhado`.
- **Por quê:** convenção herdada do Divulga e do SC, para a lógica não se misturar com o JSX.
- **Data:** 09/12/2026.

### ESLint nos arquivos TypeScript

- **Decisão:** o ESLint lê os `.ts` e `.tsx` pelo parser do Babel, que só tira os tipos, com as mesmas regras do JavaScript (inclusive as do React Hooks). Os tipos e o que não é usado ficam com o `tsc` (`npm run typecheck`).
- **Por quê:** herdado do Divulga: o `typescript-eslint` ainda não aceita o TypeScript 7.
- **Em aberto:** trocar pelo `typescript-eslint` quando ele aceitar o TypeScript 7 (ver `ESLint e o typescript-eslint` em `docs/ideias.md`).
- **Data:** 09/12/2026.

### Porta própria no `npm run dev`

- **Decisão:** o site abre em `http://localhost:5190`, e o Vite para com um aviso se a porta estiver ocupada.
- **Por quê:** escolha da implementação, como no Divulga: a porta não bate com a do Divulga (`5180`) nem com a do SC Censo Diário (`5173`, a padrão do Vite), para os projetos poderem ficar abertos juntos no mesmo computador.
- **Data:** 09/12/2026.

### `npm run dev` acerta o computador

- **Decisão:** antes de subir o site, o `npm run dev` (e o `npm run preparar`, sozinho) avisa quando este computador está atrás, à frente ou separado do GitHub, avisa quando o Node é anterior ao do projeto e instala as dependências de novo quando o `package-lock.json` mudou.
- **Por quê:** herdado do Divulga, que é feito em dois computadores: o que não vai pelo git (as dependências instaladas) é acertado sozinho, e o aviso do git evita mexer num computador desatualizado.
- **Escolhas da implementação:** a instalação guarda um resumo do `package-lock.json` em `frontend/node_modules/.consagra-te-package-lock`; se o npm só troca as quebras de linha do arquivo, ele volta como estava.
- **Data:** 09/12/2026.

### Site aberto a buscadores e IAs

- **Decisão:** o site pode aparecer nas buscas e ser lido por IAs. Cada endereço chega com o HTML da tela já escrito, gerado no build (título, descrição, endereço e todo o texto), e o site tem `robots.txt` liberando tudo, `sitemap.xml` e `llms.txt`.
- **Por quê:** pedido do usuário ("Deixe o site já podendo ser encontrado na barra de pesquisa e faça com que outras inteligências artificiais consigam ler o conteúdo da página"). Antes, toda página chegava vazia e o conteúdo só aparecia depois do JavaScript, que a maioria dos robôs de IA (e alguns buscadores) não roda.
- **Descartado:**
  - o `noindex` até as lições estarem no site (escolha da implementação, como no Divulga, para um site sem conteúdo não aparecer nas buscas): o usuário pediu o site nas buscas já;
  - o site desenhado só no navegador, com todos os endereços mandados para o `index.html` vazio: quem não roda JavaScript não via o conteúdo.
- **Escolhas da implementação:**
  - o `npm run build` faz o build do site, um segundo build que desenha as telas no Node (`vite build --ssr src/entradaServidor.tsx`, com a mesma árvore do site) e roda o `gerarPaginas.mjs`, que grava um HTML por endereço (as 39 páginas e a 404), o `sitemap.xml`, o `robots.txt` e o `llms.txt`. Tudo sai dos mesmos dados das telas (`src/paginas.ts`): uma lição ou oração nova entra sozinha;
  - no navegador, o React assume o HTML pronto (hydrate) quando ele é do endereço aberto (o `data-rota` do `#root`) e desenha de novo quando não é (no `npm run dev` e na 404) ou quando há âncora (`/oracoes#ave-maria` abre a oração, fechada no HTML). Um teste gera o HTML de cada tela e confere que o React desenha igual;
  - o que só existe no navegador começa igual ao HTML gerado e muda logo depois: o `O que senti` começa vazio e recebe o texto guardado, os cartões que sobem ao rolar começam escondidos, e a tela do Evangelho do dia começa no `Buscando as leituras de hoje…`;
  - os textos da abertura chegam transparentes no HTML, para não aparecerem e sumirem quando a animação de entrada começa; sem JavaScript, o `sem-javascript.css` mostra tudo o que espera uma animação;
  - o `robots.txt` libera o site inteiro para todos os robôs, inclusive os de IA, e aponta o `sitemap.xml`; o `llms.txt` (formato de llmstxt.org) descreve o site e lista as páginas, as lições e as orações, com o endereço de cada uma;
  - a página não encontrada (`404.html`) fica fora das buscas (`noindex`) e do sitemap, e a Vercel a serve com o status 404.
- **Data:** 09/12/2026.

### Documentação sem histórico

- **Decisão:** os documentos de `docs/` descrevem o estado atual e os debates. O que mudou, arquivo por arquivo, fica nos commits do git. Uma decisão que muda é reescrita no lugar, e a versão anterior vai para `Descartado`, com o motivo (ver `Regras deste arquivo`).
- **Por quê:** herdado do Divulga, onde os registros de mudança e as linhas "revista em" deixaram os documentos longos e desatualizados.
- **Data:** 09/12/2026.

### README só quando pedido

- **Decisão:** o `README.md` da raiz só é atualizado quando o usuário pedir.
- **Por quê:** regra do usuário no Divulga, trazida com o modelo.
- **Data:** 09/12/2026.
