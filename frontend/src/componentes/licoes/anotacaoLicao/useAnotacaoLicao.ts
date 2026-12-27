import useTextoGuardado from '../textoGuardado'

// Chave no navegador da anotacao (o Diario espiritual) de cada licao.
export function chaveDaAnotacao(numero: number): string {
  return `consagra-te:anotacao:${numero}`
}

// O Diario espiritual da licao, guardado so neste navegador.
function useAnotacaoLicao(numero: number): [string, (texto: string) => void] {
  return useTextoGuardado(chaveDaAnotacao(numero))
}

export default useAnotacaoLicao
