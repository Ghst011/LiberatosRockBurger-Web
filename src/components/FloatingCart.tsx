import { AnimatePresence, motion } from 'motion/react'
import { ShoppingBag } from 'lucide-react'
import { money } from '../data/menu'
import { selectCount, selectTotal, useCart } from '../store/cart'

/** Botón flotante con el resumen del pedido; "salta" cada vez que agregas algo. */
export function FloatingCart() {
  const count = useCart(selectCount)
  const total = useCart(selectTotal)
  const lastAdded = useCart((s) => s.lastAdded)
  const isOpen = useCart((s) => s.isOpen)
  const setOpen = useCart((s) => s.setOpen)

  return (
    <AnimatePresence>
      {count > 0 && !isOpen && (
        <motion.button
          key="floating-cart"
          type="button"
          onClick={() => setOpen(true)}
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 26 }}
          className="fixed bottom-5 left-1/2 z-[55] -translate-x-1/2"
          aria-label={`Ver pedido: ${count} productos, ${money(total)}`}
        >
          <motion.span
            key={lastAdded}
            initial={{ scale: 1 }}
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 0.35 }}
            className="flex items-center gap-3 rounded-full bg-rojo py-3 pl-5 pr-6 font-semibold shadow-[0_18px_50px_-10px_rgba(226,38,47,0.9)]"
          >
            <span className="relative">
              <ShoppingBag className="size-5" />
              <span className="absolute -right-2 -top-2 grid min-w-4 place-items-center rounded-full bg-cream px-1 text-[10px] font-bold text-rojo">
                {count}
              </span>
            </span>
            Ver pedido · {money(total)}
          </motion.span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
