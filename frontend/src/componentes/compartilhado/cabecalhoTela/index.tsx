import type { ReactNode } from 'react'
import './styles.css'

type CabecalhoTelaProps = {
  // O titulo pode ter uma palavra em italico (<em>), que fica em vermelho.
  titulo: ReactNode
  texto: string
}

// Topo das telas de conteudo (Licoes e Oracoes): o titulo grande em serifa e uma frase.
function CabecalhoTela({ titulo, texto }: CabecalhoTelaProps) {
  return (
    <header className="cabecalho-tela">
      <h1 className="titulo-grande cabecalho-tela__titulo">{titulo}</h1>
      <p className="texto-secao">{texto}</p>
    </header>
  )
}

export default CabecalhoTela
