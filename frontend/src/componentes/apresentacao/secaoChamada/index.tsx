import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROTA_ORACOES } from '../../../rotas'
import useRevelarAoRolar from '../../compartilhado/useRevelarAoRolar'
import './styles.css'

// Quadro do fim da pagina, que entra pela esquerda ao rolar ate ele (como o "Divulgue" do
// Divulga): o convite para comecar pelas oracoes enquanto as licoes chegam.
function SecaoChamada() {
  // A secao (parada) e observada; o quadro dentro dela e que entra pela esquerda (.quadro-entra).
  const { referencia, visivel } = useRevelarAoRolar<HTMLElement>()

  return (
    <section ref={referencia} className="conteudo" id="comece" aria-labelledby="secao-chamada-titulo">
      <div className={`secao-chamada quadro-entra${visivel ? '' : ' quadro-entra--escondido'}`}>
        <h2 className="titulo-grande secao-chamada__titulo" id="secao-chamada-titulo">
          Comece hoje, <em>pela oração.</em>
        </h2>
        <p className="secao-chamada__texto">
          Enquanto as lições chegam, as orações já estão aqui. Escolha uma, reze com calma e volte amanhã.
        </p>
        <Link to={ROTA_ORACOES} className="botao botao--primario botao--seta secao-chamada__botao">
          <span className="botao__texto">Ir para as orações</span>
          <ArrowRight className="botao__seta" size={18} strokeWidth={2.25} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}

export default SecaoChamada
