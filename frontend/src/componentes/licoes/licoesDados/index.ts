import { ORACOES } from '../../oracoes/oracoesDados'

// Quantas licoes a apostila tem. As licoes entram no site aos poucos, conforme sao digitadas (ver
// "Conteúdo da apostila" em docs/ideias.md).
export const TOTAL_LICOES = 34

// O nome de uma licao, como no sumario da apostila: o titulo e, em algumas, o subtitulo (o que vem
// entre parenteses na lista da apostila).
export type TituloLicao = {
  // De 1 a TOTAL_LICOES; tambem e o endereco (/licoes/1).
  numero: number
  titulo: string
  subtitulo?: string
}

// As 34 licoes da apostila, em ordem. Ficam separadas do texto (CONTEUDOS_LICOES): o nome de todas
// ja esta no site, e o texto de cada uma entra quando for digitado. Cada titulo e unico: as licoes do
// mesmo tema tem o capitulo no titulo, em sequencia, separado do tema por um travessao (—), e nao
// por um hifen (ex.: "Verdades fundamentais — Capítulo I" a "VI").
export const TITULOS_LICOES: TituloLicao[] = [
  { numero: 1, titulo: 'Maria no desígnio de Deus' },
  { numero: 2, titulo: 'Necessidade da verdadeira devoção' },
  {
    numero: 3,
    titulo: 'Princípios da verdadeira devoção',
    subtitulo: 'Primeiro Deus quis servir-se de Maria na encarnação',
  },
  { numero: 4, titulo: 'Santo Rosário' },
  { numero: 5, titulo: 'Jesus Filho de Maria' },
  { numero: 6, titulo: 'Consequências desta devoção' },
  { numero: 7, titulo: 'A devoção é necessária a todos para salvar-se' },
  { numero: 8, titulo: 'A devoção à Virgem Maria é mais necessária nesses tempos — Capítulo I' },
  { numero: 9, titulo: 'Ofício especial de Maria nos últimos tempos' },
  { numero: 10, titulo: 'A devoção à Virgem Maria é mais necessária nesses tempos — Capítulo II' },
  { numero: 11, titulo: 'Verdades fundamentais — Capítulo I' },
  { numero: 12, titulo: 'Verdades fundamentais — Capítulo II' },
  {
    numero: 13,
    titulo: 'Verdades fundamentais — Capítulo III',
    subtitulo: 'Pertencemos a Jesus e a Maria na qualidade de escravos',
  },
  {
    numero: 14,
    titulo: 'Verdades fundamentais — Capítulo IV',
    subtitulo: 'Pertencemos a Jesus e a Maria na qualidade de escravos',
  },
  {
    numero: 15,
    titulo: 'Verdades fundamentais — Capítulo V',
    subtitulo: 'Temos necessidade de um mediador junto ao Mediador mesmo que é Jesus Cristo',
  },
  {
    numero: 16,
    titulo: 'Verdades fundamentais — Capítulo VI',
    subtitulo: 'É-nos muito difícil conservar a graça e os tesouros recebidos de Deus',
  },
  { numero: 17, titulo: 'Escolha da verdadeira devoção — Capítulo I' },
  { numero: 18, titulo: 'Escolha da verdadeira devoção — Capítulo II' },
  { numero: 19, titulo: 'Escolha da verdadeira devoção — Capítulo III' },
  {
    numero: 20,
    titulo: 'Escolha da verdadeira devoção — Capítulo IV',
    subtitulo: 'A verdadeira devoção à Santíssima Virgem Maria',
  },
  {
    numero: 21,
    titulo: 'Escolha da verdadeira devoção — Capítulo V',
    subtitulo: 'Uma pausa no estudo para aprofundarmos na meditação e oração',
  },
  {
    numero: 22,
    titulo: 'Natureza da perfeita devoção à Santíssima Virgem — Capítulo I',
    subtitulo: 'Uma perfeita e total consagração de si mesmo à Santíssima Virgem',
  },
  {
    numero: 23,
    titulo: 'Natureza da perfeita devoção à Santíssima Virgem — Capítulo II',
    subtitulo: 'Uma perfeita e total consagração de si mesmo à Santíssima Virgem',
  },
  {
    numero: 24,
    titulo: 'Natureza da perfeita devoção à Santíssima Virgem — Capítulo III',
    subtitulo: 'Nosso Senhor Jesus Cristo e a Santíssima Virgem',
  },
  {
    numero: 25,
    titulo: 'Natureza da perfeita devoção à Santíssima Virgem — Capítulo IV',
    subtitulo: 'Nosso Senhor Jesus Cristo e a Santíssima Virgem',
  },
  {
    numero: 26,
    titulo: 'Motivos que nos devem abraçar a devoção — Capítulo I',
    subtitulo: 'Esta devoção oferece-nos a assistência materna da Virgem Maria',
  },
  {
    numero: 27,
    titulo: 'Motivos que nos devem abraçar a devoção — Capítulo II',
    subtitulo: 'Esta devoção conduz à união com Nosso Senhor Jesus Cristo',
  },
  {
    numero: 28,
    titulo: 'Motivos que nos devem abraçar a devoção — Capítulo III',
    subtitulo: 'Esta devoção dá uma grande liberdade de espírito',
  },
  {
    numero: 29,
    titulo: 'Motivos que nos devem abraçar a devoção — Capítulo IV',
    subtitulo: 'Esta devoção dá uma grande liberdade de espírito',
  },
  { numero: 30, titulo: 'Figura bíblica da perfeita devoção — Capítulo I', subtitulo: 'Rebeca e Jacó' },
  {
    numero: 31,
    titulo: 'Figura bíblica da perfeita devoção — Capítulo II',
    subtitulo: 'A Virgem Maria e seus escravos de amor',
  },
  {
    numero: 32,
    titulo: 'Maravilhosos efeitos desta devoção em uma alma que lhe é fiel — Capítulo I',
    subtitulo: 'Os frutos que a devoção produz na alma fiel',
  },
  {
    numero: 33,
    titulo: 'Maravilhosos efeitos desta devoção em uma alma que lhe é fiel — Capítulo II',
    subtitulo: 'Grande confiança em Deus e em Maria',
  },
  {
    numero: 34,
    titulo: 'Maravilhosos efeitos desta devoção em uma alma que lhe é fiel — Capítulo III',
    subtitulo: 'A maior glória de Jesus Cristo',
  },
]

// Uma oracao escrita na propria licao (no meio do texto ou no fim).
export type OracaoEscrita = {
  titulo: string
  paragrafos: string[]
}

// Uma oracao que ja esta na tela Oracoes, pelo id dela (ex.: 'ave-maria'): o texto vem de la.
export type OracaoDoSite = {
  id: string
}

// O texto da licao, em blocos, na ordem: paragrafos, citacoes (da Biblia ou de um santo) e
// oracoes no meio do texto.
export type BlocoLicao =
  | { tipo: 'paragrafo'; texto: string }
  | { tipo: 'citacao'; texto: string; fonte: string }
  | { tipo: 'oracao'; oracao: OracaoEscrita | OracaoDoSite }

// O texto de uma licao, que entra no site quando e digitado.
export type ConteudoLicao = {
  // O numero da licao em TITULOS_LICOES.
  numero: number
  // Texto de exemplo, so para ver o formato: nao e o da apostila. Nao aparece na tela; marca os
  // textos que saem quando os da apostila entrarem.
  exemplo: boolean
  blocos: BlocoLicao[]
  // A oracao do fim da licao, antes do espaco para escrever o que sentiu.
  oracaoFinal: OracaoEscrita | OracaoDoSite
}

// Os textos ja no site, em ordem. Por enquanto, os das licoes 1 a 3 sao EXEMPLOS, escritos so para
// ver como a tela fica (com os titulos verdadeiros da apostila): saem quando as licoes da apostila
// forem digitadas.
export const CONTEUDOS_LICOES: ConteudoLicao[] = [
  {
    numero: 1,
    exemplo: true,
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Toda consagração começa com um sim pequeno. Antes de entregar tudo a Jesus pelas mãos de Maria, é preciso querer: abrir um espaço no dia, deixar o celular de lado por alguns minutos e ler com calma, sem pressa de chegar ao fim.',
      },
      {
        tipo: 'paragrafo',
        texto:
          'Estes primeiros dias são de limpeza. São Luís de Montfort chama de espírito do mundo tudo aquilo que nos distrai de Deus: a vaidade, a correria, a vontade de agradar a todos. Não se trata de fugir do mundo, mas de não deixar que ele ocupe o lugar que é de Deus.',
      },
      {
        tipo: 'citacao',
        texto: 'Não vos conformeis com este mundo, mas transformai-vos pela renovação do vosso espírito.',
        fonte: 'Romanos 12,2',
      },
      {
        tipo: 'paragrafo',
        texto: 'Antes de seguir, faça uma pausa e reze devagar, prestando atenção em cada palavra:',
      },
      { tipo: 'oracao', oracao: { id: 'ave-maria' } },
      {
        tipo: 'paragrafo',
        texto:
          'Ao longo do dia, quando perceber que o coração ficou agitado, repita em silêncio uma frase curta, como quem segura a mão da mãe:',
      },
      {
        tipo: 'oracao',
        oracao: {
          titulo: 'Jaculatória',
          paragrafos: ['Ó Maria concebida sem pecado, rogai por nós que recorremos a vós.'],
        },
      },
      {
        tipo: 'paragrafo',
        texto: 'Amanhã o caminho continua. Por hoje, basta isto: querer começar.',
      },
    ],
    oracaoFinal: {
      titulo: 'Vinde, Espírito Santo',
      paragrafos: [
        'Vinde, Espírito Santo, enchei os corações dos vossos fiéis e acendei neles o fogo do vosso amor.',
        'V. Enviai o vosso Espírito, e tudo será criado.',
        'R. E renovareis a face da terra.',
        'Oremos: Ó Deus, que instruístes os corações dos vossos fiéis com a luz do Espírito Santo, concedei-nos que no mesmo Espírito saibamos o que é reto e gozemos sempre de sua consolação. Por Cristo, Senhor nosso. Amém.',
      ],
    },
  },
  {
    numero: 2,
    exemplo: true,
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Pense no dia de ontem. O que ocupou a maior parte dos seus pensamentos? Uma preocupação, um desejo, uma mágoa, uma tela? Aquilo em que mais pensamos costuma ser aquilo que mais amamos, mesmo sem perceber.',
      },
      {
        tipo: 'citacao',
        texto: 'Onde está o teu tesouro, aí estará também o teu coração.',
        fonte: 'Mateus 6,21',
      },
      {
        tipo: 'paragrafo',
        texto:
          'Não é preciso resolver tudo hoje. Basta olhar com sinceridade e entregar a Deus o que você encontrou, do jeito que está. Jesus ensinou a pedir o pão de cada dia: um dia de cada vez.',
      },
      { tipo: 'oracao', oracao: { id: 'pai-nosso' } },
      {
        tipo: 'paragrafo',
        texto:
          'Peça a Nossa Senhora que guarde o seu coração. Ela guardava todas as coisas e as meditava no coração; com ela, aprendemos a guardar o que é de Deus e a soltar o resto.',
      },
    ],
    oracaoFinal: {
      titulo: 'À vossa proteção',
      paragrafos: [
        'À vossa proteção recorremos, Santa Mãe de Deus; não desprezeis as nossas súplicas em nossas necessidades, mas livrai-nos sempre de todos os perigos, ó Virgem gloriosa e bendita. Amém.',
      ],
    },
  },
  {
    numero: 3,
    exemplo: true,
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Para Montfort, a devoção a Maria nunca é um fim em si mesma. Ela é o caminho mais rápido, fácil, seguro e perfeito para chegar a Jesus. Assim como Deus veio ao mundo por meio dela, por ela também chegamos a Ele.',
      },
      {
        tipo: 'paragrafo',
        texto:
          'Quem se consagra não troca Jesus por Maria: entrega-se a Jesus pelas mãos dela, como quem pede à mãe que leve o presente ao filho. O que passa pelas mãos de Maria chega mais bonito.',
      },
      {
        tipo: 'oracao',
        oracao: {
          titulo: 'Totus tuus',
          paragrafos: ['Sou todo teu, e tudo o que é meu te pertence.'],
        },
      },
      {
        tipo: 'paragrafo',
        texto:
          'São João Paulo II fez dessas palavras o lema do seu pontificado. Repita-as hoje, devagar, e deixe que elas digam o que o seu coração ainda não sabe dizer.',
      },
    ],
    oracaoFinal: { id: 'o-senhora-minha' },
  },
]

// Uma licao: o nome e, quando ja esta no site, o texto.
export type Licao = TituloLicao & { conteudo?: ConteudoLicao }

// As 34 licoes, em ordem, cada uma com o texto quando ele ja esta no site.
export const LICOES: Licao[] = TITULOS_LICOES.map((titulo) => ({
  ...titulo,
  conteudo: CONTEUDOS_LICOES.find(({ numero }) => numero === titulo.numero),
}))

// A licao do numero (de 1 a TOTAL_LICOES). Um numero fora disso e erro de quem chamou: o endereco
// ja passa por numeroDoEndereco.
export function licaoDoNumero(numero: number): Licao {
  const licao = LICOES.find((item) => item.numero === numero)
  if (!licao) {
    throw new Error(`Licao ${numero} nao existe (de 1 a ${TOTAL_LICOES})`)
  }
  return licao
}

// O numero do endereco (/licoes/7 -> 7), ou null se nao e um numero de licao (de 1 a 34).
export function numeroDoEndereco(parametro: string | undefined): number | null {
  if (!parametro || !/^\d+$/.test(parametro)) {
    return null
  }
  const numero = Number(parametro)
  return numero >= 1 && numero <= TOTAL_LICOES ? numero : null
}

// A licao anterior e a seguinte (o numero, mesmo que o texto ainda nao esteja no site), ou null nas
// pontas.
export function licoesVizinhas(numero: number): { anterior: number | null; proxima: number | null } {
  return {
    anterior: numero > 1 ? numero - 1 : null,
    proxima: numero < TOTAL_LICOES ? numero + 1 : null,
  }
}

// O titulo e o texto de uma oracao da licao: a escrita nela ou a da tela Oracoes, pelo id.
export function textoDaOracao(oracao: OracaoEscrita | OracaoDoSite): OracaoEscrita {
  if ('titulo' in oracao) {
    return oracao
  }
  const doSite = ORACOES.find(({ id }) => id === oracao.id)
  if (!doSite) {
    throw new Error(`Oracao "${oracao.id}" nao existe em ORACOES`)
  }
  return { titulo: doSite.titulo, paragrafos: doSite.paragrafos }
}
