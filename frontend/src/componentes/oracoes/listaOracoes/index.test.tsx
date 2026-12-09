// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ORACOES } from '../oracoesDados'
import ListaOracoes from '.'

function corpoDe(botao: HTMLElement): HTMLElement {
  return document.getElementById(botao.getAttribute('aria-controls') ?? '') as HTMLElement
}

describe('ListaOracoes', () => {
  it('comeca com todas fechadas, com o texto inerte', () => {
    render(<ListaOracoes oracoes={ORACOES} />)

    const botoes = screen.getAllByRole('button')
    expect(botoes).toHaveLength(ORACOES.length)
    for (const botao of botoes) {
      expect(botao).toHaveAttribute('aria-expanded', 'false')
      expect(corpoDe(botao)).toHaveAttribute('inert')
    }
  })

  it('abre e fecha uma oracao pelo titulo, sem mexer nas outras', async () => {
    const pessoa = userEvent.setup()
    render(<ListaOracoes oracoes={ORACOES} />)

    const aveMaria = screen.getByRole('button', { name: /Ave-Maria/ })
    await pessoa.click(aveMaria)

    expect(aveMaria).toHaveAttribute('aria-expanded', 'true')
    expect(corpoDe(aveMaria)).not.toHaveAttribute('inert')
    expect(screen.getByRole('button', { name: /Pai-Nosso/ })).toHaveAttribute('aria-expanded', 'false')

    await pessoa.click(aveMaria)
    expect(aveMaria).toHaveAttribute('aria-expanded', 'false')
  })

  it('a oracao da ancora ja comeca aberta', () => {
    render(<ListaOracoes oracoes={ORACOES} idInicial="salve-rainha" />)

    expect(screen.getByRole('button', { name: /Salve-Rainha/ })).toHaveAttribute('aria-expanded', 'true')
  })
})
