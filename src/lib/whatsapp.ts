import { business } from '../data/business'
import { money } from '../data/menu'
import type { CartLine } from '../store/cart'

export type OrderMode = 'En el local' | 'Para llevar'

export function buildOrderMessage(lines: CartLine[], opts: { name: string; mode: OrderMode; note: string }) {
  const total = lines.reduce((n, l) => n + l.qty * l.price, 0)
  const items = lines
    .map((l) => `• ${l.qty} x ${l.name}${l.variant ? ` (${l.variant})` : ''} — ${money(l.qty * l.price)}`)
    .join('\n')
  const extra = [
    opts.name.trim() && `Nombre: ${opts.name.trim()}`,
    `Modalidad: ${opts.mode}`,
    opts.note.trim() && `Nota: ${opts.note.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')
  return `Hola Liberatos, quisiera hacer este pedido:\n\n${items}\n\nTotal: ${money(total)}\n${extra}`
}

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${business.whatsapp}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const greetingUrl = () =>
  whatsappUrl('Hola Liberatos, quisiera hacer una consulta.')
