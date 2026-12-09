import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROTA_LICOES, ROTA_ORACOES } from '../../../rotas'
import CoroaEstrelas from '../coroaEstrelas'
import './styles.css'

// Abertura da pagina inicial, no formato do bible.com: o titulo grande em serifa a esquerda (com a
// palavra em italico), a frase e os dois botoes, e a arte a direita. No celular, tudo centralizado,
// com a arte embaixo.
function SecaoHero() {
  return (
    <section className="conteudo secao-hero" aria-labelledby="secao-hero-titulo">
      <div className="secao-hero__texto">
        <p className="selo secao-hero__selo">Consagração a Nossa Senhora</p>
        <h1 className="titulo-grande secao-hero__titulo" id="secao-hero-titulo">
          A Jesus, <em>por Maria.</em>
        </h1>
        <p className="secao-hero__descricao">
          As lições, as orações e as curiosidades da consagração a Nossa Senhora, num só lugar. Gratuito, aberto a todos
          e no seu celular.
        </p>
        <div className="secao-hero__acoes">
          <Link to={ROTA_LICOES} className="botao botao--primario botao--seta">
            <span className="botao__texto">Ver as lições</span>
            <ArrowRight className="botao__seta" size={18} strokeWidth={2.25} aria-hidden="true" />
          </Link>
          <Link to={ROTA_ORACOES} className="botao botao--secundario">
            Rezar as orações
          </Link>
        </div>
      </div>

      <CoroaEstrelas />
    </section>
  )
}

export default SecaoHero
