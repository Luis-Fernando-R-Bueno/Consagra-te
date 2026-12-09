import { createLucideIcon } from 'lucide-react'

// Icone do Instagram, desenhado aqui (o mesmo do Divulga): a biblioteca de icones (lucide-react)
// tirou os icones de marcas na versao 1. E o desenho do Instagram numa cor so (a camera: o quadrado
// de cantos redondos, a lente e o flash), com o mesmo traco dos outros icones, e funciona como eles
// (size, strokeWidth, cor do texto).
const IconeInstagram = createLucideIcon('instagram', [
  ['rect', { width: '20', height: '20', x: '2', y: '2', rx: '5', ry: '5' }],
  ['circle', { cx: '12', cy: '12', r: '4' }],
  ['line', { x1: '17.5', x2: '17.51', y1: '6.5', y2: '6.5' }],
])

export default IconeInstagram
