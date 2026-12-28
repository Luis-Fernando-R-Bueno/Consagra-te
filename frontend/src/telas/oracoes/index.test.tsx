// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../../App'
import { ROTA_ORACOES } from '../../rotas'

describe('Oracoes', () => {
  it('o cartao do terco vem antes da Ave-Maria e abre a tela dele, ainda em Oracoes no menu, que traz de volta', () => {
    render(
      <MemoryRouter initialEntries={[ROTA_ORACOES]}>
        <App />
      </MemoryRouter>,
    )
    const cartao = screen.getByRole('link', { name: /Santo Terço/ })
    const aveMaria = screen.getByRole('button', { name: /Ave-Maria/ })
    expect(cartao.compareDocumentPosition(aveMaria) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()

    fireEvent.click(cartao)

    expect(screen.getByRole('heading', { level: 1, name: 'Santo Terço.' })).toBeInTheDocument()
    expect(document.title).toBe('Santo Terço · Consagra-te')
    expect(screen.queryByRole('link', { name: 'Todas as orações' })).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: 'Orações', current: true }))

    expect(screen.getByRole('button', { name: /Ave-Maria/ })).toBeInTheDocument()
    expect(document.title).toBe('Orações · Consagra-te')
  })
})
