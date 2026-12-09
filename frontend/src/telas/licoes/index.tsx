// Tela Licoes (/licoes). So composicao: o topo e, enquanto nao ha licoes no site, o aviso de que
// elas estao a caminho.
import CabecalhoTela from '../../componentes/compartilhado/cabecalhoTela'
import useTituloPagina from '../../componentes/compartilhado/useTituloPagina'
import { TOTAL_LICOES } from '../../componentes/licoes/licoesDados'
import LicoesVazias from '../../componentes/licoes/licoesVazias'

function Licoes() {
  useTituloPagina('Lições')

  return (
    <div className="conteudo">
      <CabecalhoTela
        selo={`${TOTAL_LICOES} lições`}
        titulo={
          <>
            Uma lição <em>de cada vez.</em>
          </>
        }
        texto="O caminho da consagração, na ordem da apostila: leia cada lição com calma e leve para a oração do dia."
      />
      <LicoesVazias />
    </div>
  )
}

export default Licoes
