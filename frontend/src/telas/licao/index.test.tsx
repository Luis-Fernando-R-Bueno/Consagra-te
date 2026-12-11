// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { chaveDaAnotacao } from '../../componentes/licoes/anotacaoLicao/useAnotacaoLicao'
import { ROTA_LICAO, rotaDaLicao } from '../../rotas'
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
    // No topo, so o titulo (e o subtitulo, quando ha): o aviso dos exemplos fica na tela Licoes.
    expect(screen.queryByText(/Texto de exemplo/)).not.toBeInTheDocument()
    expect(screen.getByText('Lição 1 de 34')).toBeInTheDocument()
    // O quadro Medite, igual em todas as licoes (o conteudo dele e testado no QuadroMedite).
    expect(screen.getByRole('complementary', { name: 'Medite' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Vinde, Espírito Santo' })).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: /o que esta lição tocou em você/ })).toHaveAttribute('rows', '5')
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

  it('licao sem o texto tem so o titulo, o subtitulo, o quadro Medite e o espaco para escrever', () => {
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
    expect(screen.queryByText('Oração da lição')).not.toBeInTheDocument()

    fireEvent.change(screen.getByRole('textbox', { name: /o que esta lição tocou em você/ }), {
      target: { value: 'Li na apostila.' },
    })
    expect(localStorage.getItem(chaveDaAnotacao(15))).toBe('Li na apostila.')
  })

  it('numero fora das 34 licoes e pagina nao encontrada', () => {
    abrir('/licoes/35')

    expect(screen.getByRole('heading', { level: 1, name: 'Página não encontrada.' })).toBeInTheDocument()
  })
})
