import { AnimatePresence, motion } from 'motion/react'
import { Check, Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { money } from '../data/menu'
import type { MenuItem, PriceOption } from '../data/menu'
import { cn } from '../lib/cn'
import { useCart } from '../store/cart'

export function AddButton({ item, option }: { item: MenuItem; option: PriceOption }) {
  const add = useCart((s) => s.add)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!done) return
    const id = window.setTimeout(() => setDone(false), 1100)
    return () => window.clearTimeout(id)
  }, [done])

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.92 }}
      onClick={() => {
        add({
          key: `${item.id}:${option.label ?? ''}`,
          name: item.name,
          variant: option.label,
          price: option.price,
        })
        setDone(true)
      }}
      aria-label={`Agregar ${item.name}${option.label ? ` ${option.label}` : ''} por ${money(option.price)}`}
      className={cn(
        'inline-flex items-center gap-2 rounded-full border py-1.5 pl-4 pr-1.5 text-sm font-semibold transition-colors',
        done
          ? 'border-menta bg-menta text-ink'
          : 'border-line bg-ink text-cream hover:border-mostaza hover:text-mostaza',
      )}
    >
      <span>
        {option.label && <span className="mr-1.5 font-normal opacity-80">{option.label}</span>}
        {money(option.price)}
      </span>
      <span
        className={cn(
          'grid size-7 place-items-center rounded-full',
          done ? 'bg-ink/15' : 'bg-rojo text-cream',
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={done ? 'ok' : 'plus'}
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0 }}
            transition={{ duration: 0.18 }}
          >
            {done ? <Check className="size-4" /> : <Plus className="size-4" />}
          </motion.span>
        </AnimatePresence>
      </span>
    </motion.button>
  )
}
