import { useState } from 'react'

// Quais oracoes estao abertas. Comecam todas fechadas, menos a da ancora do endereco (ex.: a
// Ave-Maria em /oracoes#ave-maria), quando ha uma. Varias podem ficar abertas ao mesmo tempo. Para
// uma ancora nova abrir a oracao dela, a tela recria a lista a cada ancora (key).
function useOracoesAbertas(idInicial?: string) {
  const [abertas, setAbertas] = useState<ReadonlySet<string>>(() => new Set(idInicial ? [idInicial] : []))

  function alternar(id: string) {
    setAbertas((atuais) => {
      const novas = new Set(atuais)

      if (novas.has(id)) {
        novas.delete(id)
      } else {
        novas.add(id)
      }

      return novas
    })
  }

  return { estaAberta: (id: string) => abertas.has(id), alternar }
}

export default useOracoesAbertas
