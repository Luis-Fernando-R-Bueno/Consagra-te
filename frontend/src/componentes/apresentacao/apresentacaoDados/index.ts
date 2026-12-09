import type { LucideIcon } from 'lucide-react'
import { BookOpen, Flame, Sprout } from 'lucide-react'
import { ROTA_LICOES, ROTA_ORACOES } from '../../../rotas'
import { TOTAL_LICOES } from '../../licoes/licoesDados'
import { ORACOES } from '../../oracoes/oracoesDados'

export type PassoCaminho = {
  titulo: string
  texto: string
  Icone: LucideIcon
}

// Os tres passos da preparacao, na secao "O caminho". Os textos tem o mesmo tamanho (tres linhas
// no computador), para ficarem alinhados nos cartoes lado a lado.
export const PASSOS_CAMINHO: PassoCaminho[] = [
  {
    titulo: 'Ler',
    texto: 'Uma lição por dia, lida com calma e sem pressa. Cada uma traz um passo do caminho de São Luís de Montfort.',
    Icone: BookOpen,
  },
  {
    titulo: 'Meditar',
    texto: 'Depois da leitura, um tempo de silêncio para guardar no coração o que tocou você e escrever o que sentiu.',
    Icone: Sprout,
  },
  {
    titulo: 'Rezar',
    texto: 'Cada lição termina com uma oração, e as orações de todo dia ficam sempre à mão, no celular, para rezar.',
    Icone: Flame,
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
    texto: 'O caminho inteiro da consagração, uma lição de cada vez.',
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
