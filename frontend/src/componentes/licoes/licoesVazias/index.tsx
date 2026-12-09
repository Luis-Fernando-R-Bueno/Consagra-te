import { ArrowRight, BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROTA_ORACOES } from '../../../rotas'
import { TOTAL_LICOES } from '../licoesDados'
import './styles.css'

// Aviso da tela Licoes enquanto nenhuma licao esta no site: as licoes chegam aos poucos, e as
// oracoes ja podem ser rezadas.
function LicoesVazias() {
  return (
    <section className="licoes-vazias cor-cartao" aria-labelledby="licoes-vazias-titulo">
      <span className="licoes-vazias__icone" aria-hidden="true">
        <BookOpen size={28} strokeWidth={2} />
      </span>
      <h2 className="licoes-vazias__titulo" id="licoes-vazias-titulo">
        As lições estão a caminho.
      </h2>
      <p className="licoes-vazias__texto">
        As {TOTAL_LICOES} lições da apostila estão sendo digitadas e vão aparecer aqui, uma a uma. Enquanto isso, as
        orações já estão prontas para rezar.
      </p>
      <Link to={ROTA_ORACOES} className="botao botao--primario botao--seta licoes-vazias__botao">
        <span className="botao__texto">Ir para as orações</span>
        <ArrowRight className="botao__seta" size={18} strokeWidth={2.25} aria-hidden="true" />
      </Link>
    </section>
  )
}

export default LicoesVazias
