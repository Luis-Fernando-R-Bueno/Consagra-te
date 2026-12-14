import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useLayoutEffect } from 'react'

// Rolagem suave com a roda do mouse (biblioteca Lenis, como no Divulga): cada giro move um alvo, e
// a pagina desliza ate ele e vai freando, em vez de pular. So na pagina inicial: nas telas de
// leitura (licoes e oracoes), a rolagem com "atraso" atrapalharia.
//
// Fica desligada:
// - com "menos movimento" ligado no sistema;
// - em telas de toque (celular e tablet), onde a rolagem do proprio aparelho ja e suave.

const CONSULTA_MENOS_MOVIMENTO = '(prefers-reduced-motion: reduce)'
const CONSULTA_TOQUE = '(hover: none) and (pointer: coarse)'

// Comeca rapido e freia devagar ate parar.
const freioExponencial = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))

// A rolagem suave ligada agora (null fora da pagina inicial ou quando fica desligada).
let rolagemAtual: Lenis | null = null

// Rola ate o elemento (ex.: a ancora de uma secao): com a rolagem suave ligada, no mesmo ritmo da
// roda; sem ela, como o navegador faria.
export function rolarAteElemento(elemento: HTMLElement) {
  if (rolagemAtual) {
    rolagemAtual.scrollTo(elemento)
  } else {
    elemento.scrollIntoView()
  }
}

function useRolagemSuave() {
  // useLayoutEffect, e nao useEffect: ao sair da pagina inicial, a rolagem e desligada antes de a
  // outra tela ir para o topo (useRolagemNavegacao). Com o useEffect, ela seguia ligada por um
  // instante e, se a pagina ainda deslizava no clique, puxava a tela nova de volta para baixo.
  useLayoutEffect(() => {
    if (window.matchMedia(CONSULTA_MENOS_MOVIMENTO).matches || window.matchMedia(CONSULTA_TOQUE).matches) {
      return undefined
    }

    const rolagem = new Lenis({
      duration: 1.45,
      easing: freioExponencial,
      wheelMultiplier: 0.95,
      allowNestedScroll: true,
      autoRaf: true,
    })
    rolagemAtual = rolagem

    return () => {
      rolagem.destroy()
      if (rolagemAtual === rolagem) {
        rolagemAtual = null
      }
    }
  }, [])
}

export default useRolagemSuave
