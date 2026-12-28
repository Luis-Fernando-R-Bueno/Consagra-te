// Tela Santo Terco (/oracoes/terco), aberta pelo cartao em destaque da tela Oracoes: ensina a rezar o
// terco. So composicao: a faixa com o pedido de Nossa Senhora, o topo, o desenho com a lista dos
// passos e cada passo com a oracao. Os textos ficam em terco/tercoDados. Para voltar as oracoes, o
// item Oracoes do menu, que fica marcado nesta tela.
import CabecalhoTela from '../../componentes/compartilhado/cabecalhoTela'
import SecaoCitacao from '../../componentes/compartilhado/secaoCitacao'
import useTituloPagina, { TITULOS_DAS_TELAS } from '../../componentes/compartilhado/useTituloPagina'
import CaminhoTerco from '../../componentes/terco/caminhoTerco'
import PassosTerco from '../../componentes/terco/passosTerco'
import { CITACAO_DO_TERCO } from '../../componentes/terco/tercoDados'
import './styles.css'

function Terco() {
  useTituloPagina(TITULOS_DAS_TELAS.terco)

  return (
    <div className="tela-terco">
      <SecaoCitacao {...CITACAO_DO_TERCO} />
      <div className="conteudo pagina-terco">
        <CabecalhoTela
          titulo={
            <>
              Santo <em>Terço.</em>
            </>
          }
          texto="Com o terço nas mãos, contemplamos a vida de Jesus pelo olhar de Maria."
          textoComLinha
        />
        <CaminhoTerco />
        <PassosTerco />
      </div>
    </div>
  )
}

export default Terco
