// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { TOTAL_LICOES } from '../../componentes/licoes/licoesDados'
import { ROTA_MATER_POPULI } from '../../rotas'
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

  it('avisa no topo que os conteudos estao desatualizados em relacao a Mater Populi fidelis, com o Saiba mais', () => {
    render(
      <MemoryRouter>
        <Licoes />
      </MemoryRouter>,
    )

    const aviso = screen.getByRole('note')
    expect(aviso).toHaveTextContent(
      'Os conteúdos atuais estão desatualizados em relação à nota doutrinal Mater Populi fidelis, da Santa Sé. Saiba mais…',
    )
    expect(aviso.compareDocumentPosition(screen.getByRole('heading', { level: 1 }))).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    )
    // O Saiba mais leva ao quadro que explica a situacao, na tela Sobre.
    expect(screen.getByRole('link', { name: 'Saiba mais…' })).toHaveAttribute('href', ROTA_MATER_POPULI)
    expect(ROTA_MATER_POPULI).toBe('/sobre#mater-populi-fidelis')
  })
})
