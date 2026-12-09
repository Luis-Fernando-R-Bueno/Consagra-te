// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ROTA_ORACOES } from '../../rotas'
import Licoes from '.'

describe('Licoes', () => {
  it('sem licoes no site, avisa que estao a caminho e leva as oracoes', () => {
    render(
      <MemoryRouter>
        <Licoes />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 2, name: 'As lições estão a caminho.' })).toBeInTheDocument()
    expect(screen.getByText(/As 34 lições da apostila/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ir para as orações' })).toHaveAttribute('href', ROTA_ORACOES)
    expect(document.title).toBe('Lições · Consagra-te')
  })
})
