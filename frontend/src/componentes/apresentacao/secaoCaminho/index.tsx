import type { CSSProperties } from 'react'
import useRevelarAoRolar from '../../compartilhado/useRevelarAoRolar'
import { PASSOS_CAMINHO } from '../apresentacaoDados'
import type { PassoCaminho } from '../apresentacaoDados'
import './styles.css'

// Atraso entre um cartao e o seguinte ao subirem.
const ATRASO_ENTRE_CARTOES_MS = 120

// Secao "O caminho": o que e a consagracao e os tres passos (ler, meditar e rezar), em
// cartoes (fundo escuro e icone vermelho, .cor-cartao) que sobem um depois do outro ao rolar ate eles.
function SecaoCaminho() {
  return (
    <section className="conteudo secao-caminho" id="caminho" aria-labelledby="secao-caminho-titulo">
      <h2 className="titulo-secao" id="secao-caminho-titulo">
        Um caminho de preparação, passo a passo.
      </h2>
      <p className="texto-secao">
        Consagrar-se a Nossa Senhora é entregar-se inteiramente a ela, para pertencer mais inteiramente a Jesus. Antes do
        ato de consagração vem um tempo de preparação: ler, meditar e rezar, deixando o coração mudar.
      </p>

      <ol className="secao-caminho__passos">
        {PASSOS_CAMINHO.map((passo, indice) => (
          <CartaoPasso key={passo.titulo} passo={passo} numero={indice + 1} />
        ))}
      </ol>
    </section>
  )
}

function CartaoPasso({ passo: { titulo, texto, Icone }, numero }: { passo: PassoCaminho; numero: number }) {
  const { referencia, visivel } = useRevelarAoRolar<HTMLLIElement>()

  return (
    <li
      ref={referencia}
      className={`secao-caminho__passo cor-cartao cartao-sobe${visivel ? '' : ' cartao-sobe--escondido'}`}
      style={{ '--atraso': `${(numero - 1) * ATRASO_ENTRE_CARTOES_MS}ms` } as CSSProperties}
    >
      <span className="secao-caminho__icone" aria-hidden="true">
        <Icone size={24} strokeWidth={2} />
      </span>
      <h3 className="secao-caminho__titulo">
        <span className="secao-caminho__numero">{numero}.</span> {titulo}
      </h3>
      <p className="secao-caminho__texto">{texto}</p>
    </li>
  )
}

export default SecaoCaminho
