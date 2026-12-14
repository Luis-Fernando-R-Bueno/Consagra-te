import { Link } from 'react-router-dom'
import { ROTA_INICIO, ROTA_LICOES } from '../../../rotas'
import CoroaEstrelas from '../../compartilhado/coroaEstrelas'
import TextoQueRola from '../../compartilhado/textoQueRola'
import './styles.css'

// Aviso da pagina nao encontrada: o 404 grande, com a coroa de estrelas no lugar do zero, o titulo, a
// frase e os dois botoes. A frase lembra o Menino Jesus perdido e encontrado no Templo (Lc 2,41-50).
function AvisoNaoEncontrada() {
  return (
    <section className="conteudo aviso-nao-encontrada" aria-labelledby="aviso-nao-encontrada-titulo">
      {/* So decoracao: o titulo ja diz o que aconteceu. */}
      <div className="aviso-nao-encontrada__numero" aria-hidden="true">
        <span>4</span>
        <CoroaEstrelas />
        <span>4</span>
      </div>

      <h1 className="titulo-grande aviso-nao-encontrada__titulo" id="aviso-nao-encontrada-titulo">
        Página <em>não encontrada.</em>
      </h1>
      <p className="aviso-nao-encontrada__texto">
        O endereço pode ter mudado ou estar escrito errado. Não desanime: Maria e José também procuraram Jesus e, depois
        de três dias, o encontraram no Templo.
      </p>
      <p className="aviso-nao-encontrada__referencia">Lucas 2,41-50</p>

      <div className="aviso-nao-encontrada__acoes">
        <Link to={ROTA_INICIO} className="botao botao--primario">
          <TextoQueRola texto="Voltar para o início" />
        </Link>
        <Link to={ROTA_LICOES} className="botao botao--secundario">
          <TextoQueRola texto="Ver as lições" />
        </Link>
      </div>
    </section>
  )
}

export default AvisoNaoEncontrada
