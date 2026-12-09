import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import useRevelarAoRolar from '../../compartilhado/useRevelarAoRolar'
import { CONTEUDOS_SITE } from '../apresentacaoDados'
import type { ConteudoSite } from '../apresentacaoDados'
import './styles.css'

const ATRASO_ENTRE_CARTOES_MS = 120

// Secao "No site": o que o site reune (licoes, oracoes e curiosidades), em cartoes grandes com o
// numero de cada um. Os cartoes com tela levam a ela; o que ainda nao existe mostra "Em breve".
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
  const { titulo, texto, cor, numero, Icone, destino, etiqueta } = conteudo
  const { referencia, visivel } = useRevelarAoRolar<HTMLLIElement>()

  const miolo = (
    <>
      <span className="secao-conteudos__topo">
        {numero !== undefined ? (
          <span className="secao-conteudos__numero">{numero}</span>
        ) : (
          <span className="secao-conteudos__icone" aria-hidden="true">
            <Icone size={30} strokeWidth={2} />
          </span>
        )}
        {destino && <ArrowUpRight className="secao-conteudos__seta" size={26} strokeWidth={2} aria-hidden="true" />}
      </span>
      <span className="secao-conteudos__titulo">{titulo}</span>
      <span className="secao-conteudos__texto">{texto}</span>
      {etiqueta && <span className="secao-conteudos__etiqueta">{etiqueta}</span>}
    </>
  )

  return (
    <li
      ref={referencia}
      className={`cor-${cor} cartao-sobe${visivel ? '' : ' cartao-sobe--escondido'}`}
      style={{ '--atraso': `${ordem * ATRASO_ENTRE_CARTOES_MS}ms` } as CSSProperties}
    >
      {destino ? (
        <Link to={destino} className="secao-conteudos__cartao secao-conteudos__cartao--link">
          {miolo}
        </Link>
      ) : (
        <div className="secao-conteudos__cartao">{miolo}</div>
      )}
    </li>
  )
}

export default SecaoConteudos
