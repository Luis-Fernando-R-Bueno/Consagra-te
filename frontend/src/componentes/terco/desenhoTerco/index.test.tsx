// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import DesenhoTerco from '.'

describe('DesenhoTerco', () => {
  it('tem as contas de um terco de verdade (53 Ave-Marias e 6 Pai-Nossos) e os nove numeros', () => {
    render(<DesenhoTerco />)
    const desenho = screen.getByRole('img', { name: /Desenho de um terço/ })

    expect(desenho.querySelectorAll('.desenho-terco__conta')).toHaveLength(53)
    expect(desenho.querySelectorAll('.desenho-terco__conta-grande')).toHaveLength(6)
    for (let passo = 1; passo <= 9; passo++) {
      expect(screen.getByText(String(passo))).toBeInTheDocument()
    }
  })
})
