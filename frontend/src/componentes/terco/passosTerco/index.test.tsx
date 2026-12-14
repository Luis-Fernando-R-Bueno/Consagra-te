// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PASSOS_TERCO } from '../tercoDados'
import PassosTerco from '.'

describe('PassosTerco', () => {
  it('todas as oracoes comecam fechadas e cada uma abre e fecha pelo nome, sem mexer nas outras', async () => {
    const pessoa = userEvent.setup()
    render(<PassosTerco />)

    const botoes = screen.getAllByRole('button')
    expect(botoes).toHaveLength(PASSOS_TERCO.flatMap(({ oracoes }) => oracoes).length)
    botoes.forEach((botao) => expect(botao).toHaveAttribute('aria-expanded', 'false'))

    const creio = screen.getByRole('button', { name: 'Creio' })
    const texto = document.getElementById(creio.getAttribute('aria-controls') ?? '')
    expect(texto).toHaveAttribute('inert')

    await pessoa.click(creio)
    expect(creio).toHaveAttribute('aria-expanded', 'true')
    expect(texto).not.toHaveAttribute('inert')
    expect(screen.getByRole('button', { name: 'Pai-Nosso' })).toHaveAttribute('aria-expanded', 'false')

    await pessoa.click(creio)
    expect(creio).toHaveAttribute('aria-expanded', 'false')
  })
})
