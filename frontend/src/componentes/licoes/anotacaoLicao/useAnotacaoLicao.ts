import { useState } from 'react'

// Chave no navegador da anotacao de cada licao.
export function chaveDaAnotacao(numero: number): string {
  return `consagra-te:anotacao:${numero}`
}

// O que a pessoa escreveu na licao, guardado so neste navegador (localStorage): o site nao tem conta
// nem servidor. Se o navegador bloquear o armazenamento (ex.: modo privado), o texto vale so
// enquanto a tela estiver aberta.
function useAnotacaoLicao(numero: number): [string, (texto: string) => void] {
  const chave = chaveDaAnotacao(numero)
  const [texto, setTexto] = useState(() => {
    try {
      return localStorage.getItem(chave) ?? ''
    } catch {
      return ''
    }
  })

  function guardar(novo: string) {
    setTexto(novo)
    try {
      if (novo.trim()) {
        localStorage.setItem(chave, novo)
      } else {
        localStorage.removeItem(chave)
      }
    } catch {
      // Sem armazenamento: o texto fica so na tela.
    }
  }

  return [texto, guardar]
}

export default useAnotacaoLicao
