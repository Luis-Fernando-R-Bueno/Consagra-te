// @vitest-environment jsdom
import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { chaveDaAnotacao } from '../../componentes/licoes/anotacaoLicao/useAnotacaoLicao'
import { ROTA_LICAO, ROTA_MATER_POPULI, rotaDaLicao } from '../../rotas'
import Licao from '.'

function abrir(endereco: string) {
  return render(
    <MemoryRouter initialEntries={[endereco]}>
      <Routes>
        <Route path={ROTA_LICAO} element={<Licao />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('Licao', () => {
  it('mostra o texto, a oracao do fim, o espaco para escrever e a proxima licao', () => {
    abrir(rotaDaLicao(1))

    expect(screen.getByRole('heading', { level: 1, name: 'Maria no desígnio de Deus' })).toBeInTheDocument()
    // A faixa do aviso sobre a nota Mater Populi fidelis, como na tela Licoes.
    expect(screen.getByRole('note')).toHaveTextContent(/desatualizados em relação à nota doutrinal Mater Populi fidelis/)
    expect(screen.getByRole('link', { name: 'Saiba mais…' })).toHaveAttribute('href', ROTA_MATER_POPULI)
    // No topo, so o titulo (e o subtitulo, quando ha): o aviso dos exemplos fica na tela Licoes.
    expect(screen.queryByText(/Texto de exemplo/)).not.toBeInTheDocument()
    expect(screen.getByText('Lição 1 de 34')).toBeInTheDocument()
    // O quadro Medite, com as saudacoes da licao (o resto dele e testado no QuadroMedite).
    expect(screen.getByRole('complementary', { name: 'Medite' })).toHaveTextContent(
      'Salve, Virgem Maria, Santuário da Santíssima Trindade: Ave Maria…',
    )
    expect(screen.getByRole('region', { name: 'Vinde, Espírito Santo' })).toHaveTextContent(/^Oração/)
    expect(screen.getByRole('region', { name: 'Diário espiritual' })).toBeInTheDocument()
    expect(
      screen.getByRole('textbox', { name: 'Escreva um pequeno relato sobre seu momento de oração.' }),
    ).toHaveAttribute('rows', '5')
    expect(screen.getByRole('link', { name: /Próxima lição/ })).toHaveAttribute('href', rotaDaLicao(2))
    expect(screen.queryByText('Lição anterior')).not.toBeInTheDocument()
    expect(document.title).toBe('Lição 1: Maria no desígnio de Deus · Consagra-te')
  })

  it('mostra o subtitulo da licao so no topo, e nao nos cartoes da anterior e da proxima', () => {
    abrir(rotaDaLicao(3))

    expect(screen.getByRole('heading', { level: 1, name: 'Princípios da verdadeira devoção' })).toBeInTheDocument()
    expect(screen.getByText('Primeiro Deus quis servir-se de Maria na encarnação')).toBeInTheDocument()

    // A 13 e a 14 tem o mesmo subtitulo: na 14, ele aparece uma vez so, no topo.
    fireEvent.change(screen.getByRole('combobox', { name: 'Escolher a lição' }), { target: { value: '14' } })
    expect(screen.getAllByText('Pertencemos a Jesus e a Maria na qualidade de escravos')).toHaveLength(1)
    expect(screen.getByRole('link', { name: /Lição anterior/ })).toHaveTextContent(
      '13. Verdades fundamentais — Capítulo III',
    )
  })

  it('repete o quadro Medite, igual, na licao em que a apostila o traz duas vezes', () => {
    abrir(rotaDaLicao(3))

    const quadros = screen.getAllByRole('complementary')
    expect(quadros.map((quadro) => quadro.getAttribute('aria-label'))).toEqual(['Medite, 1 de 2', 'Medite, 2 de 2'])
    quadros.forEach((quadro) =>
      expect(quadro).toHaveTextContent('Salve, Virgem Maria, Filha de Deus Pai: Ave Maria…'),
    )
  })

  it('mostra os dois quadros Medite diferentes da licao 4, na ordem da apostila', () => {
    abrir(rotaDaLicao(4))

    const [primeiro, segundo] = screen.getAllByRole('complementary')
    expect(primeiro).toHaveAccessibleName('Medite, 1 de 2')
    expect(primeiro).toHaveTextContent('Salve, Virgem Maria, Filha de Deus Pai: Ave Maria…')
    expect(segundo).toHaveAccessibleName('Medite, 2 de 2')
    expect(segundo).toHaveTextContent('Salve, Virgem Maria, Tesoureira do Coração de Jesus: Ave Maria…')
  })

  it('poe as Perguntas da licao 13 entre os dois quadros Medite, com duas linhas de resposta', () => {
    abrir(rotaDaLicao(13))

    const perguntas = screen.getByRole('region', { name: 'Perguntas' })
    const [primeiro, segundo] = screen.getAllByRole('complementary')
    expect(primeiro.compareDocumentPosition(perguntas) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(perguntas.compareDocumentPosition(segundo) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(
      screen.getByRole('textbox', { name: 'Qual o fim último desta verdadeira devoção?' }),
    ).toHaveAttribute('rows', '2')
    expect(within(perguntas).getAllByRole('textbox')).toHaveLength(3)
  })

  it('poe as Perguntas da licao 15 depois do unico quadro Medite e antes da Oracao', () => {
    abrir(rotaDaLicao(15))

    const perguntas = screen.getByRole('region', { name: 'Perguntas' })
    const medite = screen.getByRole('complementary', { name: 'Medite' })
    const oracao = screen.getByRole('heading', { level: 2, name: 'Oração' })
    expect(medite.compareDocumentPosition(perguntas) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(perguntas.compareDocumentPosition(oracao) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(within(perguntas).getAllByRole('textbox')).toHaveLength(5)
  })

  it.each([27, 30])(
    'a licao %i termina nas Perguntas, depois do segundo Medite, sem a Oracao e sem o Diario espiritual',
    (numero) => {
      abrir(rotaDaLicao(numero))

      const perguntas = screen.getByRole('region', { name: 'Perguntas' })
      const [, segundo] = screen.getAllByRole('complementary')
      expect(segundo.compareDocumentPosition(perguntas) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
      expect(within(perguntas).getAllByRole('textbox')).toHaveLength(4)
      expect(screen.queryByRole('heading', { name: 'Oração' })).not.toBeInTheDocument()
      expect(screen.queryByRole('region', { name: 'Diário espiritual' })).not.toBeInTheDocument()
      expect(screen.getByRole('link', { name: /Próxima lição/ })).toHaveAttribute('href', rotaDaLicao(numero + 1))
    },
  )

  it('a licao sem Perguntas na apostila fica sem a secao', () => {
    abrir(rotaDaLicao(14))

    expect(screen.queryByRole('region', { name: 'Perguntas' })).not.toBeInTheDocument()
  })

  it('a licao sem o quadro Medite na apostila fica sem ele', () => {
    abrir(rotaDaLicao(8))

    expect(screen.getByText('Lição 8 de 34')).toBeInTheDocument()
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Oração' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Diário espiritual' })).toBeInTheDocument()
  })

  it('troca de licao pela caixa e pelo link da proxima', () => {
    abrir(rotaDaLicao(1))

    fireEvent.change(screen.getByRole('combobox', { name: 'Escolher a lição' }), { target: { value: '3' } })
    expect(screen.getByRole('heading', { level: 1, name: 'Princípios da verdadeira devoção' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: /Lição anterior/ }))
    expect(screen.getByRole('heading', { level: 1, name: 'Necessidade da verdadeira devoção' })).toBeInTheDocument()
  })

  it('deixa ir para qualquer licao, mesmo sem o texto, pela caixa e pela proxima', () => {
    abrir(rotaDaLicao(3))

    expect(screen.getByRole('option', { name: 'Lição 4 · Santo Rosário' })).toBeEnabled()
    expect(screen.getByRole('link', { name: /Próxima lição/ })).toHaveAttribute('href', rotaDaLicao(4))

    fireEvent.click(screen.getByRole('link', { name: /Próxima lição/ }))
    expect(screen.getByRole('heading', { level: 1, name: 'Santo Rosário' })).toBeInTheDocument()
  })

  it('guarda o que a pessoa escreveu, separado por licao', () => {
    abrir(rotaDaLicao(1))
    const campo = screen.getByRole('textbox')

    fireEvent.change(campo, { target: { value: 'Senti paz.' } })
    expect(localStorage.getItem(chaveDaAnotacao(1))).toBe('Senti paz.')

    fireEvent.click(screen.getByRole('link', { name: /Próxima lição/ }))
    expect(screen.getByRole('textbox')).toHaveValue('')

    fireEvent.click(screen.getByRole('link', { name: /Lição anterior/ }))
    expect(screen.getByRole('textbox')).toHaveValue('Senti paz.')
  })

  it('licao sem o texto tem so o titulo, o subtitulo, o quadro Medite, o quadro Oracao e o Diario espiritual', () => {
    abrir(rotaDaLicao(15))

    expect(
      screen.getByRole('heading', { level: 1, name: 'Verdades fundamentais — Capítulo V' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Temos necessidade de um mediador junto ao Mediador mesmo que é Jesus Cristo'),
    ).toBeInTheDocument()
    expect(document.title).toBe('Lição 15: Verdades fundamentais — Capítulo V · Consagra-te')
    expect(screen.getAllByRole('complementary').map((quadro) => quadro.getAttribute('aria-label'))).toEqual([
      'Medite',
    ])
    // O quadro Oracao aparece em toda licao, mesmo sem o texto: com a oracao padrao ate chegar a dela.
    expect(screen.getByRole('region', { name: 'Vinde, Espírito Santo' })).toHaveTextContent(/^Oração/)
    expect(screen.getByRole('heading', { level: 2, name: 'Oração' })).toBeInTheDocument()

    fireEvent.change(screen.getByRole('textbox', { name: /Escreva um pequeno relato/ }), {
      target: { value: 'Li na apostila.' },
    })
    expect(localStorage.getItem(chaveDaAnotacao(15))).toBe('Li na apostila.')
  })

  it('numero fora das 34 licoes e pagina nao encontrada', () => {
    abrir('/licoes/35')

    expect(screen.getByRole('heading', { level: 1, name: 'Página não encontrada.' })).toBeInTheDocument()
  })
})
