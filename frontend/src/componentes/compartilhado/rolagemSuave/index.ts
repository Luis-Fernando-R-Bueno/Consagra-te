import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useLayoutEffect } from 'react'

// Rolagem suave com a roda do mouse (biblioteca Lenis): cada giro move um alvo, e
// a pagina desliza ate ele e vai freando, em vez de pular. So nas telas da apresentacao (Inicio, A
// consagracao e Sobre): na parte de dentro (Evangelho, oracoes e licoes), feita para ler e
// rezar, a rolagem com "atraso" atrapalharia.
//
// Fica desligada:
// - com "menos movimento" ligado no sistema;
// - em telas de toque (celular e tablet), onde a rolagem do proprio aparelho ja e suave.

const CONSULTA_MENOS_MOVIMENTO = '(prefers-reduced-motion: reduce)'
const CONSULTA_TOQUE = '(hover: none) and (pointer: coarse)'

// Comeca rapido e freia devagar ate parar.
const freioExponencial = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))

// A rolagem suave ligada agora (null fora da apresentacao ou quando fica desligada).
let rolagemAtual: Lenis | null = null

// Rola ate o elemento (ex.: a ancora de uma secao), parando no scroll-margin-top dele. Sem a rolagem
// suave, como o navegador faria. Com ela:
// - na mesma tela, desliza no mesmo ritmo da roda;
// - ao chegar de outra tela (deslizar: false), a tela ja abre no lugar, como o navegador faz com uma
//   ancora. A rolagem suave dessa tela acabou de ser criada, e, em desenvolvimento, o React a cria
//   duas vezes (StrictMode): a segunda comeca de onde a pagina esta, e um deslize ja comecado se
//   perderia, deixando a tela no topo.
export function rolarAteElemento(elemento: HTMLElement, { deslizar = true } = {}) {
  if (rolagemAtual) {
    rolagemAtual.scrollTo(elemento, deslizar ? {} : { immediate: true, force: true })
  } else {
    elemento.scrollIntoView()
  }
}

// Vai direto para o topo. Com a rolagem suave ligada, ela tambem para ali: se a pagina ainda
// deslizava no clique, puxaria a tela de volta para baixo.
export function irParaOTopo() {
  window.scrollTo({ top: 0, behavior: 'instant' })
  rolagemAtual?.scrollTo(0, { immediate: true, force: true })
}

function useRolagemSuave() {
  // useLayoutEffect, e nao useEffect: ao sair da tela, a rolagem e desligada antes de a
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
