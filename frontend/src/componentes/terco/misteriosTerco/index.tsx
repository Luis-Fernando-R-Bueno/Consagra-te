import { useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react'
import { dataDeHoje, diaDaSemana } from '../../compartilhado/dataDeHoje'
import { GRUPOS_DE_MISTERIOS } from '../tercoDados'
import './styles.css'

const semAvisos = () => () => {}

function grupoDeHoje(): number {
  const hoje = diaDaSemana(dataDeHoje())
  return GRUPOS_DE_MISTERIOS.findIndex(({ diasDaSemana }) => diasDaSemana.includes(hoje))
}

// O artigo do comeco ("a anunciação") preso a palavra dele, para nao sobrar sozinho no fim da linha.
function comArtigoPreso(misterio: string): string {
  return misterio.replace(/^([ao]) /, '$1\u00a0')
}

// Os quatro grupos de misterios em pilulas (o nome e os dias em que e rezado): a escolhida mostra os
// cinco misterios dela no cartao embaixo. Sao abas: o Tab entra na escolhida, e as setas, o Home e o
// End trocam. Os quatro cartoes ficam na pagina (so o escolhido aparece), para o texto existir tambem
// no HTML gerado no build. Comeca no grupo do dia; o HTML, que nao sabe quando sera aberto, sai no
// primeiro, e o navegador troca ao assumir a pagina.
function MisteriosTerco() {
  const doDia = useSyncExternalStore(semAvisos, grupoDeHoje, () => 0)
  const [tocado, setTocado] = useState<number | null>(null)
  const escolhido = tocado ?? doDia
  const pilulas = useRef<(HTMLButtonElement | null)[]>([])
  const id = useId()

  const trocarPeloTeclado = (evento: KeyboardEvent) => {
    const ultimo = GRUPOS_DE_MISTERIOS.length - 1
    const destinos: Record<string, number> = {
      ArrowRight: escolhido === ultimo ? 0 : escolhido + 1,
      ArrowLeft: escolhido === 0 ? ultimo : escolhido - 1,
      Home: 0,
      End: ultimo,
    }
    const destino = destinos[evento.key]
    if (destino === undefined) return

    evento.preventDefault()
    setTocado(destino)
    pilulas.current[destino]?.focus()
  }

  return (
    <div className="misterios-terco">
      <div className="misterios-terco__pilulas" role="tablist" aria-label="Mistérios do terço">
        {GRUPOS_DE_MISTERIOS.map(({ nome, dias }, indice) => (
          <button
            key={nome}
            ref={(pilula) => {
              pilulas.current[indice] = pilula
            }}
            type="button"
            role="tab"
            id={`${id}-pilula-${indice}`}
            className="misterios-terco__pilula"
            aria-selected={indice === escolhido}
            aria-controls={`${id}-cartao-${indice}`}
            tabIndex={indice === escolhido ? 0 : -1}
            onClick={() => setTocado(indice)}
            onKeyDown={trocarPeloTeclado}
          >
            <span className="misterios-terco__nome">{nome}</span>{' '}
            <span className="misterios-terco__dias">{dias}</span>
          </button>
        ))}
      </div>
      <div className="misterios-terco__cartoes">
        {GRUPOS_DE_MISTERIOS.map(({ nome, misterios }, indice) => (
          <div
            key={nome}
            role="tabpanel"
            id={`${id}-cartao-${indice}`}
            className="misterios-terco__cartao"
            aria-labelledby={`${id}-pilula-${indice}`}
            tabIndex={0}
            hidden={indice !== escolhido}
          >
            <h3 className="misterios-terco__titulo">Mistérios {nome}</h3>
            <ol className="misterios-terco__lista">
              {misterios.map((misterio, posicao) => (
                <li key={misterio}>
                  <span className="misterios-terco__numero">{posicao + 1}º</span>{' '}
                  <span className="misterios-terco__apagado">Mistério: contemplamos</span> {comArtigoPreso(misterio)}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MisteriosTerco
