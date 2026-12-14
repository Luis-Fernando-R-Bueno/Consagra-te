import { useId } from 'react'
import { ALTURA, CRUZ_Y, LARGURA, NENHUM_PASSO, passosEm } from '../contasDados'
import ContasDoTerco from '../contasDoTerco'
import { PASSOS_TERCO } from '../tercoDados'
import useLupa from '../useLupa'
import './styles.css'

const RAIO_DA_LUPA = 130
const AUMENTO = 2.3

type DesenhoTercoProps = {
  // Os passos da parte do terco que esta embaixo da lupa (nenhum, com ela fechada).
  passos: number[]
  aoApontar: (passos: number[]) => void
}

// O desenho do terco, com o numero de cada passo ao lado do lugar dele. Ao passar o mouse (ou tocar),
// uma lupa amplia o trecho, e os numeros vao para as contas onde cada passo se reza.
// No toque, o nome do passo aparece embaixo do desenho, porque a lista fica fora da tela.
function DesenhoTerco({ passos, aoApontar }: DesenhoTercoProps) {
  const { desenho, vidro, ampliado, usada } = useLupa({
    largura: LARGURA,
    aumento: AUMENTO,
    maisBaixoNoToque: CRUZ_Y,
    aoApontar: (ponto) => aoApontar(ponto ? passosEm(ponto) : NENHUM_PASSO),
  })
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
      <figcaption className={`desenho-terco__legenda${passos.length > 0 ? ' desenho-terco__legenda--com-nomes' : ''}`}>
        <p className="desenho-terco__dica">
          {/* O CSS mostra so a do aparelho: a pagina vem pronta do build, que nao sabe qual e. */}
          <span className="desenho-terco__dica-mouse">Passe o mouse</span>
          <span className="desenho-terco__dica-toque">Toque</span> no terço para ver de perto onde se reza cada passo.
        </p>
        {/* Repete a lista dos passos: o leitor de tela ja tem a de verdade. */}
        <ul className="desenho-terco__nomes" aria-hidden="true">
          {passos.map((passo) => (
            <li key={passo}>
              <span className="desenho-terco__numero">{passo}</span>
              {PASSOS_TERCO[passo - 1].titulo}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  )
}

export default DesenhoTerco
