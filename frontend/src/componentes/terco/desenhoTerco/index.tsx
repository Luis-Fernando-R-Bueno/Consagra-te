import { useId } from 'react'
import { ALTURA, LARGURA } from '../contasDados'
import ContasDoTerco from '../contasDoTerco'
import useLupa from '../useLupa'
import './styles.css'

const RAIO_DA_LUPA = 130
const AUMENTO = 2.3

// O desenho do terco, com o numero de cada passo ao lado do lugar dele. Ao passar o mouse (ou tocar),
// uma lupa amplia o trecho, e os numeros vao para as contas onde cada passo se reza.
function DesenhoTerco() {
  const { desenho, vidro, ampliado, usada } = useLupa({ largura: LARGURA, aumento: AUMENTO })
  const idDoRecorte = useId()

  return (
    <figure className="desenho-terco">
      <svg
        ref={desenho}
        className="desenho-terco__imagem"
        viewBox={`0 0 ${LARGURA} ${ALTURA}`}
        role="img"
        aria-label="Desenho de um terço com o número de cada passo: 1, 2 e 3 na cruz; 4 na primeira conta grande; 5 nas três contas pequenas; 6 no espaço depois delas; 7 nas cinco dezenas em volta; 8 e 9 na medalha."
      >
        <ContasDoTerco />

        {usada && (
          <g ref={vidro} className="desenho-terco__lupa" opacity={0}>
            <clipPath id={idDoRecorte}>
              <circle r={RAIO_DA_LUPA} />
            </clipPath>
            <circle className="desenho-terco__fundo-da-lupa" r={RAIO_DA_LUPA} />
            <g clipPath={`url(#${idDoRecorte})`}>
              <g ref={ampliado}>
                <ContasDoTerco />
              </g>
            </g>
            <circle className="desenho-terco__aro" r={RAIO_DA_LUPA} />
          </g>
        )}
      </svg>
      <figcaption className="desenho-terco__dica">
        {/* O CSS mostra so a do aparelho: a pagina vem pronta do build, que nao sabe qual e. */}
        <span className="desenho-terco__dica-mouse">Passe o mouse</span>
        <span className="desenho-terco__dica-toque">Toque</span> no terço para ver de perto onde se reza cada passo.
      </figcaption>
    </figure>
  )
}

export default DesenhoTerco
