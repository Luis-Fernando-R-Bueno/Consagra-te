import { CITACAO } from '../apresentacaoDados'
import './styles.css'

// Faixa do meio da pagina, de borda a borda, no cinza da superficie mais forte: a frase de Nossa
// Senhora em serifa grande, centralizada, com a fonte embaixo.
function SecaoCitacao() {
  return (
    <section className="secao-citacao" aria-label="Uma palavra de Maria">
      <figure className="conteudo secao-citacao__figura">
        <blockquote className="secao-citacao__frase">
          <p>“{CITACAO.frase}”</p>
        </blockquote>
        <figcaption className="secao-citacao__fonte">{CITACAO.fonte}</figcaption>
      </figure>
    </section>
  )
}

export default SecaoCitacao
