import { ORACOES } from '../../oracoes/oracoesDados'

// Quantas licoes a apostila tem. As licoes entram no site aos poucos, conforme sao digitadas (ver
// "Conteúdo da apostila" em docs/ideias.md).
export const TOTAL_LICOES = 34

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

export type Licao = {
  // De 1 a TOTAL_LICOES; tambem e o endereco (/licoes/1).
  numero: number
  titulo: string
  // Licao de exemplo, so para ver o formato: o texto nao e o da apostila.
  exemplo: boolean
  blocos: BlocoLicao[]
  // A oracao do fim da licao, antes do espaco para escrever o que sentiu.
  oracaoFinal: OracaoEscrita | OracaoDoSite
}

// As licoes ja no site, em ordem. Por enquanto, tres licoes de EXEMPLO, so para ver como a tela
// fica: os textos foram escritos para o modelo e saem quando as licoes da apostila entrarem.
export const LICOES: Licao[] = [
  {
    numero: 1,
    titulo: 'O começo do caminho',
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
    titulo: 'O que ocupa o coração',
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
    titulo: 'Maria, o caminho mais curto',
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

// Os numeros de 1 a TOTAL_LICOES, para a lista e o seletor.
export const NUMEROS_LICOES = Array.from({ length: TOTAL_LICOES }, (_, indice) => indice + 1)

// A licao do numero, ou undefined se ainda nao esta no site.
export function licaoDoNumero(numero: number): Licao | undefined {
  return LICOES.find((licao) => licao.numero === numero)
}

// O numero do endereco (/licoes/7 -> 7), ou null se nao e um numero de licao (de 1 a 34).
export function numeroDoEndereco(parametro: string | undefined): number | null {
  if (!parametro || !/^\d+$/.test(parametro)) {
    return null
  }
  const numero = Number(parametro)
  return numero >= 1 && numero <= TOTAL_LICOES ? numero : null
}

// A licao anterior e a seguinte (o numero, mesmo que ainda nao esteja no site), ou null nas pontas.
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
