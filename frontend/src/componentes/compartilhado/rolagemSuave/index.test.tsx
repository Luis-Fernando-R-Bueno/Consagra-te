// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import { Link, MemoryRouter, Route, Routes } from 'react-router-dom'
import useRolagemNavegacao from '../useRolagemNavegacao'
import useRolagemSuave from '.'

const ordem = vi.hoisted(() => [] as string[])

vi.mock('lenis/dist/lenis.css', () => ({}))
vi.mock('lenis', () => ({
  default: class {
    scrollTo(destino: number, { immediate }: { immediate: boolean }) {
      ordem.push(`para a rolagem suave em ${destino}${immediate ? ', sem deslizar' : ''}`)
    }
    destroy() {
      ordem.push('desliga a rolagem suave')
    }
  },
}))

function PaginaInicial() {
  useRolagemSuave()
  return (
    <>
      <Link to="/">Início</Link>
      <Link to="/licoes">Lições</Link>
    </>
  )
}

function Site() {
  useRolagemNavegacao()
  return (
    <Routes>
      <Route path="/" element={<PaginaInicial />} />
      <Route path="/licoes" element={<p>Todas as lições</p>} />
    </Routes>
  )
}

describe('useRolagemSuave', () => {
  beforeEach(() => {
    ordem.length = 0
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {
      ordem.push('vai para o topo')
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('e desligada antes de a outra tela ir para o topo', () => {
    render(
      <MemoryRouter>
        <Site />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole('link', { name: 'Lições' }))

    expect(screen.getByText('Todas as lições')).toBeInTheDocument()
    expect(ordem).toEqual(['desliga a rolagem suave', 'vai para o topo'])
  })

  it('para de deslizar ao ir para o topo da propria tela', () => {
    render(
      <MemoryRouter>
        <Site />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole('link', { name: 'Início' }))

    expect(ordem).toEqual(['vai para o topo', 'para a rolagem suave em 0, sem deslizar'])
  })
})
