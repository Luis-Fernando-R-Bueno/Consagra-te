export type DataDoDia = {
  dia: number
  mes: number
  ano: number
}

// O dia de hoje no Brasil (horario de Brasilia), e nao no fuso do aparelho: as leituras sao as do dia
// no calendario da CNBB, e os misterios do terco acompanham o mesmo dia.
export function dataDeHoje(agora: Date = new Date()): DataDoDia {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
  }).formatToParts(agora)
  const parte = (tipo: string) => Number(partes.find(({ type }) => type === tipo)?.value)

  return { dia: parte('day'), mes: parte('month'), ano: parte('year') }
}

// De 0 (domingo) a 6 (sabado), como no Date.
export function diaDaSemana({ dia, mes, ano }: DataDoDia): number {
  return new Date(Date.UTC(ano, mes - 1, dia)).getUTCDay()
}
