// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { rotaDaLicao } from '../../../rotas'
import { LICOES, TOTAL_LICOES } from '../licoesDados'
import ListaLicoes from '.'

describe('ListaLicoes', () => {
  it('mostra as 34 licoes: as que estao no site com link, as outras em breve', () => {
    render(
      <MemoryRouter>
        <ListaLicoes />
      </MemoryRouter>,
    )

    expect(screen.getAllByRole('listitem')).toHaveLength(TOTAL_LICOES)
    LICOES.forEach(({ numero, titulo }) => {
      expect(screen.getByRole('link', { name: `Lição ${numero}: ${titulo}` })).toHaveAttribute('href', rotaDaLicao(numero))
    })
    expect(screen.getAllByRole('link')).toHaveLength(LICOES.length)
    expect(screen.getAllByRole('listitem')[33]).toHaveTextContent('Lição 34: Em breve')
    expect(screen.getByText(/são exemplos, só para ver o formato/)).toBeInTheDocument()
  })
})
