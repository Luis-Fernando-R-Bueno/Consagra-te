import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import useRevelarAoRolar from '../../compartilhado/useRevelarAoRolar'
import { CONTEUDOS_SITE } from '../apresentacaoDados'
import type { ConteudoSite } from '../apresentacaoDados'
import './styles.css'

const ATRASO_ENTRE_CARTOES_MS = 120

// Secao "No site": o que o site reune (Evangelho, oracoes e licoes), em tres cartoes grandes (fundo
// escuro e destaque vermelho, .cor-cartao) que levam a tela de cada um e sobem um pouco no hover.
function SecaoConteudos() {
  return (
    <section className="conteudo secao-conteudos" id="no-site" aria-labelledby="secao-conteudos-titulo">
      <h2 className="titulo-secao" id="secao-conteudos-titulo">
        Tudo da consagração, num só lugar.
      </h2>
      <p className="texto-secao">Para ler e rezar onde você estiver, no seu tempo.</p>

      <ul className="secao-conteudos__cartoes">
        {CONTEUDOS_SITE.map((conteudo, indice) => (
          <CartaoConteudo key={conteudo.titulo} conteudo={conteudo} ordem={indice} />
        ))}
      </ul>
    </section>
  )
}

function CartaoConteudo({ conteudo, ordem }: { conteudo: ConteudoSite; ordem: number }) {
  const { titulo, texto, destaque, destino } = conteudo
  const { referencia, visivel } = useRevelarAoRolar<HTMLLIElement>()

  return (
    <li
      ref={referencia}
      className={`cor-cartao cartao-sobe${visivel ? '' : ' cartao-sobe--escondido'}`}
      style={{ '--atraso': `${ordem * ATRASO_ENTRE_CARTOES_MS}ms` } as CSSProperties}
    >
      <Link to={destino} className="secao-conteudos__cartao">
        <span className="secao-conteudos__destaque">{destaque}</span>
        <span className="secao-conteudos__titulo">{titulo}</span>
        <span className="secao-conteudos__texto">{texto}</span>
      </Link>
    </li>
  )
}

export default SecaoConteudos
