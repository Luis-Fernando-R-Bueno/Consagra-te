import useTextoGuardado from '../textoGuardado'

// Chave no navegador da resposta a uma pergunta (numerada a partir de 1) de uma licao.
export function chaveDaResposta(licao: number, pergunta: number): string {
  return `consagra-te:pergunta:${licao}:${pergunta}`
}

// A resposta da pessoa a uma pergunta da licao, guardada so neste navegador.
function useRespostaPergunta(licao: number, pergunta: number): [string, (texto: string) => void] {
  return useTextoGuardado(chaveDaResposta(licao, pergunta))
}

export default useRespostaPergunta
