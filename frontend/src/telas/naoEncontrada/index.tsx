// Tela da pagina nao encontrada: qualquer endereco que nao existe e as licoes fora de 1 a 34. So
// composicao.
import useTituloPagina, { TITULOS_DAS_TELAS } from '../../componentes/compartilhado/useTituloPagina'
import AvisoNaoEncontrada from '../../componentes/naoEncontrada/avisoNaoEncontrada'

function NaoEncontrada() {
  useTituloPagina(TITULOS_DAS_TELAS.naoEncontrada)

  return <AvisoNaoEncontrada />
}

export default NaoEncontrada
