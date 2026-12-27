import { oracaoPeloId } from '../../oracoes/oracoesDados'

// Quantas licoes a apostila tem. As licoes entram no site aos poucos, conforme sao digitadas.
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

// O quadro Medite: tres saudacoes, cada uma seguida do que se reza depois dela. A resposta e a mesma
// em todas as licoes; as saudacoes mudam de uma licao para outra.
export const RESPOSTA_DAS_SAUDACOES = 'Ave Maria…'

// As tres saudacoes de um quadro Medite.
export type SaudacoesDoMedite = [string, string, string]

// Saudacoes que a apostila repete em mais de um quadro: estas nas licoes 3 e 4, as do santuario nas
// licoes 1 e 11, as da Purissima nos dois quadros da licao 32 e os versos do Angelus nas licoes 12, 19, 20, 23, 27, 31 e 33.
const FILHA_MAE_E_ESPOSA: SaudacoesDoMedite = [
  'Salve, Virgem Maria, Filha de Deus Pai',
  'Salve, Virgem Maria, Mãe de Deus Filho',
  'Salve, Virgem Maria, Esposa do Espírito Santo',
]

// Os versos do Angelus, sem o "Salve, Virgem Maria", com as palavras destas licoes na apostila (a
// licao 5 tem os mesmos versos, com outras palavras).
const ANGELUS: SaudacoesDoMedite = [
  'E o Anjo anunciou a Maria, e ela concebeu do Espírito Santo',
  'Eis aqui a serva do Senhor; faça-se em mim segundo vossa palavra',
  'E o Verbo de Deus se fez carne e habitou entre nós',
]

const PURISSIMA_E_SANTA: SaudacoesDoMedite = [
  'Salve, Virgem Maria, Puríssima e santa',
  'Salve, Virgem Maria, Sacrário vivo',
  'Salve, Virgem Maria, Luz brilhante que ilumina o caminho do pecador',
]

const SANTUARIO_DA_TRINDADE: SaudacoesDoMedite = [
  'Salve, Virgem Maria, Santuário da Santíssima Trindade',
  'Salve, Virgem Maria, Paraíso terrestre do novo Adão, Nosso Senhor Jesus Cristo, cuja presença salvou a humanidade',
  'Salve, Virgem Maria, Tesoureira de todas as graças',
]

// Os quadros Medite de cada licao, pelo numero, na ordem da apostila: um quadro na maioria, mais
// de um (iguais ou diferentes) nas licoes que os trazem e nenhum nas que nao tem (a 8 e a 21). As saudacoes seguem a apostila, com a
// pontuacao da norma (as virgulas do vocativo e do aposto: "Salve, Virgem Maria, Santuário…"); quase
// todas comecam assim, mas um quadro pode trazer outros versos (os do Angelus, nas licoes 5, 12, 19, 20, 23, 27, 31 e 33).
// Enquanto o texto da licao nao esta no site, os quadros ficam um depois do outro.
export const MEDITES_DAS_LICOES: Partial<Record<number, SaudacoesDoMedite[]>> = {
  1: [SANTUARIO_DA_TRINDADE],
  2: [
    [
      'Salve, Virgem Maria, Causa da nossa alegria',
      'Salve, Virgem Maria, Refúgio dos pecadores',
      'Salve, Virgem Maria, Mãe das Dores, de amor e de misericórdia',
    ],
  ],
  3: [FILHA_MAE_E_ESPOSA, FILHA_MAE_E_ESPOSA],
  4: [
    FILHA_MAE_E_ESPOSA,
    [
      'Salve, Virgem Maria, Tesoureira do Coração de Jesus',
      'Salve, Virgem Maria, Canal precioso e perfeito por onde correm as misericórdias de Deus para a humanidade',
      'Salve, Virgem Maria, Dispensadora de todas as graças do Sagrado Coração de Jesus',
    ],
  ],
  5: [
    // Os versos do Angelus, sem o "Salve, Virgem Maria", como na apostila.
    [
      'O Anjo do Senhor anunciou a Maria, e ela concebeu do Espírito Santo',
      'Eis aqui a escrava do Senhor; faça-se em mim segundo vossa palavra',
      'E o Verbo se fez carne e habitou entre nós',
    ],
    [
      'Salve, Virgem Maria, Soberana do céu e da terra',
      'Salve, Virgem Maria, Condutora dos exércitos celestes',
      'Salve, Virgem Maria, Reparadora do gênero humano',
    ],
  ],
  6: [
    [
      'Salve, Virgem Maria, Vencedora dos inimigos de Deus',
      'Salve, Virgem Maria, de caridade ardente e de orações sublimes',
      'Salve, Virgem Maria, de humildade e mortificação profundas',
    ],
  ],
  7: [
    [
      'Salve, Virgem Maria, Sublime necessidade de Deus e dos homens',
      'Salve, Virgem Maria, Sublime Rainha de todos os Santos',
      'Salve, Virgem Maria, Corredentora nossa',
    ],
    [
      'Salve, Virgem Maria, Tesoureira do Coração de Jesus',
      'Salve, Virgem Maria, Paraíso terrestre da humanidade pecadora',
      'Salve, Virgem Maria, Bendita árvore da vida, que nos deu por fruto o Salvador',
    ],
  ],
  // Sem o quadro Medite na apostila.
  8: [],
  9: [
    [
      'Salve, Virgem Maria, Perfeito modelo da santidade',
      'Salve, Virgem Maria, Poderoso auxílio contra o inimigo',
      'Salve, Virgem Maria, Poderosa combatente sob o estandarte da fé',
    ],
    [
      'Salve, Virgem Maria, Rainha dos últimos tempos',
      'Salve, Virgem Maria, Vencedora das batalhas celestiais',
      'Salve, Virgem Maria, cujos pés esmagam a cabeça da serpente infernal',
    ],
  ],
  10: [
    [
      'Salve, Virgem Maria, Recrutadora dos exércitos celestes',
      'Salve, Virgem Maria, cuja força e proteção são garantias de vitória aos seus consagrados',
      'Salve, Virgem Maria, Arma secreta e poderosa de Deus Pai contra o mal',
    ],
  ],
  11: [
    SANTUARIO_DA_TRINDADE,
    [
      'Salve, Virgem Maria, Doçura do coração que busca Jesus',
      'Salve, Virgem Maria, Consoladora dos aflitos',
      'Salve, Virgem Maria, Fonte preciosa de amor dos mais sedentos',
    ],
  ],
  12: [ANGELUS],
  13: [
    [
      'Salve, Virgem Maria, Consolo do Coração de Jesus',
      'Salve, Virgem Maria, Fortaleza nos momentos de cruz',
      'Salve, Virgem Maria, Tesouro precioso entregue aos homens',
    ],
    [
      'Salve, Virgem Maria, Arca da Aliança',
      'Salve, Virgem Maria, Mãe da Divina Providência',
      'Salve, Virgem Maria, Saúde dos enfermos',
    ],
  ],
  14: [
    [
      'Salve, Virgem Maria, Escrava de amor da Santíssima Trindade',
      'Salve, Virgem Maria, Terra fértil da Santíssima Trindade',
      'Salve, Virgem Maria, Árvore perfeita cujos frutos alcançaram a salvação para toda a humanidade',
    ],
  ],
  15: [
    [
      'Salve, Virgem Maria, Vaso insigne de devoção',
      'Salve, Virgem Maria, Mãe da Divina Misericórdia',
      'Salve, Virgem Maria, Redoma de amor e proteção para todos os que lhe são consagrados',
    ],
  ],
  16: [
    [
      'Salve, Virgem Maria, Sede da Sabedoria',
      'Salve, Virgem Maria, Tesoureira do Coração de Jesus',
      'Salve, Virgem Maria, Porta do Céu e Advogada dos pecadores',
    ],
  ],
  17: [
    [
      'Salve, Virgem Maria, cujo silêncio desbaratou os planos de Satanás',
      'Salve, Virgem Maria, Mulher vestida de sol, cujo brilho cega o inferno',
      'Salve, Virgem Maria, cujos pés esmagam as estratégias do mal e cujo manto protege os consagrados',
    ],
    // So "Salve, Maria", sem o "Virgem", como na apostila.
    [
      'Salve, Maria, cujo Coração Imaculado infunde raios de amor',
      'Salve, Maria, cujo Coração Eucarístico inflama as almas de amor esponsal',
      'Salve, Maria, que acompanhais vossos devotos com especial amparo na hora da morte',
    ],
  ],
  18: [
    [
      'Salve, Virgem Maria, Alegria dos anjos',
      'Salve, Virgem Maria, Enlevo dos anjos',
      'Salve, Virgem Maria, Vitória dos humildes',
    ],
  ],
  19: [ANGELUS],
  20: [ANGELUS],
  // Sem o quadro Medite na apostila.
  21: [],
  22: [
    [
      'Salve, Virgem Maria, Imaculada Conceição e Rainha das Vitórias',
      'Salve, Virgem Maria, Ternura do Coração de Jesus para a humanidade',
      'Salve, Virgem Maria, Fonte inesgotável de amor eucarístico',
    ],
    [
      'Salve, Virgem Maria, Tesouro da Santíssima Trindade',
      'Salve, Virgem Maria, Tesoureira do Coração de Jesus',
      'Salve, Virgem Maria, Abismo de humildade, cheia das graças de Deus Pai',
    ],
  ],
  23: [
    [
      'Salve, Virgem Maria, Lua brilhante para levar ao bom caminho os que caminham nas trevas do pecado',
      'Salve, Virgem Maria, Porta-estandarte daqueles que combatem por Cristo',
      'Salve, Virgem Maria, cujo nome causa terror aos infernos',
    ],
    ANGELUS,
  ],
  24: [
    [
      'Salve, Virgem Maria, Rainha de todas as flores que perfumam os jardins celestes',
      'Salve, Virgem Maria, cujo sorriso traz conforto e alegria à alma de seus devotos',
      'Salve, Virgem Maria, cujo manto protetor se estende para esconder seus filhos do maligno',
    ],
    [
      'Salve, Virgem Maria, Sala dos sacramentos divinos',
      'Salve, Virgem Maria, Filha diletíssima de Deus Pai',
      'Salve, Virgem Maria, que não se deixa vencer em amor e bondade',
    ],
  ],
  25: [
    [
      'Salve, Virgem Maria, que nos livra dos assaltos do inimigo',
      'Salve, Virgem Maria, Divina estrela dos montes',
      'Salve, Virgem Maria, Amparo dos órfãos e das viúvas',
    ],
    [
      'Salve, Virgem Maria, Rainha do céu e da terra',
      'Salve, Virgem Maria, Moradia digna do Verbo de Deus encarnado',
      'Salve, Virgem Maria, Mãe do silêncio e da obediência',
    ],
  ],
  26: [
    [
      'Salve, Virgem Maria, Esperança dos penitentes',
      'Salve, Virgem Maria, Rainha concebida sem pecado original',
      'Salve, Virgem Maria, Rainha dos confessores',
    ],
    [
      'Salve, Virgem Maria, cujas mãos purificam tudo o que tocam',
      'Salve, Virgem Maria, cujo coração ama e protege todos os que a ela se entregam',
      'Salve, Virgem Maria, cujos pés esmagam todas as estratégias do mal na vida de seus filhos',
    ],
  ],
  27: [
    [
      'Salve, Virgem Maria, Sacrário vivo e perfeito para conter o Salvador',
      'Salve, Virgem Maria, cuja vida somente busca a maior glória de Deus',
      'Salve, Virgem Maria, Escola de amor e sabedoria que formou o mais obediente e santo dos mestres',
    ],
    ANGELUS,
  ],
  28: [
    [
      'Salve, Virgem Maria, Paz e doçura dos corações',
      'Salve, Virgem Maria, Destruidora dos ódios e rancores',
      'Salve, Virgem Maria, coroada pela Santíssima Trindade',
    ],
    [
      'Salve, Virgem Maria, Rainha dos confessores',
      'Salve, Virgem Maria, Consoladora dos aflitos',
      'Salve, Virgem Maria, Rainha das famílias',
    ],
  ],
  29: [
    [
      'Salve, Virgem Maria, Arca da Aliança que leva a salvação',
      'Salve, Virgem Maria, Arca de Noé, que acolhe em seu interior seus filhos para não se afogarem nas águas do pecado',
      'Salve, Virgem Maria, Guardiã dos tesouros celestes nas almas a vós confiadas',
    ],
    [
      'Salve, Virgem Maria, Mãe dos filhos obedientes',
      'Salve, Virgem Maria, Morada ilustre de doçura',
      'Salve, Virgem Maria, Morada das almas mais espirituais',
    ],
  ],
  30: [
    [
      'Salve, Virgem Maria, Doçura do coração que perdoa',
      'Salve, Virgem Maria, Modelo de perdão e reconciliação',
      'Salve, Virgem Maria, Consolo dos corações feridos',
    ],
    [
      'Salve, Virgem Maria, Mãe do Puro Amor',
      'Salve, Virgem Maria, Mansidão divina nas tormentas da vida',
      'Salve, Virgem Maria, Esperança dos penitentes',
    ],
  ],
  31: [
    // A segunda e a terceira saudam Sao Jose, como na apostila.
    [
      'Salve, Virgem Maria, Esposa amorosa de São José',
      'Salve, São José, Patrono da Sagrada Família',
      'Salve, São José, Defensor do Menino Jesus',
    ],
    ANGELUS,
  ],
  32: [PURISSIMA_E_SANTA, PURISSIMA_E_SANTA],
  33: [
    ANGELUS,
    [
      'Salve, Virgem Maria, cujo coração foi transpassado por amor à humanidade',
      'Salve, Virgem Maria, em pé diante da cruz por amor',
      'Salve, Virgem Maria, Flor celeste',
    ],
  ],
  34: [
    [
      'Salve, Virgem Maria, Sol do novo amanhecer',
      'Salve, Virgem Maria, Farol da vida a renascer',
      'Salve, Virgem Maria, Poema de amor composto por Deus Pai',
    ],
  ],
}

// Os quadros Medite da licao, em ordem (nenhum se o numero nao e de uma licao do sumario).
export function meditesDaLicao(numero: number): SaudacoesDoMedite[] {
  return MEDITES_DAS_LICOES[numero] ?? []
}

// O quadro Oracao, no fim da licao (antes do Diario espiritual): a oracao da propria licao, pelo
// numero, escrita aqui ou da tela Oracoes pelo id, ou null na licao que nao tem a Oracao na apostila.
// Entram aos poucos, como as saudacoes do Medite.
export const ORACOES_DAS_LICOES: Partial<Record<number, OracaoEscrita | OracaoDoSite | null>> = {
  // Sem a Oracao na apostila: as licoes terminam nas Perguntas.
  27: null,
  30: null,
}

// A oracao da licao que ainda nao tem a dela em ORACOES_DAS_LICOES. Sai daqui quando as 34
// estiverem no site.
export const ORACAO_PADRAO_DA_LICAO: OracaoEscrita = {
  titulo: 'Vinde, Espírito Santo',
  paragrafos: [
    'Vinde, Espírito Santo, enchei os corações dos vossos fiéis e acendei neles o fogo do vosso amor.',
    'V. Enviai o vosso Espírito, e tudo será criado.',
    'R. E renovareis a face da terra.',
    'Oremos: Ó Deus, que instruístes os corações dos vossos fiéis com a luz do Espírito Santo, concedei-nos que no mesmo Espírito saibamos o que é reto e gozemos sempre de sua consolação. Por Cristo, Senhor nosso. Amém.',
  ],
}

// A oracao do quadro Oracao da licao: a dela, a padrao enquanto a dela nao chega, ou null na licao
// sem a Oracao.
export function oracaoDaLicao(numero: number): OracaoEscrita | OracaoDoSite | null {
  const oracao = ORACOES_DAS_LICOES[numero]
  return oracao === undefined ? ORACAO_PADRAO_DA_LICAO : oracao
}

// As licoes que nao tem o Diario espiritual na apostila.
export const LICOES_SEM_DIARIO: number[] = [27, 30]

// Se a licao tem o Diario espiritual (quase todas).
export function temDiarioEspiritual(numero: number): boolean {
  return !LICOES_SEM_DIARIO.includes(numero)
}

// A secao Perguntas, das licoes que a trazem na apostila: as perguntas, na ordem, quantas linhas de
// resposta cada uma tem e o lugar da secao na licao (depois de qual quadro Medite, contando de 1).
export type PerguntasDaLicao = {
  perguntas: string[]
  linhas: number
  depoisDoMedite: number
}

// As Perguntas de cada licao que as tem, pelo numero. Entram aos poucos.
export const PERGUNTAS_DAS_LICOES: Partial<Record<number, PerguntasDaLicao>> = {
  13: {
    perguntas: [
      'Qual o fim último desta verdadeira devoção?',
      'Qual deverá ser o papel de um verdadeiro escravo de amor no mundo?',
      'Quais serão as armas usadas por este exército que a Santíssima Virgem está levantando nestes dias?',
    ],
    linhas: 2,
    depoisDoMedite: 1,
  },
  15: {
    perguntas: [
      'Qual o tipo de escravidão que cabe a todas as criaturas?',
      'Qual é o tipo de escravidão que agrada a Deus e por quê?',
      'Quais são as condições de Nosso Senhor Jesus Cristo para segui-lo?',
      'Qual é o papel de um mediador?',
      'O que torna a Santíssima Virgem Maria a nossa mediadora?',
    ],
    linhas: 2,
    depoisDoMedite: 1,
  },
  // A ultima parte da licao, que nao tem a Oracao nem o Diario espiritual.
  27: {
    perguntas: [
      'Por que a devoção à Santíssima Virgem é um caminho seguro?',
      'Por que a devoção à Santíssima Virgem é um caminho perfeito?',
      'Quais os benefícios que uma alma recebe ao se dar à Santíssima Virgem?',
      'O que a Santíssima Virgem faz com as boas obras que lhe entregamos?',
    ],
    linhas: 2,
    depoisDoMedite: 2,
  },
  // Como a 27: a ultima parte da licao, que nao tem a Oracao nem o Diario espiritual.
  30: {
    perguntas: [
      'Cite alguns exemplos do que a Santíssima Virgem dá aos seus escravos de amor.',
      'Por que a devoção é um caminho curto e perfeito?',
      'Quem primeiro passou por este caminho perfeito?',
      'Quais as diferenças que você nota entre os predestinados e os réprobos?',
    ],
    linhas: 2,
    depoisDoMedite: 2,
  },
}

// O texto de uma licao, que entra no site quando e digitado. A oracao do fim nao fica aqui, e sim em
// ORACOES_DAS_LICOES: o quadro aparece mesmo antes do texto.
export type ConteudoLicao = {
  // O numero da licao em TITULOS_LICOES.
  numero: number
  // Texto de exemplo, so para ver o formato: nao e o da apostila. Nao aparece na tela; marca os
  // textos que saem quando os da apostila entrarem.
  exemplo: boolean
  blocos: BlocoLicao[]
}

// Os textos ja no site, em ordem. Por enquanto, so o da licao 1, e ele e um EXEMPLO, escrito so para
// ver como a tela fica (com o titulo verdadeiro da apostila): sai quando as licoes da apostila forem
// digitadas.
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
        texto: 'Amanhã o caminho continua. Por hoje, basta isto: querer começar.',
      },
    ],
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
  const { titulo, paragrafos } = oracaoPeloId(oracao.id)
  return { titulo, paragrafos }
}
