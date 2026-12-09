// Tela Quem somos (/quem-somos), aberta pelo rodape. So composicao: o topo, as secoes de texto e o
// cartao de quem faz o site, com os contatos. Os textos ficam em quemSomos/quemSomosDados.
import CabecalhoTela from '../../componentes/compartilhado/cabecalhoTela'
import useTituloPagina from '../../componentes/compartilhado/useTituloPagina'
import CartaoAutor from '../../componentes/quemSomos/cartaoAutor'
import SecoesQuemSomos from '../../componentes/quemSomos/secoesQuemSomos'
import './styles.css'

function QuemSomos() {
  useTituloPagina('Quem somos')

  return (
    <div className="conteudo pagina-quem-somos">
      <CabecalhoTela
        titulo={
          <>
            Quem <em>somos.</em>
          </>
        }
        texto="O site da formação Consagra-te, feito por quem também está fazendo a consagração a Nossa Senhora, para que mais pessoas possam fazê-la."
      />
      <SecoesQuemSomos />
      <CartaoAutor />
    </div>
  )
}

export default QuemSomos
