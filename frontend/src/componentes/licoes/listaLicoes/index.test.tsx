// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { rotaDaLicao } from '../../../rotas'
import { TOTAL_LICOES } from '../licoesDados'
import ListaLicoes from '.'

describe('ListaLicoes', () => {
  it('mostra as 34 licoes, todas com link, com o titulo e sem o subtitulo', () => {
    render(
      <MemoryRouter>
        <ListaLicoes />
      </MemoryRouter>,
    )

    expect(screen.getAllByRole('listitem')).toHaveLength(TOTAL_LICOES)
    expect(screen.getAllByRole('link')).toHaveLength(TOTAL_LICOES)
    expect(screen.getByRole('link', { name: 'Lição 1: Maria no desígnio de Deus' })).toHaveAttribute(
      'href',
      rotaDaLicao(1),
    )
    expect(
      screen.getByRole('link', {
        name: 'Lição 34: Maravilhosos efeitos desta devoção em uma alma que lhe é fiel — Capítulo III',
      }),
    ).toHaveAttribute('href', rotaDaLicao(34))
    // O subtitulo fica so dentro da licao.
    expect(screen.queryByText('A maior glória de Jesus Cristo')).not.toBeInTheDocument()
  })
})
