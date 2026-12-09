import type { LucideIcon } from 'lucide-react'
import { BookOpen, Flame, Heart, Sparkles } from 'lucide-react'
import { ROTA_LICOES, ROTA_ORACOES } from '../../../rotas'
import { TOTAL_LICOES } from '../../licoes/licoesDados'
import { ORACOES } from '../../oracoes/oracoesDados'

// Cores dos cartoes, so na paleta do site (classes .cor-* do CSS global).
export type CorCartao = 'cinza' | 'branco' | 'vermelho'

export type PassoCaminho = {
  titulo: string
  texto: string
  cor: CorCartao
  Icone: LucideIcon
}

// Os tres passos da consagracao, na secao "O caminho", do cinza ao vermelho (o ponto alto).
export const PASSOS_CAMINHO: PassoCaminho[] = [
  {
    titulo: 'Ler',
    texto: 'Cada lição da apostila traz um tema para meditar. Uma de cada vez, sem pressa.',
    cor: 'cinza',
    Icone: BookOpen,
  },
  {
    titulo: 'Rezar',
    texto: 'As orações acompanham cada dia do caminho e ficam sempre à mão, no celular.',
    cor: 'branco',
    Icone: Flame,
  },
  {
    titulo: 'Consagrar-se',
    texto: 'No fim da preparação, o ato de consagração: a entrega de tudo nas mãos de Maria.',
    cor: 'vermelho',
    Icone: Heart,
  },
]

export type ConteudoSite = {
  titulo: string
  texto: string
  cor: CorCartao
  // O numero grande do cartao (ex.: 34 licoes); sem ele, o cartao mostra o icone.
  numero?: number
  Icone: LucideIcon
  // Sem destino: parte que ainda nao esta no site, mostrada como "Em breve" (sem link).
  destino?: string
  // Etiqueta do cartao (ex.: "Chegando aos poucos").
  etiqueta?: string
}

// O que o site reune, na secao "No site". Os numeros vem dos proprios dados.
export const CONTEUDOS_SITE: ConteudoSite[] = [
  {
    titulo: 'Lições',
    texto: 'O caminho inteiro da consagração, na ordem da apostila.',
    cor: 'branco',
    numero: TOTAL_LICOES,
    Icone: BookOpen,
    destino: ROTA_LICOES,
    etiqueta: 'Chegando aos poucos',
  },
  {
    titulo: 'Orações',
    texto: 'Do Sinal da Cruz à consagração de cada dia, prontas para rezar.',
    cor: 'vermelho',
    numero: ORACOES.length,
    Icone: Flame,
    destino: ROTA_ORACOES,
  },
  {
    titulo: 'Curiosidades',
    texto: 'Histórias e detalhes sobre Nossa Senhora e a consagração.',
    cor: 'cinza',
    Icone: Sparkles,
    etiqueta: 'Em breve',
  },
]

// A frase de Nossa Senhora na faixa do meio da pagina.
export const CITACAO = {
  frase: 'Fazei tudo o que ele vos disser.',
  fonte: 'Maria, nas bodas de Caná · João 2,5',
}
