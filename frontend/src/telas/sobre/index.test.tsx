// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { EMAIL_CONTATO } from '../../componentes/compartilhado/contatos'
import { AUTOR, SECOES_SOBRE } from '../../componentes/sobre/sobreDados'
import Sobre from '.'

describe('Sobre', () => {
  it('mostra as secoes de texto, quem faz o site e os contatos', () => {
    render(
      <MemoryRouter>
        <Sobre />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 1, name: 'Sobre o site.' })).toBeInTheDocument()
    for (const { titulo } of SECOES_SOBRE) {
      expect(screen.getByRole('heading', { level: 2, name: titulo })).toBeInTheDocument()
    }
    expect(screen.getByRole('heading', { level: 3, name: AUTOR.nome })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Instagram: luisnanddo' })).toHaveAttribute('target', '_blank')
    expect(screen.getByRole('link', { name: `E-mail: ${EMAIL_CONTATO}` })).toHaveAttribute(
      'href',
      `mailto:${EMAIL_CONTATO}`,
    )
    expect(document.title).toBe('Sobre o site · Consagra-te')
  })
})
