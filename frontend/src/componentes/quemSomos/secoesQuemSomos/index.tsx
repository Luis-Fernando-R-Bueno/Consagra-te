import { SECOES_QUEM_SOMOS } from '../quemSomosDados'
import './styles.css'

// As secoes de texto de Quem somos (A consagracao, O Consagra-te e De onde vem o conteudo), numa
// coluna de leitura, em Source Serif 4. O fecho de uma secao e a frase final, maior, em serifa
// italica, com uma linha vermelha ao lado.
function SecoesQuemSomos() {
  return (
    <>
      {SECOES_QUEM_SOMOS.map(({ id, titulo, paragrafos, fecho }) => (
        <section key={id} className="secao-quem-somos" aria-labelledby={`${id}-titulo`}>
          <h2 className="titulo-secao" id={`${id}-titulo`}>
            {titulo}
          </h2>
          <div className="secao-quem-somos__texto">
            {paragrafos.map((paragrafo) => (
              <p key={paragrafo}>{paragrafo}</p>
            ))}
            {fecho && <p className="secao-quem-somos__fecho">{fecho}</p>}
          </div>
        </section>
      ))}
    </>
  )
}

export default SecoesQuemSomos
