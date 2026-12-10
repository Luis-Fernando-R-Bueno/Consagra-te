import { textoDaOracao, type OracaoDoSite, type OracaoEscrita } from '../licoesDados'
import './styles.css'

type OracaoDaLicaoProps = {
  oracao: OracaoEscrita | OracaoDoSite
}

// A oracao do fim da licao, num quadro na cor dos cartoes das oracoes, antes do espaco para
// escrever o que sentiu.
function OracaoDaLicao({ oracao }: OracaoDaLicaoProps) {
  const { titulo, paragrafos } = textoDaOracao(oracao)

  return (
    <section className="oracao-da-licao" aria-labelledby="oracao-da-licao-titulo">
      <h2 className="oracao-da-licao__rotulo">Oração da lição</h2>
      <p className="oracao-da-licao__titulo" id="oracao-da-licao-titulo">
        {titulo}
      </p>
      <div className="oracao-da-licao__texto">
        {paragrafos.map((paragrafo) => (
          <p key={paragrafo}>{paragrafo}</p>
        ))}
      </div>
    </section>
  )
}

export default OracaoDaLicao
