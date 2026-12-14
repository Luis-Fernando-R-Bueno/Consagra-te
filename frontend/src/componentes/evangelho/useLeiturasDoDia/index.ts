import { useCallback, useEffect, useState } from 'react'
import { dataDeHoje } from '../../compartilhado/dataDeHoje'
import { chaveDaData, enderecoDasLeituras, extrairLeituras, type LeiturasDoDia } from '../leiturasDados'

export type SituacaoLeituras =
  | { situacao: 'carregando' }
  | { situacao: 'pronto'; leituras: LeiturasDoDia }
  | { situacao: 'erro' }

// Quanto esperar a API: ela fica num servidor que dorme quando ninguem usa e pode demorar a acordar.
export const TEMPO_MAXIMO_MS = 15000

// As leituras de cada dia ja buscadas, para nao buscar de novo ao voltar para a tela.
const jaBuscadas = new Map<string, LeiturasDoDia>()

export function esquecerLeiturasBuscadas() {
  jaBuscadas.clear()
}

async function buscarLeituras(endereco: string, sinal: AbortSignal): Promise<LeiturasDoDia> {
  const resposta = await fetch(endereco, { signal: sinal, headers: { Accept: 'application/json' } })
  if (!resposta.ok) {
    throw new Error(`A API respondeu ${resposta.status}`)
  }
  const leituras = extrairLeituras(await resposta.json())
  if (!leituras) {
    throw new Error('A resposta da API não tem o Evangelho')
  }
  return leituras
}

function estadoInicial(): SituacaoLeituras {
  const guardadas = jaBuscadas.get(chaveDaData(dataDeHoje()))
  return guardadas ? { situacao: 'pronto', leituras: guardadas } : { situacao: 'carregando' }
}

// Busca as leituras do dia ao abrir a tela; a busca so acontece no navegador (useEffect). No HTML
// gerado no build e ao abrir o site a tela comeca carregando (nada foi buscado ainda), e o React
// assume a pagina sem diferencas; ao voltar para a tela, ja comeca com as leituras buscadas. Se
// falhar, a tela pode tentar de novo.
function useLeiturasDoDia() {
  const [estado, setEstado] = useState<SituacaoLeituras>(estadoInicial)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    const hoje = dataDeHoje()
    const chave = chaveDaData(hoje)
    if (jaBuscadas.has(chave)) {
      return
    }

    const controle = new AbortController()
    let esgotado = false
    const relogio = setTimeout(() => {
      esgotado = true
      controle.abort()
    }, TEMPO_MAXIMO_MS)

    buscarLeituras(enderecoDasLeituras(hoje), controle.signal)
      .then((leituras) => {
        jaBuscadas.set(chave, leituras)
        setEstado({ situacao: 'pronto', leituras })
      })
      .catch(() => {
        // Ao sair da tela a busca e cancelada e nada muda; so o tempo esgotado e um erro.
        if (!controle.signal.aborted || esgotado) {
          setEstado({ situacao: 'erro' })
        }
      })
      .finally(() => clearTimeout(relogio))

    return () => {
      clearTimeout(relogio)
      controle.abort()
    }
  }, [tentativa])

  const tentarDeNovo = useCallback(() => {
    setEstado({ situacao: 'carregando' })
    setTentativa((atual) => atual + 1)
  }, [])

  return { ...estado, tentarDeNovo }
}

export default useLeiturasDoDia
