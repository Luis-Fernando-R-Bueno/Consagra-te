// Tela Oracoes (/oracoes). So composicao: o topo, o cartao em destaque do terco e a lista das oracoes,
// que abrem e fecham. A ancora do endereco (ex.: /oracoes#ave-maria) abre a oracao dela; a lista e
// recriada a cada ancora (key) para abrir a nova.
import { useLocation } from 'react-router-dom'
import CabecalhoTela from '../../componentes/compartilhado/cabecalhoTela'
import useTituloPagina, { TITULOS_DAS_TELAS } from '../../componentes/compartilhado/useTituloPagina'
import CartaoTerco from '../../componentes/oracoes/cartaoTerco'
import ListaOracoes from '../../componentes/oracoes/listaOracoes'
import { ORACOES } from '../../componentes/oracoes/oracoesDados'
import './styles.css'

function Oracoes() {
  useTituloPagina(TITULOS_DAS_TELAS.oracoes)
  const { hash } = useLocation()
  const idDaAncora = hash ? decodeURIComponent(hash.slice(1)) : undefined

  return (
    <div className="conteudo pagina-oracoes">
      <CabecalhoTela
        titulo={
          <>
            Orações para <em>cada dia.</em>
          </>
        }
        texto="As orações básicas da vida cristã e as de Nossa Senhora."
        textoComLinha
      />
      <CartaoTerco />
      <ListaOracoes key={hash} oracoes={ORACOES} idInicial={idDaAncora} />
    </div>
  )
}

export default Oracoes
