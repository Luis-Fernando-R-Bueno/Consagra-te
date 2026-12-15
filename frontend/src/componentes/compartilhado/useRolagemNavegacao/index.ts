import { useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { irParaOTopo, rolarAteElemento } from '../rolagemSuave'

// Rolagem a cada navegacao:
// - ao voltar ou avancar pelo navegador, nada: o proprio navegador devolve a posicao;
// - com ancora (ex.: /oracoes#ave-maria), rola ate o elemento dela: desliza se for na mesma tela, e
//   vai direto se chegou de outra (ex.: o "Saiba mais…" das licoes, que abre /sobre#mater-populi-fidelis);
// - nas outras (inclusive clicar de novo no mesmo link), vai para o topo.
// Roda antes de a tela nova aparecer (useLayoutEffect), para ela ja surgir no lugar certo.
function useRolagemNavegacao() {
  const { pathname, hash, key } = useLocation()
  const tipo = useNavigationType()
  const telaAnterior = useRef(pathname)

  useLayoutEffect(() => {
    const mesmaTela = telaAnterior.current === pathname
    telaAnterior.current = pathname

    if (tipo === 'POP') {
      return
    }

    const alvo = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null

    if (alvo) {
      rolarAteElemento(alvo, { deslizar: mesmaTela })
    } else {
      irParaOTopo()
    }
  }, [pathname, hash, key, tipo])
}

export default useRolagemNavegacao
