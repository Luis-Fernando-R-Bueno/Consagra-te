import { CalendarDays } from 'lucide-react'
import {
  ENDERECO_DA_LITURGIA_CNBB,
  dividirEstrofes,
  dividirParagrafos,
  dividirVersiculos,
  type LeiturasDoDia as Leituras,
} from '../leiturasDados'
import useLeiturasDoDia from '../useLeiturasDoDia'
import './styles.css'

// As leituras do dia, buscadas na API ao abrir a tela: o aviso enquanto busca, as leituras quando
// chegam e, se a API nao responder, o aviso com o botao de tentar de novo e o link da liturgia da
// CNBB.
function LeiturasDoDia() {
  const busca = useLeiturasDoDia()

  if (busca.situacao === 'pronto') {
    return <TextoLeituras leituras={busca.leituras} />
  }

  if (busca.situacao === 'erro') {
    return (
      <div className="leituras-aviso" role="alert">
        <p className="leituras-aviso__titulo">Não foi possível trazer as leituras de hoje agora.</p>
        <p className="leituras-aviso__texto">
          Confira a sua internet e tente de novo, ou leia na{' '}
          <a href={ENDERECO_DA_LITURGIA_CNBB} target="_blank" rel="noopener noreferrer">
            Liturgia Diária da CNBB
          </a>
          .
        </p>
        <button type="button" className="botao botao--primario leituras-aviso__botao" onClick={busca.tentarDeNovo}>
          Tentar de novo
        </button>
      </div>
    )
  }

  return (
    <p className="leituras-carregando" role="status">
      Buscando as leituras de hoje…
    </p>
  )
}

type TextoLeiturasProps = {
  leituras: Leituras
}

// O dia, as leituras na ordem da missa (a primeira, o salmo, a segunda, quando ha, e o Evangelho) e
// a fonte.
function TextoLeituras({ leituras }: TextoLeiturasProps) {
  const { data, liturgia, primeiraLeitura, salmo, segundaLeitura, evangelho } = leituras

  return (
    <div className="leituras">
      <p className="leituras__dia">
        <CalendarDays className="leituras__icone" size={18} strokeWidth={2} aria-hidden="true" />
        <span>
          {data} · {liturgia}
        </span>
      </p>
      {primeiraLeitura && (
        <BlocoLeitura
          id="primeira-leitura"
          rotulo="Primeira leitura"
          referencia={primeiraLeitura.referencia}
          titulo={primeiraLeitura.titulo}
          paragrafos={dividirParagrafos(primeiraLeitura.texto)}
          aclamacao="Palavra do Senhor."
        />
      )}
      {salmo && (
        <BlocoLeitura
          id="salmo"
          rotulo="Salmo responsorial"
          referencia={salmo.referencia}
          refrao={salmo.refrao}
          emQuadro
          paragrafos={dividirEstrofes(salmo.texto)}
        />
      )}
      {segundaLeitura && (
        <BlocoLeitura
          id="segunda-leitura"
          rotulo="Segunda leitura"
          referencia={segundaLeitura.referencia}
          titulo={segundaLeitura.titulo}
          paragrafos={dividirParagrafos(segundaLeitura.texto)}
          aclamacao="Palavra do Senhor."
        />
      )}
      <BlocoLeitura
        id="evangelho"
        rotulo="Evangelho"
        referencia={evangelho.referencia}
        titulo={evangelho.titulo}
        paragrafos={dividirParagrafos(evangelho.texto)}
        aclamacao="Palavra da Salvação."
      />
      <p className="leituras__fonte">
        Textos da{' '}
        <a href={ENDERECO_DA_LITURGIA_CNBB} target="_blank" rel="noopener noreferrer">
          Liturgia Diária da CNBB
        </a>
        .
      </p>
    </div>
  )
}

type BlocoLeituraProps = {
  id: string
  rotulo: string
  referencia: string
  // O titulo da leitura (ex.: "Leitura do livro do profeta Isaías"); o salmo tem o refrao no lugar.
  titulo?: string
  refrao?: string
  // Os paragrafos da leitura, ou as estrofes do salmo.
  paragrafos: string[]
  // A resposta do fim, como na missa: "Palavra do Senhor." ou "Palavra da Salvação.". O salmo nao tem.
  aclamacao?: string
  // So o salmo fica num quadro; as leituras e o Evangelho ficam direto na pagina.
  emQuadro?: boolean
}

// Uma leitura (o salmo, num quadro): o nome e a referencia, o titulo (ou o refrao, no salmo), o texto com os
// numeros dos versiculos e a aclamacao.
function BlocoLeitura({ id, rotulo, referencia, titulo, refrao, paragrafos, aclamacao, emQuadro = false }: BlocoLeituraProps) {
  return (
    <section className={emQuadro ? 'leitura leitura--quadro' : 'leitura'} id={id} aria-labelledby={`${id}-titulo`}>
      <h2 className="leitura__rotulo" id={`${id}-titulo`}>
        {rotulo} <span className="leitura__referencia">· {referencia}</span>
      </h2>
      {titulo && <p className="leitura__titulo">{titulo}</p>}
      {refrao && (
        <p className="leitura__titulo leitura__refrao">
          <span className="leitura__refrao-marca">R.</span> {refrao}
        </p>
      )}
      <div className={refrao || !titulo ? 'leitura__texto leitura__texto--estrofes' : 'leitura__texto'}>
        {paragrafos.map((paragrafo, posicao) => (
          <p key={posicao}>
            {dividirVersiculos(paragrafo).map((trecho, posicaoTrecho) =>
              trecho.tipo === 'versiculo' ? (
                <sup key={posicaoTrecho} className="leitura__versiculo">
                  {trecho.valor}
                </sup>
              ) : (
                trecho.valor
              ),
            )}
          </p>
        ))}
      </div>
      {aclamacao && <p className="leitura__aclamacao">{aclamacao}</p>}
    </section>
  )
}

export default LeiturasDoDia
