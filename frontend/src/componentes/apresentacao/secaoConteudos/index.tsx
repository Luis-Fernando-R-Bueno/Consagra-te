import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import useRevelarAoRolar from '../../compartilhado/useRevelarAoRolar'
import { CONTEUDOS_SITE } from '../apresentacaoDados'
import type { ConteudoSite } from '../apresentacaoDados'
import './styles.css'

const ATRASO_ENTRE_CARTOES_MS = 120

// Secao "No site": o que o site reune (licoes e oracoes), em dois cartoes grandes (fundo cinza e
// numero vermelho, .cor-cartao) que levam a tela de cada um e sobem um pouco no hover.
function SecaoConteudos() {
  return (
    <section className="conteudo secao-conteudos" id="no-site" aria-labelledby="secao-conteudos-titulo">
      <h2 className="titulo-secao" id="secao-conteudos-titulo">
        Tudo o que a apostila traz, num só lugar.
      </h2>
      <p className="texto-secao">O material da consagração, para ler e rezar onde você estiver.</p>

      <ul className="secao-conteudos__cartoes">
        {CONTEUDOS_SITE.map((conteudo, indice) => (
          <CartaoConteudo key={conteudo.titulo} conteudo={conteudo} ordem={indice} />
        ))}
      </ul>
    </section>
  )
}

function CartaoConteudo({ conteudo, ordem }: { conteudo: ConteudoSite; ordem: number }) {
  const { titulo, texto, numero, destino } = conteudo
  const { referencia, visivel } = useRevelarAoRolar<HTMLLIElement>()

  return (
    <li
      ref={referencia}
      className={`cor-cartao cartao-sobe${visivel ? '' : ' cartao-sobe--escondido'}`}
      style={{ '--atraso': `${ordem * ATRASO_ENTRE_CARTOES_MS}ms` } as CSSProperties}
    >
      <Link to={destino} className="secao-conteudos__cartao">
        <span className="secao-conteudos__numero">{numero}</span>
        <span className="secao-conteudos__titulo">{titulo}</span>
        <span className="secao-conteudos__texto">{texto}</span>
      </Link>
    </li>
  )
}

export default SecaoConteudos
