// @vitest-environment jsdom
import { act, render, screen } from '@testing-library/react'
import { useRef } from 'react'
import CabecalhoTela from '../cabecalhoTela'
import SecoesDeLeitura from '../secoesDeLeitura'
import useAparecerEmSequencia from '.'

// Um IntersectionObserver que o teste comanda: diz quais elementos entraram na tela.
let entrarNaTela: (elemento: Element) => void

class ObservadorComandado {
  constructor(aoCruzar: (entradas: Partial<IntersectionObserverEntry>[]) => void) {
    entrarNaTela = (elemento) => aoCruzar([{ isIntersecting: true, target: elemento }])
  }
  observe() {}
  unobserve() {}
  disconnect() {}
}

function Tela() {
  const pagina = useRef<HTMLDivElement>(null)
  useAparecerEmSequencia(pagina)

  return (
    <div ref={pagina}>
      <CabecalhoTela titulo="A consagração." texto="Um caminho." />
      <SecoesDeLeitura secoes={[{ id: 'historia', titulo: 'A história', paragrafos: ['Primeiro.', 'Segundo.'] }]} />
    </div>
  )
}

describe('useAparecerEmSequencia', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('os textos de cada secao esperam a secao entrar na tela e aparecem em ordem', () => {
    vi.stubGlobal('IntersectionObserver', ObservadorComandado)
    render(<Tela />)
    const titulo = screen.getByRole('heading', { name: 'A história' })
    const textos = [titulo, screen.getByText('Primeiro.'), screen.getByText('Segundo.')]

    textos.forEach((texto, ordem) => {
      expect(texto).toHaveClass('aparece')
      expect(texto).not.toHaveClass('aparece--visivel')
      expect(texto.style.getPropertyValue('--ordem')).toBe(String(ordem))
    })

    act(() => entrarNaTela(screen.getByRole('region', { name: 'A história' })))

    textos.forEach((texto) => expect(texto).toHaveClass('aparece--visivel'))
    expect(screen.getByRole('heading', { level: 1 })).not.toHaveClass('aparece--visivel')
  })

  it('sem IntersectionObserver, os textos ficam parados no lugar', () => {
    render(<Tela />)

    expect(screen.getByText('Primeiro.')).not.toHaveClass('aparece')
  })
})
