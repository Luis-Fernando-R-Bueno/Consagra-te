import './styles.css'

// O desenho do terco, com o numero de cada passo no lugar dele. As contas sao calculadas aqui: cinco
// dezenas em volta (com quatro contas grandes entre elas e a medalha embaixo) e, abaixo da medalha,
// uma conta grande, tres pequenas, outra grande e a cruz.
const LARGURA = 400
const ALTURA = 650
const CENTRO = { x: 200, y: 180 }
const RAIO = 160
const MEDALHA_Y = CENTRO.y + RAIO

const DEZENAS = 5
const CONTAS_DA_DEZENA = 10

// Distancias ao longo da volta, em "espacos" entre duas contas pequenas.
const ATE_A_CONTA_GRANDE = 1.5
const ATE_A_MEDALHA = 2.2

type Conta = { x: number; y: number; grande: boolean }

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

const CONTAS: Conta[] = [
  ...contasDaVolta(),
  { x: CENTRO.x, y: 394, grande: true },
  { x: CENTRO.x, y: 444, grande: false },
  { x: CENTRO.x, y: 462, grande: false },
  { x: CENTRO.x, y: 480, grande: false },
  { x: CENTRO.x, y: 510, grande: true },
]

// O numero de cada passo ao lado do lugar dele. O 7 (as dezenas) fica a parte, grande, no
// meio da volta.
const NUMEROS = [
  { passo: 1, x: 264, y: 572 },
  { passo: 2, x: 298, y: 572 },
  { passo: 3, x: 332, y: 572 },
  { passo: 4, x: 252, y: 510 },
  { passo: 5, x: 252, y: 462 },
  { passo: 6, x: 252, y: 419 },
  { passo: 8, x: 122, y: 372 },
  { passo: 9, x: 156, y: 372 },
]

function DesenhoTerco() {
  return (
    <svg
      className="desenho-terco"
      viewBox={`0 0 ${LARGURA} ${ALTURA}`}
      role="img"
      aria-label="Desenho de um terço com o número de cada passo: 1, 2 e 3 na cruz; 4 na primeira conta grande; 5 nas três contas pequenas; 6 no espaço depois delas; 7 nas cinco dezenas em volta; 8 e 9 na medalha."
    >
      <g className="desenho-terco__cordao">
        <circle cx={CENTRO.x} cy={CENTRO.y} r={RAIO} />
        <path d={`M${CENTRO.x} ${MEDALHA_Y}V540`} />
      </g>

      {CONTAS.map(({ x, y, grande }) => (
        <circle
          key={`${x} ${y}`}
          className={grande ? 'desenho-terco__conta-grande' : 'desenho-terco__conta'}
          cx={x}
          cy={y}
          r={grande ? 9 : 5.5}
        />
      ))}

      <circle className="desenho-terco__medalha" cx={CENTRO.x} cy={MEDALHA_Y} r={19} />
      <text className="desenho-terco__letra" x={CENTRO.x} y={MEDALHA_Y}>
        M
      </text>

      <path className="desenho-terco__cruz" d="M193 536h14v29h25v14h-25v57h-14v-57h-25v-14h25z" />

      <text className="desenho-terco__sete" x={CENTRO.x} y={CENTRO.y}>
        7
      </text>

      {NUMEROS.map(({ passo, x, y }) => (
        <g key={passo} className="desenho-terco__numero">
          <circle cx={x} cy={y} r={14} />
          <text x={x} y={y}>
            {passo}
          </text>
        </g>
      ))}
    </svg>
  )
}

export default DesenhoTerco
