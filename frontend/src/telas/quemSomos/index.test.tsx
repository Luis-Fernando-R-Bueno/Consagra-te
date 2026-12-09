// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { EMAIL_CONTATO } from '../../componentes/compartilhado/contatos'
import { AUTOR, SECOES_QUEM_SOMOS } from '../../componentes/quemSomos/quemSomosDados'
import QuemSomos from '.'

describe('QuemSomos', () => {
  it('mostra as secoes de texto, quem faz o site e os contatos', () => {
    render(
      <MemoryRouter>
        <QuemSomos />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 1, name: 'Quem somos.' })).toBeInTheDocument()
    for (const { titulo } of SECOES_QUEM_SOMOS) {
      expect(screen.getByRole('heading', { level: 2, name: titulo })).toBeInTheDocument()
    }
    expect(screen.getByRole('heading', { level: 3, name: AUTOR.nome })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Instagram: luisnanddo' })).toHaveAttribute('target', '_blank')
    expect(screen.getByRole('link', { name: `E-mail: ${EMAIL_CONTATO}` })).toHaveAttribute(
      'href',
      `mailto:${EMAIL_CONTATO}`,
    )
    expect(document.title).toBe('Quem somos · Consagra-te')
  })
})
