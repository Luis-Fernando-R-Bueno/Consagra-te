// As leituras do dia (a primeira, o salmo, a segunda, quando ha, e o Evangelho) vem da API Liturgia Diaria
// (https://github.com/Dancrf/liturgia-diaria), que traz a liturgia da CNBB de cada dia. O navegador
// busca ao abrir a tela, e o site nunca precisa ser atualizado (ver "Evangelho do dia pela API
// Liturgia Diária" em docs/decisoes.md).
export const ENDERECO_DA_API = 'https://liturgia.up.railway.app/v2/'

// Onde ler a liturgia do dia se a API nao responder.
export const ENDERECO_DA_LITURGIA_CNBB = 'https://www.cnbb.org.br/liturgia-diaria/'

export type DataDoDia = {
  dia: number
  mes: number
  ano: number
}

export type Leitura = {
  // Ex.: "Is 41,13-20".
  referencia: string
  // Ex.: "Leitura do livro do profeta Isaías".
  titulo: string
  texto: string
}

export type Salmo = {
  // Ex.: "Sl 144(145)".
  referencia: string
  // O refrao que o povo responde (ex.: "Misericórdia e piedade é o Senhor!"), quando a API traz.
  refrao?: string
  texto: string
}

export type LeiturasDoDia = {
  // Ex.: "10 de dezembro de 2026".
  data: string
  // O dia na liturgia (ex.: "5ª feira da 2ª Semana do Advento").
  liturgia: string
  primeiraLeitura?: Leitura
  salmo?: Salmo
  // So nos domingos e nas solenidades; nos outros dias a API manda a lista vazia.
  segundaLeitura?: Leitura
  evangelho: Leitura
}

// O dia de hoje no Brasil (horario de Brasilia), e nao no fuso do aparelho, para as leituras serem
// as do dia no calendario da CNBB.
export function dataDeHoje(agora: Date = new Date()): DataDoDia {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
  }).formatToParts(agora)
  const parte = (tipo: string) => Number(partes.find(({ type }) => type === tipo)?.value)

  return { dia: parte('day'), mes: parte('month'), ano: parte('year') }
}

export function chaveDaData({ dia, mes, ano }: DataDoDia): string {
  return `${ano}-${mes}-${dia}`
}

export function enderecoDasLeituras({ dia, mes, ano }: DataDoDia): string {
  return `${ENDERECO_DA_API}?dia=${dia}&mes=${mes}&ano=${ano}`
}

const MESES = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
]

// "10/12/2026" vira "10 de dezembro de 2026"; o que nao estiver nesse formato fica como veio.
export function dataPorExtenso(data: string): string {
  const partes = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(data.trim())
  const mes = partes ? MESES[Number(partes[2]) - 1] : undefined
  if (!partes || !mes) {
    return data.trim()
  }
  return `${Number(partes[1])} de ${mes} de ${partes[3]}`
}

function textoValido(valor: unknown): valor is string {
  return typeof valor === 'string' && valor.trim() !== ''
}

// A primeira leitura de uma lista da API (alguns dias trazem mais de uma opcao), ou undefined se a
// lista vier vazia ou sem a referencia e o texto.
function lerLeitura(lista: unknown, tituloPadrao: string): Leitura | undefined {
  const primeira: unknown = Array.isArray(lista) ? lista[0] : undefined
  if (typeof primeira !== 'object' || primeira === null) {
    return undefined
  }
  const { referencia, titulo, texto } = primeira as Record<string, unknown>
  if (!textoValido(referencia) || !textoValido(texto)) {
    return undefined
  }
  return {
    referencia: referencia.trim(),
    titulo: textoValido(titulo) ? titulo.trim() : tituloPadrao,
    texto: texto.trim(),
  }
}

function lerSalmo(lista: unknown): Salmo | undefined {
  const primeiro: unknown = Array.isArray(lista) ? lista[0] : undefined
  if (typeof primeiro !== 'object' || primeiro === null) {
    return undefined
  }
  const { referencia, refrao, texto } = primeiro as Record<string, unknown>
  if (!textoValido(referencia) || !textoValido(texto)) {
    return undefined
  }
  return {
    referencia: referencia.trim(),
    refrao: textoValido(refrao) ? refrao.trim() : undefined,
    texto: texto.trim(),
  }
}

// Le as leituras na resposta da API e confere o que a tela usa. Sem o Evangelho (a API mudou ou
// respondeu outra coisa), devolve undefined e a tela mostra o aviso de erro; sem a primeira leitura,
// o salmo ou a segunda leitura, a tela mostra so o que veio.
export function extrairLeituras(resposta: unknown): LeiturasDoDia | undefined {
  if (typeof resposta !== 'object' || resposta === null) {
    return undefined
  }
  const { data, liturgia, leituras } = resposta as Record<string, unknown>
  const listas = (typeof leituras === 'object' && leituras !== null ? leituras : {}) as Record<string, unknown>
  const evangelho = lerLeitura(listas.evangelho, 'Proclamação do Evangelho de Jesus Cristo')
  if (!textoValido(data) || !textoValido(liturgia) || !evangelho) {
    return undefined
  }

  return {
    data: dataPorExtenso(data),
    liturgia: liturgia.trim(),
    primeiraLeitura: lerLeitura(listas.primeiraLeitura, 'Primeira leitura'),
    salmo: lerSalmo(listas.salmo),
    segundaLeitura: lerLeitura(listas.segundaLeitura, 'Segunda leitura'),
    evangelho,
  }
}

// Alguns textos da API vem em mais de um paragrafo, separados por quebra de linha.
export function dividirParagrafos(texto: string): string[] {
  return texto
    .split(/\n+/)
    .map((paragrafo) => paragrafo.trim())
    .filter(Boolean)
}

// As estrofes do salmo: um paragrafo por estrofe, sem o travessao do comeco ("– Ó meu Deus").
export function dividirEstrofes(texto: string): string[] {
  return dividirParagrafos(texto).map((estrofe) => estrofe.replace(/^[–—-]\s*/, ''))
}

export type TrechoDoTexto = { tipo: 'texto'; valor: string } | { tipo: 'versiculo'; valor: string }

// Na API, o numero do versiculo vem colado na palavra seguinte ("multidão: 11“Em verdade" e
// "15Quem tem ouvidos"). Separa os numeros para a tela os mostrar pequenos e acima da linha. Um
// numero com espaco depois ("os 12 apostolos") ou com ª e º ("5ª feira") e texto.
const VERSICULO = /(?<!\d)(\d{1,3})(?=[^\s\d.,;:ªº°%)\]–-])/g

export function dividirVersiculos(texto: string): TrechoDoTexto[] {
  const trechos: TrechoDoTexto[] = []
  let inicio = 0
  for (const encontrado of texto.matchAll(VERSICULO)) {
    const posicao = encontrado.index
    if (posicao > inicio) {
      trechos.push({ tipo: 'texto', valor: texto.slice(inicio, posicao) })
    }
    trechos.push({ tipo: 'versiculo', valor: encontrado[1] })
    inicio = posicao + encontrado[0].length
  }
  if (inicio < texto.length) {
    trechos.push({ tipo: 'texto', valor: texto.slice(inicio) })
  }
  return trechos
}
