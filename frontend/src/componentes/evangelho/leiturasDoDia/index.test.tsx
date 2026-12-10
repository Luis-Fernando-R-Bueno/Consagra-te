// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { esquecerLeiturasBuscadas } from '../useLeiturasDoDia'
import LeiturasDoDia from '.'

const PRIMEIRA = {
  referencia: 'Is 41,13-20',
  titulo: 'Leitura do livro do profeta Isaías',
  texto: '13Eu sou o Senhor, teu Deus.\n14Não tenhas medo, Jacó.',
}
const SALMO = {
  referencia: 'Sl 144(145)',
  refrao: 'Misericórdia e piedade é o Senhor!',
  texto: '– Ó meu Deus, quero exaltar-vos.\n– Que vossas obras, ó Senhor, vos glorifiquem.',
}
const SEGUNDA = {
  referencia: '1Ts 5,16-24',
  titulo: 'Leitura da primeira carta de São Paulo aos Tessalonicenses',
  texto: 'Irmãos, 16estai sempre alegres!',
}
const EVANGELHO = {
  referencia: 'Mt 11,11-15',
  titulo: 'Proclamação do evangelho de Jesus Cristo segundo Mateus',
  texto: 'Naquele tempo, disse Jesus à multidão: 11“Em verdade eu vos digo. 15Quem tem ouvidos ouça”.',
}

function resposta(leituras: Record<string, unknown>) {
  return { data: '10/12/2026', liturgia: '5ª feira da 2ª Semana do Advento', cor: 'Roxo', leituras }
}

function respostaDaApi(corpo: unknown, status = 200): Response {
  return new Response(JSON.stringify(corpo), { status, headers: { 'Content-Type': 'application/json' } })
}

afterEach(() => {
  esquecerLeiturasBuscadas()
  vi.unstubAllGlobals()
})

describe('LeiturasDoDia', () => {
  it('avisa que esta buscando e depois mostra o dia, a primeira leitura, o salmo e o Evangelho, com a fonte', async () => {
    const buscar = vi
      .fn()
      .mockResolvedValue(
        respostaDaApi(resposta({ primeiraLeitura: [PRIMEIRA], salmo: [SALMO], segundaLeitura: [], evangelho: [EVANGELHO] })),
      )
    vi.stubGlobal('fetch', buscar)

    render(<LeiturasDoDia />)

    expect(screen.getByRole('status')).toHaveTextContent('Buscando as leituras de hoje')
    expect(await screen.findByRole('heading', { name: 'Evangelho · Mt 11,11-15' })).toBeInTheDocument()
    expect(screen.getByText('10 de dezembro de 2026 · 5ª feira da 2ª Semana do Advento')).toBeInTheDocument()
    expect(screen.getAllByRole('heading').map(({ textContent }) => textContent)).toEqual([
      'Primeira leitura · Is 41,13-20',
      'Salmo responsorial · Sl 144(145)',
      'Evangelho · Mt 11,11-15',
    ])
    expect(screen.getByText(/Misericórdia e piedade é o Senhor!/)).toHaveTextContent('R. Misericórdia e piedade é o Senhor!')
    expect(screen.getByText('Ó meu Deus, quero exaltar-vos.')).toBeInTheDocument()
    expect(screen.getByText('Proclamação do evangelho de Jesus Cristo segundo Mateus')).toBeInTheDocument()
    expect(screen.getByText('Palavra do Senhor.')).toBeInTheDocument()
    expect(screen.getByText('Palavra da Salvação.')).toBeInTheDocument()
    expect(screen.getByText('15', { selector: 'sup' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Liturgia Diária da CNBB' })).toHaveAttribute('target', '_blank')
    expect(buscar).toHaveBeenCalledWith(
      expect.stringMatching(/^https:\/\/liturgia\.up\.railway\.app\/v2\/\?dia=/),
      expect.anything(),
    )
  })

  it('no domingo, mostra a segunda leitura entre o salmo e o Evangelho', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(
          respostaDaApi(
            resposta({ primeiraLeitura: [PRIMEIRA], salmo: [SALMO], segundaLeitura: [SEGUNDA], evangelho: [EVANGELHO] }),
          ),
        ),
    )

    render(<LeiturasDoDia />)

    await screen.findByRole('heading', { name: 'Evangelho · Mt 11,11-15' })
    expect(screen.getAllByRole('heading').map(({ textContent }) => textContent)).toEqual([
      'Primeira leitura · Is 41,13-20',
      'Salmo responsorial · Sl 144(145)',
      'Segunda leitura · 1Ts 5,16-24',
      'Evangelho · Mt 11,11-15',
    ])
    expect(screen.getAllByText('Palavra do Senhor.')).toHaveLength(2)
  })

  it('sem resposta da API, avisa, aponta a CNBB e tenta de novo', async () => {
    const buscar = vi
      .fn()
      .mockResolvedValueOnce(respostaDaApi({ erro: 'fora do ar' }, 503))
      .mockResolvedValueOnce(respostaDaApi(resposta({ evangelho: [EVANGELHO] })))
    vi.stubGlobal('fetch', buscar)

    render(<LeiturasDoDia />)

    expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível trazer as leituras de hoje agora.')
    expect(screen.getByRole('link', { name: 'Liturgia Diária da CNBB' })).toHaveAttribute(
      'href',
      'https://www.cnbb.org.br/liturgia-diaria/',
    )

    await userEvent.click(screen.getByRole('button', { name: 'Tentar de novo' }))

    expect(await screen.findByRole('heading', { name: 'Evangelho · Mt 11,11-15' })).toBeInTheDocument()
    expect(buscar).toHaveBeenCalledTimes(2)
  })

  it('mostra o aviso se a resposta nao tiver o Evangelho', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respostaDaApi(resposta({ primeiraLeitura: [PRIMEIRA] }))))

    render(<LeiturasDoDia />)

    expect(await screen.findByRole('alert')).toBeInTheDocument()
  })

  it('ao voltar para a tela, mostra as leituras ja buscadas sem buscar de novo', async () => {
    const buscar = vi.fn().mockResolvedValue(respostaDaApi(resposta({ evangelho: [EVANGELHO] })))
    vi.stubGlobal('fetch', buscar)

    const { unmount } = render(<LeiturasDoDia />)
    await screen.findByRole('heading', { name: 'Evangelho · Mt 11,11-15' })
    unmount()
    render(<LeiturasDoDia />)

    expect(await screen.findByRole('heading', { name: 'Evangelho · Mt 11,11-15' })).toBeInTheDocument()
    expect(buscar).toHaveBeenCalledTimes(1)
  })
})
