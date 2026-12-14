// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import { Link, MemoryRouter, Route, Routes } from 'react-router-dom'
import useRolagemNavegacao from '../useRolagemNavegacao'
import useRolagemSuave from '.'

const ordem = vi.hoisted(() => [] as string[])

vi.mock('lenis/dist/lenis.css', () => ({}))
vi.mock('lenis', () => ({
  default: class {
    destroy() {
      ordem.push('desliga a rolagem suave')
    }
  },
}))

function PaginaInicial() {
  useRolagemSuave()
  return <Link to="/licoes">Lições</Link>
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
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('e desligada antes de a outra tela ir para o topo', () => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {
      ordem.push('vai para o topo')
    })
    render(
      <MemoryRouter>
        <Site />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole('link', { name: 'Lições' }))

    expect(screen.getByText('Todas as lições')).toBeInTheDocument()
    expect(ordem).toEqual(['desliga a rolagem suave', 'vai para o topo'])
  })
})
