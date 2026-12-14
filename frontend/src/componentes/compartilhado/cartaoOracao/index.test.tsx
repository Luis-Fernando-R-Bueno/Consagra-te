// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CartaoOracao from '.'

describe('CartaoOracao', () => {
  it('comeca fechado, com o texto inerte, e abre e fecha pelo titulo', async () => {
    const pessoa = userEvent.setup()
    render(<CartaoOracao nivel="h3" titulo="Creio" paragrafos={['Creio em Deus Pai.']} />)

    const botao = screen.getByRole('button', { name: 'Creio' })
    const corpo = document.getElementById(botao.getAttribute('aria-controls') ?? '')
    expect(screen.getByRole('heading', { level: 3, name: 'Creio' })).toContainElement(botao)
    expect(botao).toHaveAttribute('aria-expanded', 'false')
    expect(corpo).toHaveTextContent('Creio em Deus Pai.')
    expect(corpo).toHaveAttribute('inert')

    await pessoa.click(botao)
    expect(botao).toHaveAttribute('aria-expanded', 'true')
    expect(corpo).not.toHaveAttribute('inert')

    await pessoa.click(botao)
    expect(botao).toHaveAttribute('aria-expanded', 'false')
    expect(corpo).toHaveAttribute('inert')
  })

  it('pode comecar aberto', () => {
    render(<CartaoOracao nivel="h2" titulo="Creio" paragrafos={['Creio em Deus Pai.']} comecaAberta />)

    expect(screen.getByRole('button', { name: 'Creio' })).toHaveAttribute('aria-expanded', 'true')
  })
})
