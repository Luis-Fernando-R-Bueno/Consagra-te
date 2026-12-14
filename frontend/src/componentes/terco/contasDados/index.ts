// Onde fica cada conta do desenho do terco e onde se reza cada passo, nas unidades do desenho. As contas
// sao calculadas: cinco dezenas em volta (com quatro contas grandes entre elas e a medalha embaixo) e,
// abaixo da medalha, uma conta grande, tres pequenas, outra grande e a cruz.
export const LARGURA = 400
export const ALTURA = 650
export const CENTRO = { x: 200, y: 180 }
export const RAIO = 160
export const MEDALHA_Y = CENTRO.y + RAIO

const DEZENAS = 5
const CONTAS_DA_DEZENA = 10

// Distancias ao longo da volta, em "espacos" entre duas contas pequenas.
const ATE_A_CONTA_GRANDE = 1.5
const ATE_A_MEDALHA = 2.2

export type Ponto = { x: number; y: number }
type Conta = Ponto & { grande: boolean }

const arredondar = (valor: number) => Math.round(valor * 10) / 10

function contasDaVolta(): Conta[] {
  const posicoes: { distancia: number; grande: boolean }[] = []
  let distancia = ATE_A_MEDALHA

  for (let dezena = 0; dezena < DEZENAS; dezena++) {
    if (dezena > 0) {
      distancia += ATE_A_CONTA_GRANDE
      posicoes.push({ distancia, grande: true })
      distancia += ATE_A_CONTA_GRANDE
    }
    for (let conta = 0; conta < CONTAS_DA_DEZENA; conta++) {
      posicoes.push({ distancia, grande: false })
      if (conta < CONTAS_DA_DEZENA - 1) {
        distancia += 1
      }
    }
  }

  const volta = distancia + ATE_A_MEDALHA
  return posicoes.map((posicao) => {
    // Comeca na medalha (embaixo) e sobe pela direita.
    const angulo = Math.PI / 2 - (posicao.distancia / volta) * 2 * Math.PI
    return {
      x: arredondar(CENTRO.x + RAIO * Math.cos(angulo)),
      y: arredondar(CENTRO.y + RAIO * Math.sin(angulo)),
      grande: posicao.grande,
    }
  })
}

const VOLTA = contasDaVolta()
// A conta grande junto da medalha, onde comeca a primeira dezena.
const PRIMEIRA_DEZENA: Conta = { x: CENTRO.x, y: 394, grande: true }
const TRES_AVE_MARIAS: Conta[] = [480, 462, 444].map((y) => ({ x: CENTRO.x, y, grande: false }))
const PRIMEIRO_PAI_NOSSO: Conta = { x: CENTRO.x, y: 510, grande: true }
const DEPOIS_DAS_TRES: Ponto = { x: CENTRO.x, y: 420 }
// O meio dos bracos da cruz, onde ficam o 1, o 2 e o 3.
export const CRUZ_Y = 572

export const CONTAS: Conta[] = [...VOLTA, PRIMEIRA_DEZENA, ...TRES_AVE_MARIAS, PRIMEIRO_PAI_NOSSO]

type NumeroDoPasso = {
  passo: number
  // Ao lado do terco, na legenda. O 7 (as dezenas) sai do 7 grande, no meio da volta.
  legenda: Ponto
  // Onde o passo se reza. Com mais de um lugar, o numero se divide.
  lugares: Ponto[]
}

export const NUMEROS: NumeroDoPasso[] = [
  { passo: 1, legenda: { x: 264, y: CRUZ_Y }, lugares: [{ x: 179, y: CRUZ_Y }] },
  { passo: 2, legenda: { x: 298, y: CRUZ_Y }, lugares: [{ x: 200, y: CRUZ_Y }] },
  { passo: 3, legenda: { x: 332, y: CRUZ_Y }, lugares: [{ x: 221, y: CRUZ_Y }] },
  { passo: 4, legenda: { x: 252, y: 510 }, lugares: [PRIMEIRO_PAI_NOSSO] },
  { passo: 5, legenda: { x: 252, y: 462 }, lugares: TRES_AVE_MARIAS },
  { passo: 6, legenda: { x: 252, y: 419 }, lugares: [DEPOIS_DAS_TRES] },
  { passo: 7, legenda: CENTRO, lugares: [PRIMEIRA_DEZENA, ...VOLTA.filter(({ grande }) => grande)] },
  { passo: 8, legenda: { x: 122, y: 372 }, lugares: [{ x: 190, y: MEDALHA_Y }] },
  { passo: 9, legenda: { x: 156, y: 372 }, lugares: [{ x: 210, y: MEDALHA_Y }] },
]

// Os passos de cada parte do terco, para dizer o que se reza onde a lupa esta.
const PARTES: { passos: number[]; pontos: Ponto[] }[] = [
  { passos: [1, 2, 3], pontos: [550, CRUZ_Y, 600, 630].map((y) => ({ x: CENTRO.x, y })) },
  { passos: [4], pontos: [PRIMEIRO_PAI_NOSSO] },
  { passos: [5], pontos: TRES_AVE_MARIAS },
  { passos: [6], pontos: [DEPOIS_DAS_TRES] },
  { passos: [7], pontos: [PRIMEIRA_DEZENA, CENTRO, ...VOLTA] },
  { passos: [8, 9], pontos: [{ x: CENTRO.x, y: MEDALHA_Y }] },
]
// Mais longe que isto de qualquer parte, a lupa esta no vazio. Pouco mais que a metade do raio, para o
// lado de dentro da volta ser todo do 7.
const LONGE = RAIO / 2 + 5

export const NENHUM_PASSO: number[] = []

// Os passos da parte do terco mais perto do ponto. Devolve sempre a mesma lista para a mesma parte, e o
// React so desenha de novo quando a parte muda.
export function passosEm({ x, y }: Ponto): number[] {
  let perto = LONGE
  let passos = NENHUM_PASSO

  for (const parte of PARTES) {
    for (const ponto of parte.pontos) {
      const distancia = Math.hypot(ponto.x - x, ponto.y - y)
      if (distancia <= perto) {
        perto = distancia
        passos = parte.passos
      }
    }
  }
  return passos
}
