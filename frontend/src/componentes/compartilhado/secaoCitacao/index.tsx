import './styles.css'

type SecaoCitacaoProps = {
  frase: string
  fonte: string
}

// Faixa de borda a borda, no cinza da superficie mais forte: uma frase de Nossa Senhora em serifa
// grande, centralizada, com a fonte embaixo. No meio da pagina inicial e no comeco do Santo Terco.
function SecaoCitacao({ frase, fonte }: SecaoCitacaoProps) {
  return (
    <section className="secao-citacao" aria-label="Uma palavra de Maria">
      <figure className="conteudo secao-citacao__figura">
        <blockquote className="secao-citacao__frase">
          <p>“{frase}”</p>
        </blockquote>
        <figcaption className="secao-citacao__fonte">{fonte}</figcaption>
      </figure>
    </section>
  )
}

export default SecaoCitacao
