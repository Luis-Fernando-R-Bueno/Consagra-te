import type { CSSProperties } from 'react'
import { CENTRO, CONTAS, MEDALHA_Y, NUMEROS, RAIO } from '../contasDados'
import './styles.css'

// As contas, a medalha, a cruz e os numeros dos passos, sem o <svg> em volta: o desenho (desenhoTerco)
// usa a mesma peca duas vezes, no tamanho normal e ampliada dentro da lupa.
function ContasDoTerco() {
  return (
    <>
      <g className="contas-terco__cordao">
        <circle cx={CENTRO.x} cy={CENTRO.y} r={RAIO} />
        <path d={`M${CENTRO.x} ${MEDALHA_Y}V540`} />
      </g>

      {CONTAS.map(({ x, y, grande }) => (
        <circle
          key={`${x} ${y}`}
          className={grande ? 'contas-terco__conta-grande' : 'contas-terco__conta'}
          cx={x}
          cy={y}
          r={grande ? 9 : 5.5}
        />
      ))}

      <circle className="contas-terco__medalha" cx={CENTRO.x} cy={MEDALHA_Y} r={19} />
      <text className="contas-terco__letra" x={CENTRO.x} y={MEDALHA_Y}>
        M
      </text>

      <path className="contas-terco__cruz" d="M193 536h14v29h25v14h-25v57h-14v-57h-25v-14h25z" />

      <text className="contas-terco__sete" x={CENTRO.x} y={CENTRO.y}>
        7
      </text>

      {NUMEROS.map(({ passo, legenda, lugares }) =>
        lugares.map((lugar, indice) => {
          // Na legenda aparece um numero so: os outros (e todos os 7) surgem no caminho.
          const soNoLugar = indice > 0 || passo === 7

          return (
            <g
              key={`${passo} ${lugar.x} ${lugar.y}`}
              className={`contas-terco__numero${soNoLugar ? ' contas-terco__numero--so-no-lugar' : ''}`}
              style={
                {
                  '--legenda-x': legenda.x,
                  '--legenda-y': legenda.y,
                  '--lugar-x': lugar.x,
                  '--lugar-y': lugar.y,
                } as CSSProperties
              }
            >
              <circle r={14} />
              <text>{passo}</text>
            </g>
          )
        }),
      )}
    </>
  )
}

export default ContasDoTerco
