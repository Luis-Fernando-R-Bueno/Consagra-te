import { textoDaOracao, type BlocoLicao } from '../licoesDados'
import './styles.css'

type TextoLicaoProps = {
  blocos: BlocoLicao[]
}

// O texto da licao, bloco a bloco: paragrafos, citacoes e as oracoes no meio do texto, num quadro
// para o leitor parar e rezar.
function TextoLicao({ blocos }: TextoLicaoProps) {
  return (
    <div className="texto-licao">
      {blocos.map((bloco, indice) => {
        if (bloco.tipo === 'paragrafo') {
          return (
            <p key={indice} className="texto-licao__paragrafo">
              {bloco.texto}
            </p>
          )
        }
        if (bloco.tipo === 'citacao') {
          return (
            <figure key={indice} className="texto-licao__citacao">
              <blockquote>
                <p>{bloco.texto}</p>
              </blockquote>
              <figcaption>{bloco.fonte}</figcaption>
            </figure>
          )
        }
        const { titulo, paragrafos } = textoDaOracao(bloco.oracao)
        return (
          <aside key={indice} className="texto-licao__oracao" aria-label={`Oração: ${titulo}`}>
            <p className="texto-licao__oracao-rotulo">Reze</p>
            <p className="texto-licao__oracao-titulo">{titulo}</p>
            {paragrafos.map((paragrafo) => (
              <p key={paragrafo} className="texto-licao__oracao-texto">
                {paragrafo}
              </p>
            ))}
          </aside>
        )
      })}
    </div>
  )
}

export default TextoLicao
