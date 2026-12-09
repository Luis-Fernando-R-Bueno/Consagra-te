import type { LucideIcon } from 'lucide-react'
import { BookOpen, Flame, Heart } from 'lucide-react'
import { ROTA_LICOES, ROTA_ORACOES } from '../../../rotas'
import { TOTAL_LICOES } from '../../licoes/licoesDados'
import { ORACOES } from '../../oracoes/oracoesDados'

export type PassoCaminho = {
  titulo: string
  texto: string
  Icone: LucideIcon
}

// Os tres passos da consagracao, na secao "O caminho".
export const PASSOS_CAMINHO: PassoCaminho[] = [
  {
    titulo: 'Ler',
    texto: 'Cada lição da apostila traz um tema para meditar. Uma de cada vez, sem pressa.',
    Icone: BookOpen,
  },
  {
    titulo: 'Rezar',
    texto: 'As orações acompanham cada dia do caminho e ficam sempre à mão, no celular.',
    Icone: Flame,
  },
  {
    titulo: 'Consagrar-se',
    texto: 'No fim da preparação, o ato de consagração: a entrega de tudo nas mãos de Maria.',
    Icone: Heart,
  },
]

export type ConteudoSite = {
  titulo: string
  texto: string
  // O numero grande do cartao (ex.: 34 licoes).
  numero: number
  // A tela a que o cartao leva.
  destino: string
}

// O que o site reune, na secao "No site": as licoes e as oracoes. Os numeros vem dos proprios dados.
export const CONTEUDOS_SITE: ConteudoSite[] = [
  {
    titulo: 'Lições',
    texto: 'O caminho inteiro da consagração, na ordem da apostila.',
    numero: TOTAL_LICOES,
    destino: ROTA_LICOES,
  },
  {
    titulo: 'Orações',
    texto: 'Do Sinal da Cruz à consagração de cada dia, prontas para rezar.',
    numero: ORACOES.length,
    destino: ROTA_ORACOES,
  },
]

// A frase de Nossa Senhora na faixa do meio da pagina.
export const CITACAO = {
  frase: 'Fazei tudo o que ele vos disser.',
  fonte: 'Maria, nas bodas de Caná · João 2,5',
}
