import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'
import './styles.css'

// Aparecimento em sequencia (como no Divulga): quando uma secao entra na tela, os textos dela
// (titulo, descricao, paragrafos e botoes) sobem um depois do outro, em vez de estarem ali parados.
// A abertura (ou o topo da tela) faz isso ao abrir a pagina e, so nela, o texto tambem chega
// desfocado. Nas telas da apresentacao: Inicio, A consagracao e Quem somos. A raiz passada para o
// hook precisa da classe aparecer-em-sequencia (ver styles.css).
//
// Fora daqui: os cartoes (sobem sozinhos, com useRevelarAoRolar) e o quadro do fim (entra pela
// esquerda). Com "menos movimento" ligado no sistema, nada muda: tudo aparece parado.

const SELETOR_SECOES = 'section, .cabecalho-tela'

const SELETOR_TEXTOS = [
  '.secao-hero__titulo',
  '.secao-hero__descricao',
  '.secao-hero__acoes',
  '.titulo-secao',
  '.texto-secao',
  '.secao-citacao__frase',
  '.secao-citacao__fonte',
  '.cabecalho-tela__titulo',
  '.secao-leitura__texto > *',
].join(', ')

// Quem ja tem animacao propria de entrada.
const SELETOR_COM_ANIMACAO_PROPRIA = '.secao-chamada'

// Parte da secao que precisa estar na tela para os textos aparecerem.
const LIMIAR = 0.15

const CLASSE = 'aparece'
const CLASSE_VISIVEL = 'aparece--visivel'
// Na pagina: o JavaScript ja cuida dos textos. Antes dela, o CSS deixa os textos transparentes (ver
// styles.css), porque a pagina gerada no build chega com eles na tela antes de o JavaScript rodar.
const CLASSE_PRONTA = 'aparecer-pronto'

function useAparecerEmSequencia(raiz: RefObject<HTMLElement | null>) {
  // Antes de a pagina ser pintada: assim os textos ja comecam escondidos, sem piscar.
  useLayoutEffect(() => {
    const elemento = raiz.current

    if (!elemento) {
      return undefined
    }

    elemento.classList.add(CLASSE_PRONTA)

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return () => elemento.classList.remove(CLASSE_PRONTA)
    }

    const textosPorSecao = new Map<Element, HTMLElement[]>()

    for (const secao of elemento.querySelectorAll(SELETOR_SECOES)) {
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
      elemento.classList.remove(CLASSE_PRONTA)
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
