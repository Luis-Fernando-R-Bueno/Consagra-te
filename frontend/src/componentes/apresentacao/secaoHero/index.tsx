import { Link } from 'react-router-dom'
import { ROTA_CONSAGRACAO } from '../../../rotas'
import { BOTAO_COMECAR } from '../../compartilhado/marcacaoMenu'
import TextoQueRola from '../../compartilhado/textoQueRola'
import CoroaEstrelas from '../../compartilhado/coroaEstrelas'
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
          O Evangelho do dia, as orações e as lições da consagração a Nossa Senhora, num só lugar. Gratuito, aberto a
          todos e no seu celular.
        </p>
        {/* As letras dos dois botoes rolam no hover, como nos do topo do Divulga
            (compartilhado/textoQueRola). */}
        <div className="secao-hero__acoes">
          <Link to={BOTAO_COMECAR.destino} className="botao botao--primario">
            <TextoQueRola texto={BOTAO_COMECAR.rotulo} />
          </Link>
          <Link to={ROTA_CONSAGRACAO} className="botao botao--secundario">
            <TextoQueRola texto="Conhecer a consagração" />
          </Link>
        </div>
      </div>

      <CoroaEstrelas />
    </section>
  )
}

export default SecaoHero
