// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import QuadroMedite from '.'

describe('QuadroMedite', () => {
  it('mostra o rotulo, o nome da Ave-Maria e as saudacoes, cada uma seguida de Ave Maria…', () => {
    render(<QuadroMedite />)

    const quadro = within(screen.getByRole('complementary', { name: 'Medite' }))
    expect(quadro.getByText('Medite')).toBeInTheDocument()
    expect(quadro.getByText('Ave-Maria')).toBeInTheDocument()
    expect(quadro.getAllByRole('listitem').map(({ textContent }) => textContent)).toEqual([
      'Salve Virgem Maria em honra a Deus Pai que nos criou: Ave Maria…',
      'Salve Virgem Maria a Deus Filho que nos remiu: Ave Maria…',
      'Salve Virgem Maria ao Espírito Santo que nos santifica: Ave Maria…',
    ])
    // So o nome da oracao, sem o texto dela.
    expect(quadro.queryByText(/cheia de graça/)).not.toBeInTheDocument()
  })
})
