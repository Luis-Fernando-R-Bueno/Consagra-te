// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import QuadroMedite from '.'

describe('QuadroMedite', () => {
  it('mostra o rotulo e as saudacoes, cada uma seguida de Ave Maria…', () => {
    render(
      <QuadroMedite
        saudacoes={['Salve, Virgem Maria, primeira', 'Salve, Virgem Maria, segunda', 'Salve, Virgem Maria, terceira']}
      />,
    )

    const quadro = within(screen.getByRole('complementary', { name: 'Medite' }))
    expect(quadro.getByText('Medite')).toBeInTheDocument()
    // Sem o nome da oracao embaixo do rotulo.
    expect(quadro.queryByText('Ave-Maria')).not.toBeInTheDocument()
    expect(quadro.getAllByRole('listitem').map(({ textContent }) => textContent)).toEqual([
      'Salve, Virgem Maria, primeira: Ave Maria…',
      'Salve, Virgem Maria, segunda: Ave Maria…',
      'Salve, Virgem Maria, terceira: Ave Maria…',
    ])
  })

  it('repetido, diz ao leitor de tela qual quadro e, mas mostra o mesmo rotulo', () => {
    render(<QuadroMedite saudacoes={['Primeira', 'Segunda', 'Terceira']} vez={2} vezes={2} />)

    const quadro = screen.getByRole('complementary', { name: 'Medite, 2 de 2' })
    expect(within(quadro).getByText('Medite')).toBeInTheDocument()
  })
})
