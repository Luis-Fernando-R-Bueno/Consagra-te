import { useEffect, useRef, useState } from 'react'

// Parte do elemento que precisa estar na tela para ele ser revelado (0.25 = 25%).
const LIMIAR_PADRAO = 0.25

// Avisa quando o elemento entra na tela pela primeira vez durante a rolagem (como no Divulga).
// Depois disso, para de observar: a revelacao acontece uma vez so.
// Pode observar o proprio elemento animado quando o deslocamento e pequeno (ex.: subir 80px). Se o
// deslocamento tirar o elemento da tela (ex.: -100% na horizontal), observe um elemento parado em
// volta dele, porque o deslocado nunca seria detectado.
function useRevelarAoRolar<T extends HTMLElement>(limiar = LIMIAR_PADRAO) {
  const referencia = useRef<T>(null)
  // Navegador sem IntersectionObserver: mostra direto, sem animacao. Na pagina gerada no build (no
  // Node, sem window), comeca escondido, como no navegador, para o React assumir a pagina sem
  // diferenca entre as duas.
  const [visivel, setVisivel] = useState(
    () => typeof window !== 'undefined' && typeof IntersectionObserver === 'undefined',
  )

  useEffect(() => {
    const elemento = referencia.current

    if (!elemento || visivel) {
      return undefined
    }

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada?.isIntersecting) {
          setVisivel(true)
          observador.disconnect()
        }
      },
      { threshold: limiar },
    )

    observador.observe(elemento)

    return () => observador.disconnect()
  }, [limiar, visivel])

  return { referencia, visivel }
}

export default useRevelarAoRolar
