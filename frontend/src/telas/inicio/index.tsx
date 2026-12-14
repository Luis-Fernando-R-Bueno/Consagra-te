// Pagina inicial (/): a apresentacao, longa, no formato da do Divulga. So composicao: o conteudo de
// cada secao fica em componentes/apresentacao.
import { useRef } from 'react'
import SecaoCaminho from '../../componentes/apresentacao/secaoCaminho'
import SecaoChamada from '../../componentes/apresentacao/secaoChamada'
import SecaoCitacao from '../../componentes/apresentacao/secaoCitacao'
import SecaoConteudos from '../../componentes/apresentacao/secaoConteudos'
import SecaoHero from '../../componentes/apresentacao/secaoHero'
import useRolagemSuave from '../../componentes/compartilhado/rolagemSuave'
import useAparecerEmSequencia from '../../componentes/compartilhado/useAparecerEmSequencia'
import useTituloPagina from '../../componentes/compartilhado/useTituloPagina'
import './styles.css'

function Inicio() {
  useTituloPagina()
  // Rolagem suave com a roda do mouse.
  useRolagemSuave()
  // Os textos de cada secao aparecem um depois do outro ao entrar na tela.
  const pagina = useRef<HTMLDivElement>(null)
  useAparecerEmSequencia(pagina)

  return (
    <div ref={pagina} className="apresentacao aparecer-em-sequencia">
      <SecaoHero />
      <SecaoCaminho />
      <SecaoConteudos />
      <SecaoCitacao />
      <SecaoChamada />
    </div>
  )
}

export default Inicio
