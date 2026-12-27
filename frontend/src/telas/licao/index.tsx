// Tela de uma licao (/licoes/1 ate /licoes/34). So composicao: a faixa do aviso sobre a nota Mater
// Populi fidelis, a barra para trocar de licao, o titulo e o subtitulo, o texto com as oracoes no
// meio, o quadro Medite (com as saudacoes da licao; mais de um, ou nenhum, nas licoes em que a
// apostila e assim), as Perguntas (nas licoes que as tem, depois do quadro Medite indicado), o quadro
// Oracao e o Diario espiritual (para escrever sobre o momento de oracao), menos nas licoes que nao os
// tem, e a licao anterior e a seguinte. Enquanto o texto da licao nao esta no site, ela tem todo o
// resto.
import { Fragment } from 'react'
import { useParams } from 'react-router-dom'
import useTituloPagina, { tituloDaLicao } from '../../componentes/compartilhado/useTituloPagina'
import AnotacaoLicao from '../../componentes/licoes/anotacaoLicao'
import AvisoMaterPopuli from '../../componentes/licoes/avisoMaterPopuli'
import {
  PERGUNTAS_DAS_LICOES,
  TOTAL_LICOES,
  licaoDoNumero,
  meditesDaLicao,
  numeroDoEndereco,
  oracaoDaLicao,
  temDiarioEspiritual,
} from '../../componentes/licoes/licoesDados'
import NavegacaoLicoes from '../../componentes/licoes/navegacaoLicoes'
import OracaoDaLicao from '../../componentes/licoes/oracaoDaLicao'
import PerguntasLicao from '../../componentes/licoes/perguntasLicao'
import QuadroMedite from '../../componentes/licoes/quadroMedite'
import SeletorLicao from '../../componentes/licoes/seletorLicao'
import TextoLicao from '../../componentes/licoes/textoLicao'
import NaoEncontrada from '../naoEncontrada'
import './styles.css'

function Licao() {
  const numero = numeroDoEndereco(useParams().numero)
  return numero === null ? <NaoEncontrada /> : <TelaLicao numero={numero} />
}

function TelaLicao({ numero }: { numero: number }) {
  const { titulo, subtitulo, conteudo } = licaoDoNumero(numero)
  const medites = meditesDaLicao(numero)
  const perguntas = PERGUNTAS_DAS_LICOES[numero]
  const oracao = oracaoDaLicao(numero)
  useTituloPagina(tituloDaLicao(numero, titulo))

  return (
    <>
      <AvisoMaterPopuli />
      <div className="conteudo pagina-licao">
        <SeletorLicao numero={numero} />
        <article className="pagina-licao__artigo">
          <header className="pagina-licao__cabecalho">
            <p className="pagina-licao__numero">
              Lição {numero} de {TOTAL_LICOES}
            </p>
            <h1 className="titulo-grande pagina-licao__titulo">{titulo}</h1>
            {subtitulo && <p className="pagina-licao__subtitulo texto-com-linha">{subtitulo}</p>}
          </header>
          {conteudo && <TextoLicao blocos={conteudo.blocos} />}
          {medites.map((saudacoes, indice) => (
            <Fragment key={indice}>
              <QuadroMedite saudacoes={saudacoes} vez={indice + 1} vezes={medites.length} />
              {perguntas?.depoisDoMedite === indice + 1 && (
                <PerguntasLicao licao={numero} perguntas={perguntas.perguntas} linhas={perguntas.linhas} />
              )}
            </Fragment>
          ))}
          {oracao && <OracaoDaLicao oracao={oracao} />}
          {temDiarioEspiritual(numero) && <AnotacaoLicao key={numero} numero={numero} />}
        </article>
        <NavegacaoLicoes numero={numero} />
      </div>
    </>
  )
}

export default Licao
