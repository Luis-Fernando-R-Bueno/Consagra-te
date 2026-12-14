import './styles.css'

export type SecaoDeLeitura = {
  id: string
  titulo: string
  paragrafos: string[]
  // A frase final da secao, maior, em serifa italica, com uma linha vermelha ao lado.
  fecho?: string
}

// Secoes de texto numa coluna de leitura, em Source Serif 4, nas telas A consagracao e Quem somos.
function SecoesDeLeitura({ secoes }: { secoes: SecaoDeLeitura[] }) {
  return (
    <>
      {secoes.map(({ id, titulo, paragrafos, fecho }) => (
        <section key={id} className="secao-leitura" aria-labelledby={`${id}-titulo`}>
          <h2 className="titulo-secao" id={`${id}-titulo`}>
            {titulo}
          </h2>
          <div className="secao-leitura__texto">
            {paragrafos.map((paragrafo) => (
              <p key={paragrafo}>{paragrafo}</p>
            ))}
            {fecho && <p className="secao-leitura__fecho">{fecho}</p>}
          </div>
        </section>
      ))}
    </>
  )
}

export default SecoesDeLeitura
