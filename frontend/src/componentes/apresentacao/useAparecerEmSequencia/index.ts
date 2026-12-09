import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'
import './styles.css'

// Aparecimento em sequencia (como no Divulga): quando uma secao da pagina inicial entra na tela, os
// textos dela (selo, titulo, descricao e botoes) sobem um depois do outro, em vez de estarem ali
// parados. A abertura faz isso ao abrir a pagina e, so nela, o texto tambem chega desfocado.
//
// Fora daqui: os cartoes (sobem sozinhos, com useRevelarAoRolar) e o quadro do fim (entra pela
// esquerda). Com "menos movimento" ligado no sistema, nada muda: tudo aparece parado.

const SELETOR_TEXTOS = [
  '.secao-hero__selo',
  '.secao-hero__titulo',
  '.secao-hero__descricao',
  '.secao-hero__acoes',
  '.titulo-secao',
  '.texto-secao',
  '.secao-citacao__frase',
  '.secao-citacao__fonte',
].join(', ')

// Quem ja tem animacao propria de entrada.
const SELETOR_COM_ANIMACAO_PROPRIA = '.secao-chamada'

// Parte da secao que precisa estar na tela para os textos aparecerem.
const LIMIAR = 0.15

const CLASSE = 'aparece'
const CLASSE_VISIVEL = 'aparece--visivel'

function useAparecerEmSequencia(raiz: RefObject<HTMLElement | null>) {
  // Antes de a pagina ser pintada: assim os textos ja comecam escondidos, sem piscar.
  useLayoutEffect(() => {
    const elemento = raiz.current

    if (
      !elemento ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined
    }

    const textosPorSecao = new Map<Element, HTMLElement[]>()

    for (const secao of elemento.querySelectorAll('section')) {
      const textos = [...secao.querySelectorAll<HTMLElement>(SELETOR_TEXTOS)].filter(
        (texto) => !texto.closest(SELETOR_COM_ANIMACAO_PROPRIA),
      )

      textos.forEach((texto, ordem) => {
        texto.classList.add(CLASSE)
        texto.style.setProperty('--ordem', String(ordem))
      })

      if (textos.length > 0) {
        textosPorSecao.set(secao, textos)
      }
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) {
            textosPorSecao.get(entrada.target)?.forEach((texto) => texto.classList.add(CLASSE_VISIVEL))
            observador.unobserve(entrada.target)
          }
        }
      },
      { threshold: LIMIAR },
    )

    textosPorSecao.forEach((_, secao) => observador.observe(secao))

    return () => {
      observador.disconnect()
      textosPorSecao.forEach((textos) =>
        textos.forEach((texto) => {
          texto.classList.remove(CLASSE, CLASSE_VISIVEL)
          texto.style.removeProperty('--ordem')
        }),
      )
    }
  }, [raiz])
}

export default useAparecerEmSequencia
