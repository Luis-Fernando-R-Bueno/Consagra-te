// Tela Sobre (/sobre), na parte de apresentacao do site. So composicao: o topo, as secoes de texto e o
// cartao de quem faz o site, com os contatos. Os textos ficam em sobre/sobreDados.
import { useRef } from 'react'
import CabecalhoTela from '../../componentes/compartilhado/cabecalhoTela'
import useRolagemSuave from '../../componentes/compartilhado/rolagemSuave'
import SecoesDeLeitura from '../../componentes/compartilhado/secoesDeLeitura'
import useAparecerEmSequencia from '../../componentes/compartilhado/useAparecerEmSequencia'
import useTituloPagina, { TITULOS_DAS_TELAS } from '../../componentes/compartilhado/useTituloPagina'
import CartaoAutor from '../../componentes/sobre/cartaoAutor'
import { SECOES_SOBRE } from '../../componentes/sobre/sobreDados'

function Sobre() {
  useTituloPagina(TITULOS_DAS_TELAS.sobre)
  // A rolagem suave e os textos que aparecem em sequencia, como na pagina inicial.
  useRolagemSuave()
  const pagina = useRef<HTMLDivElement>(null)
  useAparecerEmSequencia(pagina)

  return (
    <div ref={pagina} className="conteudo pagina-leitura aparecer-em-sequencia">
      <CabecalhoTela
        titulo={
          <>
            Sobre <em>o site.</em>
          </>
        }
        texto="O site da formação Consagra-te, feito por quem já se consagrou a Nossa Senhora, para que mais pessoas possam seguir o mesmo caminho."
      />
      <SecoesDeLeitura secoes={SECOES_SOBRE} />
      <CartaoAutor />
    </div>
  )
}

export default Sobre
