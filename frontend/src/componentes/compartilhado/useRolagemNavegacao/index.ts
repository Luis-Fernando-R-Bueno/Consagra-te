import { useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { rolarAteElemento } from '../rolagemSuave'

// Rolagem a cada navegacao (uma versao curta da do Divulga):
// - ao voltar ou avancar pelo navegador, nada: o proprio navegador devolve a posicao;
// - com ancora (ex.: /oracoes#ave-maria), rola ate o elemento dela;
// - nas outras (inclusive clicar de novo no mesmo link), vai para o topo.
// Roda antes de a tela nova aparecer (useLayoutEffect), para ela ja surgir no lugar certo.
function useRolagemNavegacao() {
  const { pathname, hash, key } = useLocation()
  const tipo = useNavigationType()

  useLayoutEffect(() => {
    if (tipo === 'POP') {
      return
    }

    const alvo = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null

    if (alvo) {
      rolarAteElemento(alvo)
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash, key, tipo])
}

export default useRolagemNavegacao
