import type { ReactNode } from 'react'
import './styles.css'

// Um quadro em destaque no meio do texto de uma secao, com a propria ancora (o id), para um link
// levar direto a ele (ex.: /sobre#mater-populi-fidelis). O link do fim abre fora do site.
export type QuadroDeLeitura = {
  id: string
  titulo: string
  paragrafos: string[]
  link?: { texto: string; endereco: string }
}

export type SecaoDeLeitura = {
  id: string
  titulo: string
  // Os paragrafos e, entre eles, quadros em destaque. O nome de uma obra vai entre asteriscos
  // (ex.: "a nota *Mater Populi fidelis*") e aparece em italico.
  paragrafos: (string | QuadroDeLeitura)[]
  // A frase final da secao, maior, em serifa italica, com uma linha vermelha ao lado. O trecho entre
  // asteriscos fica em vermelho (ex.: "A Jesus, *por Maria.*", como na abertura da pagina inicial).
  fecho?: string
}

// O texto com o nome das obras (entre asteriscos) em italico, no <cite>.
function comObrasEmItalico(texto: string): ReactNode[] {
  return texto
    .split(/\*([^*]+)\*/)
    .map((parte, indice) => (indice % 2 === 1 ? <cite key={indice}>{parte}</cite> : parte))
}

// O fecho com o trecho entre asteriscos em destaque, no <em>.
function comDestaque(texto: string): ReactNode[] {
  return texto
    .split(/\*([^*]+)\*/)
    .map((parte, indice) => (indice % 2 === 1 ? <em key={indice}>{parte}</em> : parte))
}

function Quadro({ id, titulo, paragrafos, link }: QuadroDeLeitura) {
  return (
    <section id={id} className="secao-leitura__quadro" aria-labelledby={`${id}-titulo`}>
      <h3 className="secao-leitura__quadro-titulo" id={`${id}-titulo`}>
        {comObrasEmItalico(titulo)}
      </h3>
      {paragrafos.map((paragrafo) => (
        <p key={paragrafo}>{comObrasEmItalico(paragrafo)}</p>
      ))}
      {link && (
        <p>
          <a href={link.endereco} target="_blank" rel="noopener noreferrer">
            {link.texto}
          </a>
        </p>
      )}
    </section>
  )
}

// Secoes de texto numa coluna de leitura, em Source Serif 4, nas telas A consagracao e Sobre.
function SecoesDeLeitura({ secoes }: { secoes: SecaoDeLeitura[] }) {
  return (
    <>
      {secoes.map(({ id, titulo, paragrafos, fecho }) => (
        <section key={id} className="secao-leitura" aria-labelledby={`${id}-titulo`}>
          <h2 className="titulo-secao" id={`${id}-titulo`}>
            {titulo}
          </h2>
          <div className="secao-leitura__texto">
            {paragrafos.map((paragrafo) =>
              typeof paragrafo === 'string' ? (
                <p key={paragrafo}>{comObrasEmItalico(paragrafo)}</p>
              ) : (
                <Quadro key={paragrafo.id} {...paragrafo} />
              ),
            )}
            {fecho && <p className="secao-leitura__fecho">{comDestaque(fecho)}</p>}
          </div>
        </section>
      ))}
    </>
  )
}

export default SecoesDeLeitura
