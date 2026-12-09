// Tela Oracoes (/oracoes). So composicao: o topo e a lista das oracoes, que abrem e fecham. A
// ancora do endereco (ex.: /oracoes#ave-maria) abre a oracao dela; a lista e recriada a cada
// ancora (key) para abrir a nova.
import { useLocation } from 'react-router-dom'
import CabecalhoTela from '../../componentes/compartilhado/cabecalhoTela'
import useTituloPagina from '../../componentes/compartilhado/useTituloPagina'
import ListaOracoes from '../../componentes/oracoes/listaOracoes'
import { ORACOES } from '../../componentes/oracoes/oracoesDados'
import './styles.css'

function Oracoes() {
  useTituloPagina('Orações')
  const { hash } = useLocation()
  const idDaAncora = hash ? decodeURIComponent(hash.slice(1)) : undefined

  return (
    <div className="conteudo pagina-oracoes">
      <CabecalhoTela
        selo={`${ORACOES.length} orações`}
        titulo={
          <>
            Orações para <em>cada dia.</em>
          </>
        }
        texto="As orações básicas da vida cristã e as de Nossa Senhora. Toque numa oração para abrir o texto."
      />
      <ListaOracoes key={hash} oracoes={ORACOES} idInicial={idDaAncora} />
    </div>
  )
}

export default Oracoes
