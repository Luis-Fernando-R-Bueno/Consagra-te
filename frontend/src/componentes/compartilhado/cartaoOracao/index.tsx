import { ChevronDown } from 'lucide-react'
import { useId, useState } from 'react'
import './styles.css'

type CartaoOracaoProps = {
  titulo: string
  // Uma frase embaixo do titulo, que aparece tambem com o cartao fechado.
  descricao?: string
  paragrafos: string[]
  // O nivel do titulo, conforme o lugar do cartao na tela.
  nivel: 'h2' | 'h3'
  comecaAberta?: boolean
  // Um pouco menor, para dentro de um passo do terco.
  compacto?: boolean
}

// Uma oracao num cartao que abre e fecha pelo proprio titulo (padrao da WAI-ARIA: um botao com
// aria-expanded dentro do titulo), sem mexer nos outros cartoes. O texto fechado encolhe com animacao
// e fica inerte (fora do Tab e do leitor de tela). Nas telas Oracoes e Santo Terco.
function CartaoOracao({
  titulo,
  descricao,
  paragrafos,
  nivel: Titulo,
  comecaAberta = false,
  compacto = false,
}: CartaoOracaoProps) {
  const [aberta, setAberta] = useState(comecaAberta)
  const idTexto = useId()
  const classes = ['cartao-oracao', aberta && 'cartao-oracao--aberta', compacto && 'cartao-oracao--compacto']

  return (
    <div className={classes.filter(Boolean).join(' ')}>
      <Titulo>
        <button
          type="button"
          className="cartao-oracao__botao"
          aria-expanded={aberta}
          aria-controls={idTexto}
          onClick={() => setAberta(!aberta)}
        >
          <span className="cartao-oracao__cabecalho">
            <span className="cartao-oracao__nome">{titulo}</span>
            {descricao && <span className="cartao-oracao__descricao">{descricao}</span>}
          </span>
          <ChevronDown
            className="cartao-oracao__seta"
            size={compacto ? 20 : 22}
            strokeWidth={2.25}
            aria-hidden="true"
          />
        </button>
      </Titulo>

      <div id={idTexto} className="cartao-oracao__corpo" inert={!aberta}>
        <div className="cartao-oracao__dobra">
          <div className="cartao-oracao__texto">
            {paragrafos.map((paragrafo) => (
              <p key={paragrafo}>{paragrafo}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartaoOracao
