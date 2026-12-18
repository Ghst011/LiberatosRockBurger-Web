import { AnimatePresence, motion } from 'motion/react'
import { Check, Plus, Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { menu, money } from '../data/menu'
import type { MenuItem, PriceOption } from '../data/menu'
import { cn } from '../lib/cn'
import { useCart } from '../store/cart'
import { useUI } from '../store/ui'

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045 } },
}
const card = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const } },
}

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

function ItemCard({ item, category }: { item: MenuItem; category?: string }) {
  const compact = !item.desc && item.options.length === 1
  return (
    <motion.li
      variants={card}
      className={cn(
        'group rounded-2xl border border-line bg-coal/80 p-5 transition-colors hover:border-rojo/60 hover:bg-smoke',
        compact ? 'flex items-center justify-between gap-3' : 'flex flex-col justify-between gap-4',
      )}
    >
      <div className="min-w-0">
        {category && <p className="mb-1 text-xs uppercase tracking-widest text-menta">{category}</p>}
        <div className="flex items-start gap-3">
          <h4 className="font-display text-lg uppercase leading-tight">{item.name}</h4>
          {item.recommended && (
            <span className="mt-0.5 shrink-0 rounded-full bg-rojo px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider">
              Recomendado
            </span>
          )}
        </div>
        {item.desc && <p className="mt-2 text-sm leading-relaxed text-bone">{item.desc}</p>}
      </div>
      <div className={cn('flex flex-wrap gap-2', compact && 'shrink-0')}>
        {item.options.map((o) => (
          <AddButton key={o.label ?? 'unico'} item={item} option={o} />
        ))}
      </div>
    </motion.li>
  )
}

function normalize(s: string) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}

export function MenuSection() {
  const category = useUI((s) => s.category)
  const setCategory = useUI((s) => s.setCategory)
  const [query, setQuery] = useState('')
  const tabsRef = useRef<HTMLDivElement>(null)
  const active = menu.find((c) => c.id === category) ?? menu[0]
  const q = normalize(query.trim())

  // Mantiene visible la pestaña activa dentro de la barra con desplazamiento horizontal.
  // Solo mueve la barra de pestañas, nunca la página (scrollIntoView sí la movía al cargar).
  useEffect(() => {
    const box = tabsRef.current
    const el = box?.querySelector<HTMLElement>(`[data-tab="${active.id}"]`)
    if (!box || !el) return
    box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' })
  }, [active.id])

  const results = useMemo(() => {
    if (!q) return []
    return menu.flatMap((c) =>
      c.sections.flatMap((s) =>
        (s.items ?? [])
          .filter((i) => normalize(`${i.name} ${i.desc ?? ''}`).includes(q))
          .map((item) => ({ item, category: c.label })),
      ),
    )
  }, [q])

  return (
    <section id="lista" className="relative bg-coal/60 pb-24 pt-14 lg:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <label className="relative block w-full lg:max-w-md">
          <span className="sr-only">Buscar en la carta</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-bone" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca un plato: alitas, maracuyá…"
            className="w-full rounded-full border border-line bg-ink py-3.5 pl-12 pr-12 text-base placeholder:text-bone/70 focus:border-mostaza focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Borrar búsqueda"
              className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full hover:bg-smoke"
            >
              <X className="size-4" />
            </button>
          )}
        </label>

        <div className="sticky top-16 z-30 -mx-4 mt-10 border-y border-line/70 bg-ink/85 px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div
            ref={tabsRef}
            role="tablist"
            aria-label="Categorías de la carta"
            className="scrollbar-none relative flex gap-2 overflow-x-auto"
          >
            {menu.map((c) => {
              const selected = !q && c.id === active.id
              return (
                <button
                  key={c.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  data-tab={c.id}
                  onClick={() => {
                    setQuery('')
                    setCategory(c.id)
                  }}
                  className={cn(
                    'relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors',
                    selected ? 'text-cream' : 'text-bone hover:text-cream',
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-rojo"
                    />
                  )}
                  <span className="relative">{c.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-10 min-h-[28rem]">
          <AnimatePresence mode="wait">
            {q ? (
              <motion.div
                key="search"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <p className="mb-6 text-bone">
                  {results.length > 0
                    ? `${results.length} resultado${results.length === 1 ? '' : 's'} para “${query.trim()}”`
                    : `No encontramos “${query.trim()}”. Prueba con otra palabra.`}
                </p>
                <motion.ul variants={list} initial="hidden" animate="show" className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {results.map(({ item, category: cat }) => (
                    <ItemCard key={item.id} item={item} category={cat} />
                  ))}
                </motion.ul>
              </motion.div>
            ) : (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="mb-8 font-marker text-xl text-mostaza">{active.blurb}</p>
                <div className="space-y-12">
                  {active.sections.map((s, idx) => (
                    <div key={s.title ?? idx}>
                      {(s.title || s.note) && (
                        <div className="mb-5">
                          {s.title && (
                            <h3 className="font-display text-2xl uppercase text-cream sm:text-3xl">{s.title}</h3>
                          )}
                          {s.note && <p className="mt-1 max-w-3xl text-bone">{s.note}</p>}
                        </div>
                      )}
                      {s.items && (
                        <motion.ul
                          variants={list}
                          initial="hidden"
                          animate="show"
                          className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
                        >
                          {s.items.map((item) => (
                            <ItemCard key={item.id} item={item} />
                          ))}
                        </motion.ul>
                      )}
                      {s.chips && (
                        <motion.ul variants={list} initial="hidden" animate="show" className="flex flex-wrap gap-2.5">
                          {s.chips.map((c) => (
                            <motion.li
                              key={c}
                              variants={card}
                              className="rounded-full border border-menta/40 bg-menta/10 px-4 py-2 text-sm font-medium text-menta"
                            >
                              {c}
                            </motion.li>
                          ))}
                        </motion.ul>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
