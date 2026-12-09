// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { TOTAL_LICOES } from '../../componentes/licoes/licoesDados'
import Licoes from '.'

describe('Licoes', () => {
  it('mostra o topo e a grade com as 34 licoes', () => {
    render(
      <MemoryRouter>
        <Licoes />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Uma lição de cada vez.')
    expect(screen.getAllByRole('listitem')).toHaveLength(TOTAL_LICOES)
    expect(document.title).toBe('Lições · Consagra-te')
  })
})
