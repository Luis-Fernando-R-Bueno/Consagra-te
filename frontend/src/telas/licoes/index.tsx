// Tela Licoes (/licoes). So composicao: a faixa do aviso sobre a nota Mater Populi fidelis, o topo e
// a grade com as 34 licoes da apostila.
import CabecalhoTela from '../../componentes/compartilhado/cabecalhoTela'
import useTituloPagina, { TITULOS_DAS_TELAS } from '../../componentes/compartilhado/useTituloPagina'
import AvisoMaterPopuli from '../../componentes/licoes/avisoMaterPopuli'
import ListaLicoes from '../../componentes/licoes/listaLicoes'

function Licoes() {
  useTituloPagina(TITULOS_DAS_TELAS.licoes)

  return (
    <>
      <AvisoMaterPopuli />
      <div className="conteudo">
        <CabecalhoTela
          titulo={
            <>
              Uma lição <em>de cada vez.</em>
            </>
          }
          texto="O caminho da consagração, passo a passo: leia cada lição com calma e reze com ela ao longo do dia."
          textoComLinha
        />
        <ListaLicoes />
      </div>
    </>
  )
}

export default Licoes
