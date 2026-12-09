import { Link } from 'react-router-dom'
import { ROTA_LICOES, ROTA_ORACOES } from '../../../rotas'
import TextoQueRola from '../../compartilhado/textoQueRola'
import CoroaEstrelas from '../coroaEstrelas'
import './styles.css'

// Abertura da pagina inicial, no formato do bible.com: o titulo grande em serifa a esquerda (com a
// palavra em italico), a frase e os dois botoes, e a arte a direita. No celular, tudo centralizado,
// com a arte embaixo.
function SecaoHero() {
  return (
    <section className="conteudo secao-hero" aria-labelledby="secao-hero-titulo">
      <div className="secao-hero__texto">
        <h1 className="titulo-grande secao-hero__titulo" id="secao-hero-titulo">
          A Jesus, <em>por Maria.</em>
        </h1>
        <p className="secao-hero__descricao">
          As lições, as orações e as curiosidades da consagração a Nossa Senhora, num só lugar. Gratuito, aberto a todos
          e no seu celular.
        </p>
        {/* As letras dos dois botoes rolam no hover, como nos do topo do Divulga
            (compartilhado/textoQueRola). */}
        <div className="secao-hero__acoes">
          <Link to={ROTA_LICOES} className="botao botao--primario">
            <TextoQueRola texto="Ver as lições" />
          </Link>
          <Link to={ROTA_ORACOES} className="botao botao--secundario">
            <TextoQueRola texto="Rezar as orações" />
          </Link>
        </div>
      </div>

      <CoroaEstrelas />
    </section>
  )
}

export default SecaoHero
