// Tela Santo Terco (/oracoes/terco), aberta pelo cartao em destaque da tela Oracoes: ensina a rezar o
// terco. So composicao: o topo, o desenho com a lista dos passos e cada passo com a oracao. Os
// textos ficam em terco/tercoDados.
import CabecalhoTela from '../../componentes/compartilhado/cabecalhoTela'
import useTituloPagina, { TITULOS_DAS_TELAS } from '../../componentes/compartilhado/useTituloPagina'
import CaminhoTerco from '../../componentes/terco/caminhoTerco'
import PassosTerco from '../../componentes/terco/passosTerco'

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
        texto="Com o terço nas mãos, contemplamos a vida de Jesus pelo olhar de Maria. Em Fátima, ela pediu que o rezássemos todos os dias."
        textoComLinha
      />
      <CaminhoTerco />
      <PassosTerco />
    </div>
  )
}

export default Terco
