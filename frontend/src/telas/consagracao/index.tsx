// Tela A consagracao (/a-consagracao), na parte de apresentacao do site: a historia, o sentido e a
// preparacao. So composicao. Os textos ficam em consagracao/consagracaoDados.
import { useRef } from 'react'
import CabecalhoTela from '../../componentes/compartilhado/cabecalhoTela'
import useRolagemSuave from '../../componentes/compartilhado/rolagemSuave'
import SecoesDeLeitura from '../../componentes/compartilhado/secoesDeLeitura'
import useAparecerEmSequencia from '../../componentes/compartilhado/useAparecerEmSequencia'
import useTituloPagina, { TITULOS_DAS_TELAS } from '../../componentes/compartilhado/useTituloPagina'
import { SECOES_CONSAGRACAO } from '../../componentes/consagracao/consagracaoDados'

function Consagracao() {
  useTituloPagina(TITULOS_DAS_TELAS.consagracao)
  // A rolagem suave e os textos que aparecem em sequencia, como na pagina inicial.
  useRolagemSuave()
  const pagina = useRef<HTMLDivElement>(null)
  useAparecerEmSequencia(pagina)

  return (
    <div ref={pagina} className="conteudo pagina-leitura aparecer-em-sequencia">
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
