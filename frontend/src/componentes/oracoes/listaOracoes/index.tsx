import { ChevronDown } from 'lucide-react'
import type { Oracao } from '../oracoesDados'
import useOracoesAbertas from '../useOracoesAbertas'
import './styles.css'

type ListaOracoesProps = {
  oracoes: Oracao[]
  // A oracao que ja comeca aberta (a da ancora do endereco).
  idInicial?: string
}

// As oracoes, uma embaixo da outra, cada uma abrindo e fechando pelo proprio titulo (padrao de
// acordeao da WAI-ARIA: um botao com aria-expanded dentro do titulo). Fechada, mostra o titulo e
// uma frase; aberta, o texto inteiro, na fonte de leitura. O texto fechado fica inerte (fora do
// Tab e do leitor de tela) e encolhe com animacao.
function ListaOracoes({ oracoes, idInicial }: ListaOracoesProps) {
  const { estaAberta, alternar } = useOracoesAbertas(idInicial)

  return (
    <ul className="lista-oracoes">
      {oracoes.map(({ id, titulo, descricao, paragrafos }) => {
        const aberta = estaAberta(id)
        const idTexto = `${id}-texto`

        return (
          <li key={id} id={id} className={`oracao${aberta ? ' oracao--aberta' : ''}`}>
            <h2 className="oracao__titulo">
              <button
                type="button"
                className="oracao__botao"
                aria-expanded={aberta}
                aria-controls={idTexto}
                onClick={() => alternar(id)}
              >
                <span className="oracao__cabecalho">
                  <span className="oracao__nome">{titulo}</span>
                  <span className="oracao__descricao">{descricao}</span>
                </span>
                <ChevronDown className="oracao__seta" size={22} strokeWidth={2.25} aria-hidden="true" />
              </button>
            </h2>

            <div id={idTexto} className="oracao__corpo" inert={!aberta}>
              <div className="oracao__dobra">
                <div className="oracao__texto">
                  {paragrafos.map((paragrafo) => (
                    <p key={paragrafo}>{paragrafo}</p>
                  ))}
                </div>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export default ListaOracoes
