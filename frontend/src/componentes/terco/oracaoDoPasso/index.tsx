import { ChevronDown } from 'lucide-react'
import { useId, useState } from 'react'
import type { OracaoDoPasso as Oracao } from '../tercoDados'
import './styles.css'

// Uma oracao dentro do passo, que abre e fecha pelo proprio nome, como na tela Oracoes: quem ja sabe
// de cor ve so o passo a passo, e quem esta aprendendo abre o texto. Comeca fechada, e o texto fechado
// fica inerte (fora do Tab e do leitor de tela).
function OracaoDoPasso({ oracao: { titulo, paragrafos } }: { oracao: Oracao }) {
  const [aberta, setAberta] = useState(false)
  const idTexto = useId()

  return (
    <div className={`oracao-passo${aberta ? ' oracao-passo--aberta' : ''}`}>
      <h3>
        <button
          type="button"
          className="oracao-passo__botao"
          aria-expanded={aberta}
          aria-controls={idTexto}
          onClick={() => setAberta(!aberta)}
        >
          {titulo}
          <ChevronDown className="oracao-passo__seta" size={20} strokeWidth={2.25} aria-hidden="true" />
        </button>
      </h3>

      <div id={idTexto} className="oracao-passo__corpo" inert={!aberta}>
        <div className="oracao-passo__dobra">
          <div className="oracao-passo__texto">
            {paragrafos.map((paragrafo) => (
              <p key={paragrafo}>{paragrafo}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default OracaoDoPasso
