import { useEffect, useEffectEvent, useRef, useState } from 'react'

type Ponto = { x: number; y: number }

type OpcoesDaLupa = {
  // A largura do desenho nas unidades dele (a do viewBox), para saber em que ponto o mouse esta.
  largura: number
  // Quantas vezes a lupa aumenta o desenho.
  aumento: number
  // No toque, a lupa nao desce alem desta altura, para nao cobrir o que vem embaixo do desenho.
  maisBaixoNoToque: number
  // Avisa para onde a lupa foi, nas unidades do desenho, e null quando ela fecha.
  aoApontar: (ponto: Ponto | null) => void
}

// Quanto tempo (em ms) a lupa leva para alcancar o mouse e os numeros para chegar ao lugar. Quanto
// maior, mais suave.
const TEMPO_DA_LUPA = 60
const TEMPO_DOS_NUMEROS = 170

const arredondar = (valor: number) => Math.round(valor * 1000) / 1000

// Lupa redonda que segue o mouse por cima de um desenho em SVG. Enquanto ela esta aberta, a variavel
// --no-lugar do desenho vai de 0 a 1 (e volta ao fechar), e o CSS leva os numeros da legenda para as
// contas. No toque, a lupa abre onde a pessoa toca e fica ali, para o dedo nao cobrir, ate um toque
// fora do desenho; arrastar o dedo continua rolando a pagina. Com "menos movimento" ligado no sistema,
// tudo muda de uma vez, sem deslizar.
//
// O movimento escreve direto no SVG, e nao no estado do React, para nao desenhar o terco de novo a cada
// quadro.
function useLupa({ largura, aumento, maisBaixoNoToque, aoApontar }: OpcoesDaLupa) {
  const desenho = useRef<SVGSVGElement>(null)
  // O grupo da lupa, que anda com o mouse, e a copia ampliada do desenho dentro dela.
  const vidro = useRef<SVGGElement>(null)
  const ampliado = useRef<SVGGElement>(null)
  // A copia ampliada so entra na pagina quando a lupa abre pela primeira vez.
  const [usada, setUsada] = useState(false)
  const apontar = useEffectEvent(aoApontar)

  useEffect(() => {
    const svg = desenho.current
    if (!svg) {
      return undefined
    }

    const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)')
    const atual = { x: 0, y: 0, abertura: 0, noLugar: 0 }
    const alvo = { x: 0, y: 0, abertura: 0 }
    let quadro = 0
    let antes = 0

    const pintar = () => {
      const x = arredondar(atual.x)
      const y = arredondar(atual.y)
      svg.style.setProperty('--no-lugar', String(arredondar(atual.noLugar)))
      vidro.current?.setAttribute('transform', `translate(${x} ${y}) scale(${arredondar(0.6 + 0.4 * atual.abertura)})`)
      vidro.current?.setAttribute('opacity', String(arredondar(atual.abertura)))
      ampliado.current?.setAttribute('transform', `scale(${aumento}) translate(${-x} ${-y})`)
    }

    const andar = (agora: number) => {
      const passou = Math.min(64, agora - antes)
      antes = agora
      const parte = (tempo: number) => (menosMovimento.matches ? 1 : 1 - Math.exp(-passou / tempo))

      atual.x += (alvo.x - atual.x) * parte(TEMPO_DA_LUPA)
      atual.y += (alvo.y - atual.y) * parte(TEMPO_DA_LUPA)
      atual.abertura += (alvo.abertura - atual.abertura) * parte(TEMPO_DA_LUPA)
      atual.noLugar += (alvo.abertura - atual.noLugar) * parte(TEMPO_DOS_NUMEROS)

      // Na primeira vez, a lupa ainda vai entrar na pagina: sem esperar por ela, nao apareceria com
      // "menos movimento", que faz tudo num quadro so.
      const chegou =
        vidro.current !== null &&
        Math.abs(alvo.x - atual.x) < 0.1 &&
        Math.abs(alvo.y - atual.y) < 0.1 &&
        Math.abs(alvo.abertura - atual.noLugar) < 0.002
      if (chegou) {
        Object.assign(atual, alvo, { noLugar: alvo.abertura })
      }
      pintar()
      quadro = chegou ? 0 : requestAnimationFrame(andar)
    }

    const mover = () => {
      if (!quadro) {
        antes = performance.now()
        quadro = requestAnimationFrame(andar)
      }
    }

    const abrirEm = ({ clientX, clientY }: PointerEvent, maisBaixo = Infinity) => {
      const { left, top, width } = svg.getBoundingClientRect()
      if (!width) {
        return
      }
      alvo.x = ((clientX - left) / width) * largura
      alvo.y = Math.min(maisBaixo, ((clientY - top) / width) * largura)
      // Fechada, ela abre ja embaixo do mouse, em vez de vir de onde estava.
      if (atual.abertura < 0.01) {
        atual.x = alvo.x
        atual.y = alvo.y
      }
      alvo.abertura = 1
      svg.classList.add('desenho-terco--com-lupa')
      setUsada(true)
      apontar({ x: alvo.x, y: alvo.y })
      mover()
    }

    const fechar = () => {
      alvo.abertura = 0
      svg.classList.remove('desenho-terco--com-lupa')
      apontar(null)
      mover()
    }

    const aoMover = (evento: PointerEvent) => {
      if (evento.pointerType !== 'touch') {
        abrirEm(evento)
      }
    }
    const aoSair = (evento: PointerEvent) => {
      if (evento.pointerType !== 'touch') {
        fechar()
      }
    }
    // So chega aqui o toque que nao virou rolagem da pagina (nesse caso, vem um pointercancel).
    const aoSoltar = (evento: PointerEvent) => {
      if (evento.pointerType === 'touch') {
        abrirEm(evento, maisBaixoNoToque)
      }
    }
    const aoTocarFora = (evento: PointerEvent) => {
      if (evento.pointerType === 'touch' && alvo.abertura === 1 && !svg.contains(evento.target as Node)) {
        fechar()
      }
    }

    svg.addEventListener('pointermove', aoMover)
    svg.addEventListener('pointerleave', aoSair)
    svg.addEventListener('pointerup', aoSoltar)
    document.addEventListener('pointerdown', aoTocarFora)

    return () => {
      cancelAnimationFrame(quadro)
      svg.removeEventListener('pointermove', aoMover)
      svg.removeEventListener('pointerleave', aoSair)
      svg.removeEventListener('pointerup', aoSoltar)
      document.removeEventListener('pointerdown', aoTocarFora)
    }
  }, [largura, aumento, maisBaixoNoToque])

  return { desenho, vidro, ampliado, usada }
}

export default useLupa
