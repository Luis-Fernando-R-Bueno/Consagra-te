// Tela Licoes (/licoes). So composicao: o topo e a grade com as 34 licoes da apostila.
import CabecalhoTela from '../../componentes/compartilhado/cabecalhoTela'
import useTituloPagina from '../../componentes/compartilhado/useTituloPagina'
import ListaLicoes from '../../componentes/licoes/listaLicoes'

function Licoes() {
  useTituloPagina('Lições')

  return (
    <div className="conteudo">
      <CabecalhoTela
        titulo={
          <>
            Uma lição <em>de cada vez.</em>
          </>
        }
        texto="O caminho da consagração, na ordem da apostila: leia cada lição com calma e leve para a oração do dia."
      />
      <ListaLicoes />
    </div>
  )
}

export default Licoes
