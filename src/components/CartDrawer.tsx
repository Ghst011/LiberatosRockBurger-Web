import { cartaHref } from '../lib/route'
import { AnimatePresence, motion } from 'motion/react'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { money } from '../data/menu'
import { lockScroll } from '../lib/scroll'
import { cn } from '../lib/cn'
import { buildOrderMessage, whatsappUrl } from '../lib/whatsapp'
import type { OrderMode } from '../lib/whatsapp'
import { selectTotal, useCart } from '../store/cart'
import { WhatsAppIcon } from './icons'

const modes: OrderMode[] = ['En el local', 'Para llevar']

export function CartDrawer() {
  const isOpen = useCart((s) => s.isOpen)
  const lines = useCart((s) => s.lines)
  const total = useCart(selectTotal)
  const { setOpen, inc, dec, remove, clear } = useCart.getState()
  const [name, setName] = useState('')
  const [mode, setMode] = useState<OrderMode>('En el local')
  const [note, setNote] = useState('')
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    document.body.style.overflow = 'hidden'
    lockScroll(true)
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, setOpen])

  const message = buildOrderMessage(lines, { name, mode, note })

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[80] bg-ink/70 backdrop-blur-sm"
          />
          <motion.aside
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label="Tu pedido"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="fixed inset-y-0 right-0 z-[90] flex w-full max-w-md flex-col border-l border-line bg-coal shadow-2xl"
          >
            <header className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="font-display text-2xl uppercase">Tu pedido</h2>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar pedido"
                className="grid size-10 place-items-center rounded-full border border-line hover:border-mostaza hover:text-mostaza"
              >
                <X className="size-5" />
              </button>
            </header>

            {lines.length === 0 ? (
              <div className="grid flex-1 place-items-center px-8 text-center">
                <div>
                  <ShoppingBag className="mx-auto size-12 text-line" />
                  <p className="mt-4 font-display text-xl uppercase">Aún no hay nada</p>
                  <p className="mt-2 text-bone">Agrega platos desde la carta con el botón +.</p>
                  <a
                    href={cartaHref()}
                    onClick={() => setOpen(false)}
                    className="mt-6 inline-flex rounded-full bg-rojo px-6 py-3 font-semibold"
                  >
                    Ir a la carta
                  </a>
                </div>
              </div>
            ) : (
              <>
                <ul data-lenis-prevent className="flex-1 space-y-3 overflow-y-auto px-6 py-5">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => (
                      <motion.li
                        key={l.key}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 30, height: 0, marginTop: 0 }}
                        transition={{ duration: 0.25 }}
                        className="rounded-2xl border border-line bg-ink p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-semibold">{l.name}</p>
                            {l.variant && <p className="text-sm text-bone">{l.variant}</p>}
                          </div>
                          <button
                            type="button"
                            onClick={() => remove(l.key)}
                            aria-label={`Quitar ${l.name}`}
                            className="text-bone transition-colors hover:text-rojo"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center gap-1 rounded-full border border-line">
                            <button
                              type="button"
                              onClick={() => dec(l.key)}
                              aria-label={`Menos ${l.name}`}
                              className="grid size-9 place-items-center rounded-full hover:bg-smoke"
                            >
                              <Minus className="size-4" />
                            </button>
                            <span className="min-w-6 text-center font-semibold tabular-nums" aria-live="polite">
                              {l.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => inc(l.key)}
                              aria-label={`Más ${l.name}`}
                              className="grid size-9 place-items-center rounded-full hover:bg-smoke"
                            >
                              <Plus className="size-4" />
                            </button>
                          </div>
                          <p className="font-display text-lg tabular-nums">{money(l.qty * l.price)}</p>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <div className="space-y-4 border-t border-line px-6 py-5">
                  <label className="block">
                    <span className="text-sm text-bone">Tu nombre (opcional)</span>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="given-name"
                      className="mt-1 w-full rounded-xl border border-line bg-ink px-4 py-3 focus:border-mostaza focus:outline-none"
                    />
                  </label>
                  <fieldset>
                    <legend className="text-sm text-bone">Modalidad</legend>
                    <div className="mt-1 grid grid-cols-2 gap-2">
                      {modes.map((m) => (
                        <button
                          key={m}
                          type="button"
                          aria-pressed={mode === m}
                          onClick={() => setMode(m)}
                          className={cn(
                            'rounded-xl border px-3 py-3 text-sm font-semibold transition-colors',
                            mode === m
                              ? 'border-rojo bg-rojo/15 text-cream'
                              : 'border-line text-bone hover:border-bone',
                          )}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <label className="block">
                    <span className="text-sm text-bone">Nota (sabores, sin cebolla, etc.)</span>
                    <textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      rows={2}
                      className="mt-1 w-full resize-none rounded-xl border border-line bg-ink px-4 py-3 focus:border-mostaza focus:outline-none"
                    />
                  </label>

                  <div className="flex items-center justify-between">
                    <span className="text-bone">Total</span>
                    <span className="font-display text-3xl tabular-nums">{money(total)}</span>
                  </div>

                  <a
                    href={whatsappUrl(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full bg-menta px-6 py-4 text-lg font-bold text-ink transition hover:brightness-110"
                  >
                    <WhatsAppIcon className="size-5" />
                    Enviar pedido por WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={clear}
                    className="w-full text-center text-sm text-bone underline-offset-4 hover:text-rojo hover:underline"
                  >
                    Vaciar pedido
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
