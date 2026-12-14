// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ROTA_INICIO, ROTA_LICOES } from '../../rotas'
import NaoEncontrada from '.'

describe('NaoEncontrada', () => {
  it('avisa e leva ao início ou às lições', () => {
    render(
      <MemoryRouter>
        <NaoEncontrada />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'Página não encontrada.' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Voltar para o início' })).toHaveAttribute('href', ROTA_INICIO)
    expect(screen.getByRole('link', { name: 'Ver as lições' })).toHaveAttribute('href', ROTA_LICOES)
    expect(document.title).toBe('Página não encontrada · Consagra-te')
  })
})
