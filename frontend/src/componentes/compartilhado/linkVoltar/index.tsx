import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import './styles.css'

type LinkVoltarProps = {
  para: string
  texto: string
}

// A volta para a lista, no topo da tela aberta por ela (cada licao e o Santo Terco).
function LinkVoltar({ para, texto }: LinkVoltarProps) {
  return (
    <Link className="link-voltar" to={para}>
      <ArrowLeft size={18} strokeWidth={2.25} aria-hidden="true" />
      {texto}
    </Link>
  )
}

export default LinkVoltar
