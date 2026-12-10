// Pagina nao encontrada (qualquer endereco que nao existe).
import { Link } from 'react-router-dom'
import useTituloPagina, { TITULOS_DAS_TELAS } from '../../componentes/compartilhado/useTituloPagina'
import { ROTA_INICIO } from '../../rotas'
import './styles.css'

function NaoEncontrada() {
  useTituloPagina(TITULOS_DAS_TELAS.naoEncontrada)

  return (
    <div className="conteudo pagina-nao-encontrada">
      <h1>Página não encontrada.</h1>
      <p>O endereço pode ter mudado ou estar escrito errado.</p>
      <Link to={ROTA_INICIO}>Voltar para o início</Link>
    </div>
  )
}

export default NaoEncontrada
