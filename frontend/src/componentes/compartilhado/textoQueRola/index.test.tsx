// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import TextoQueRola from '.'

describe('TextoQueRola', () => {
  it('quebra o texto em letras escondidas do leitor de tela, que lê a frase inteira', () => {
    const { container } = render(
      <button type="button">
        <TextoQueRola texto="Rezar as orações" />
      </button>,
    )

    expect(screen.getByRole('button')).toHaveAccessibleName('Rezar as orações')
    const letras = container.querySelectorAll('.texto-que-rola__letra')
    expect(letras).toHaveLength('Rezar as orações'.length)
    expect(container.querySelector('.texto-que-rola')).toHaveAttribute('aria-hidden', 'true')
    // Cada letra espera um pouco mais que a anterior (a onda da esquerda para a direita).
    expect((letras[3] as HTMLElement).style.getPropertyValue('--indice')).toBe('3')
  })
})
