// Tela Quem somos (/quem-somos), aberta pelo rodape. So composicao: o topo, as secoes de texto e o
// cartao de quem faz o site, com os contatos. Os textos ficam em quemSomos/quemSomosDados.
import CabecalhoTela from '../../componentes/compartilhado/cabecalhoTela'
import useTituloPagina, { TITULOS_DAS_TELAS } from '../../componentes/compartilhado/useTituloPagina'
import SecoesDeLeitura from '../../componentes/compartilhado/secoesDeLeitura'
import CartaoAutor from '../../componentes/quemSomos/cartaoAutor'
import { SECOES_QUEM_SOMOS } from '../../componentes/quemSomos/quemSomosDados'

function QuemSomos() {
  useTituloPagina(TITULOS_DAS_TELAS.quemSomos)

  return (
    <div className="conteudo pagina-leitura">
      <CabecalhoTela
        titulo={
          <>
            Quem <em>somos.</em>
          </>
        }
        texto="O site da formação Consagra-te, feito por quem já se consagrou a Nossa Senhora, para que mais pessoas possam seguir o mesmo caminho."
      />
      <SecoesDeLeitura secoes={SECOES_QUEM_SOMOS} />
      <CartaoAutor />
    </div>
  )
}

export default QuemSomos
