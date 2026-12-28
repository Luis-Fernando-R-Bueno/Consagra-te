import type { LucideIcon } from 'lucide-react'
import { Mail } from 'lucide-react'
import IconeInstagram from '../iconeInstagram'

export type Contato = {
  rotulo: string
  // Nome do canal, usado em title e no nome acessivel ("Instagram: luisnanddo").
  titulo: string
  destino: string
  Icone: LucideIcon
  // Abre em outra aba (redes sociais); o e-mail abre o programa de e-mail.
  externo?: boolean
}

// E-mail do projeto.
export const EMAIL_CONTATO = '77luisnando@gmail.com'

// A pagina do codigo do site no GitHub, no botao do fim do rodape.
export const REPOSITORIO_DO_PROJETO = 'https://github.com/Luis-Fernando-R-Bueno/Consagra-te'

// O perfil do autor no GitHub, no botao do cartao do autor em Sobre.
export const USUARIO_GITHUB = 'Luis-Fernando-R-Bueno'
export const PERFIL_GITHUB = `https://github.com/${USUARIO_GITHUB}`

// Contatos do projeto. Usados pelo rodape e pelo cartao do autor em Sobre.
export const CONTATOS: Contato[] = [
  {
    rotulo: 'luisnanddo',
    titulo: 'Instagram',
    destino: 'https://instagram.com/luisnanddo',
    Icone: IconeInstagram,
    externo: true,
  },
  {
    rotulo: EMAIL_CONTATO,
    titulo: 'E-mail',
    destino: `mailto:${EMAIL_CONTATO}`,
    Icone: Mail,
  },
]
