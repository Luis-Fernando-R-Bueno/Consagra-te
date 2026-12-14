// Tela A consagracao (/a-consagracao), na parte de apresentacao do site: a historia, o sentido e a
// preparacao. So composicao. Os textos ficam em consagracao/consagracaoDados.
import CabecalhoTela from '../../componentes/compartilhado/cabecalhoTela'
import SecoesDeLeitura from '../../componentes/compartilhado/secoesDeLeitura'
import useTituloPagina, { TITULOS_DAS_TELAS } from '../../componentes/compartilhado/useTituloPagina'
import { SECOES_CONSAGRACAO } from '../../componentes/consagracao/consagracaoDados'

function Consagracao() {
  useTituloPagina(TITULOS_DAS_TELAS.consagracao)

  return (
    <div className="conteudo pagina-leitura">
      <CabecalhoTela
        titulo={
          <>
            A <em>consagração.</em>
          </>
        }
        texto="Um caminho para chegar a Jesus pelas mãos de Maria, ensinado por São Luís Maria Grignion de Montfort."
      />
      <SecoesDeLeitura secoes={SECOES_CONSAGRACAO} />
    </div>
  )
}

export default Consagracao
