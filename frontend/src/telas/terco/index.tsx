// Tela Santo Terco (/oracoes/terco), aberta pelo cartao em destaque da tela Oracoes: ensina a rezar o
// terco. So composicao. Por enquanto, so o titulo.
import CabecalhoTela from '../../componentes/compartilhado/cabecalhoTela'
import useTituloPagina, { TITULOS_DAS_TELAS } from '../../componentes/compartilhado/useTituloPagina'

function Terco() {
  useTituloPagina(TITULOS_DAS_TELAS.terco)

  return (
    <div className="conteudo pagina-leitura">
      <CabecalhoTela
        titulo={
          <>
            Santo <em>Terço.</em>
          </>
        }
      />
    </div>
  )
}

export default Terco
