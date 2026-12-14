// @vitest-environment jsdom
import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ROTA_CONSAGRACAO, ROTA_INICIO, ROTA_LICOES, ROTA_SOBRE } from '../../../rotas'
import Menu from '.'

function abrir(rota: string) {
  render(
    <MemoryRouter initialEntries={[rota]}>
      <Menu />
    </MemoryRouter>,
  )
}

const itens = () =>
  within(screen.getByRole('navigation', { name: 'Principal' }))
    .getAllByRole('link')
    .map((link) => link.textContent)

describe('Menu', () => {
  it.each([ROTA_INICIO, ROTA_CONSAGRACAO, ROTA_SOBRE])('na apresentacao (%s), tem o item da tela marcado e o botao Comecar', (rota) => {
    abrir(rota)

    expect(itens()).toEqual(['Início', 'A consagração', 'Sobre'])
    expect(screen.getByRole('link', { current: 'page' })).toHaveAttribute('href', rota)
    expect(screen.getByRole('link', { name: 'Começar' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Voltar ao início' })).not.toBeInTheDocument()
  })

  it('o Comecar leva a parte de dentro, com o menu dela, e a casa traz de volta', () => {
    abrir(ROTA_INICIO)

    fireEvent.click(screen.getByRole('link', { name: 'Começar' }))
    expect(itens()).toEqual(['Evangelho', 'Orações', 'Lições'])
    expect(screen.getByRole('link', { name: 'Evangelho' })).toHaveAttribute('aria-current', 'page')
    expect(screen.queryByRole('link', { name: 'Começar' })).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: 'Voltar ao início' }))
    expect(itens()).toEqual(['Início', 'A consagração', 'Sobre'])
  })

  it('numa licao, marca Licoes', () => {
    abrir(`${ROTA_LICOES}/8`)

    expect(screen.getByRole('link', { name: 'Lições' })).toHaveAttribute('aria-current', 'true')
  })
})
