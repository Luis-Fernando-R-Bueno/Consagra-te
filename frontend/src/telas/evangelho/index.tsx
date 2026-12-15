// Tela Evangelho do dia (/evangelho). So composicao: o topo e as leituras do dia (a primeira, o
// salmo, a segunda, quando ha, e o Evangelho), que o navegador busca na API Liturgia Diaria ao abrir
// a tela (componentes/evangelho).
import CabecalhoTela from '../../componentes/compartilhado/cabecalhoTela'
import useTituloPagina, { TITULOS_DAS_TELAS } from '../../componentes/compartilhado/useTituloPagina'
import LeiturasDoDia from '../../componentes/evangelho/leiturasDoDia'
import './styles.css'

function Evangelho() {
  useTituloPagina(TITULOS_DAS_TELAS.evangelho)

  return (
    <div className="conteudo pagina-evangelho">
      <CabecalhoTela
        titulo={
          <>
            Evangelho <em>do dia.</em>
          </>
        }
        texto="As leituras e o Evangelho que a Igreja proclama hoje, para ler com calma e guardar no coração."
        textoComLinha
      />
      <LeiturasDoDia />
    </div>
  )
}

export default Evangelho
