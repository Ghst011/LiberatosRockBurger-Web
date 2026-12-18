import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { categoryPhotos } from '../data/categoryPhotos'
import { menu } from '../data/menu'
import type { MenuCategory, MenuItem } from '../data/menu'
import { cn } from '../lib/cn'
import { scrollToTarget } from '../lib/scroll'
import { AddButton } from './AddButton'

const ease = [0.16, 1, 0.3, 1] as const

function normalize(s: string) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}

function ItemRow({ item, tag }: { item: MenuItem; tag?: string }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.8, ease }}
      className="group border-b border-line/70 py-5 first:pt-0 last:border-b-0"
    >
      {tag && <p className="mb-1 text-xs uppercase tracking-widest text-menta">{tag}</p>}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h4 className="font-display text-xl uppercase leading-tight transition-colors group-hover:text-mostaza sm:text-2xl">
              {item.name}
            </h4>
            {item.recommended && (
              <span className="rounded-full bg-rojo px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider">
                Recomendado
              </span>
            )}
          </div>
          {item.desc && <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-bone">{item.desc}</p>}
        </div>
        <div className="flex shrink-0 flex-wrap gap-2 sm:max-w-[16rem] sm:justify-end">
          {item.options.map((o) => (
            <AddButton key={o.label ?? 'unico'} item={item} option={o} />
          ))}
        </div>
      </div>
    </motion.li>
  )
}

function Chapter({ cat, index }: { cat: MenuCategory; index: number }) {
  const ref = useRef<HTMLElement>(null)
  const photo = categoryPhotos[cat.id]
  const flip = index % 2 === 1
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.04, 1.12])
  const num = String(index + 1).padStart(2, '0')

  return (
    <section
      ref={ref}
      id={`cat-${cat.id}`}
      data-chapter={cat.id}
      className="relative grid scroll-mt-16 lg:min-h-screen lg:grid-cols-2"
    >
      {/* Foto: queda fija mientras pasan los platos */}
      <div className={cn('relative h-[46vh] lg:h-auto', flip && 'lg:order-2')}>
        <div className="sticky top-0 h-[46vh] overflow-hidden lg:top-0 lg:h-screen">
          <motion.img
            src={photo.image}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
            style={{ y, scale, objectPosition: photo.pos }}
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/10" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-14 pb-14">
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease }}
              className="text-outline block font-display text-7xl leading-none sm:text-8xl lg:text-[9rem]"
            >
              {num}
            </motion.span>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '110%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.95, ease, delay: 0.1 }}
                className="font-display text-4xl uppercase leading-[0.95] sm:text-5xl lg:text-6xl"
              >
                {cat.label}
              </motion.h2>
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.35 }}
              className="mt-3 max-w-sm font-marker text-lg text-mostaza"
            >
              {cat.blurb}
            </motion.p>
          </div>
        </div>
      </div>

      {/* Platos */}
      <div
        className={cn(
          'relative z-10 -mt-8 rounded-t-[2rem] bg-ink px-5 pb-16 pt-10 sm:px-10 lg:mt-0 lg:rounded-none lg:px-14 lg:py-32',
          flip && 'lg:order-1',
        )}
      >
        <div className="mx-auto max-w-xl space-y-14 lg:max-w-none">
          {cat.sections.map((s, idx) => (
            <div key={s.title ?? idx}>
              {(s.title || s.note) && (
                <div className="mb-6">
                  {s.title && <h3 className="font-display text-2xl uppercase text-cream sm:text-3xl">{s.title}</h3>}
                  {s.note && <p className="mt-1 text-bone">{s.note}</p>}
                </div>
              )}
              {s.items && (
                <ul>
                  {s.items.map((item) => (
                    <ItemRow key={item.id} item={item} />
                  ))}
                </ul>
              )}
              {s.chips && (
                <ul className="flex flex-wrap gap-2.5">
                  {s.chips.map((c, i) => (
                    <motion.li
                      key={c}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, ease, delay: i * 0.03 }}
                      className="rounded-full border border-menta/40 bg-menta/10 px-4 py-2 text-sm font-medium text-menta"
                    >
                      {c}
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function StoryMenu({ category }: { category?: string }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(menu[0].id)
  const barRef = useRef<HTMLDivElement>(null)
  const q = normalize(query.trim())

  const results = useMemo(() => {
    if (!q) return []
    return menu.flatMap((c) =>
      c.sections.flatMap((s) =>
        (s.items ?? [])
          .filter((i) => normalize(`${i.name} ${i.desc ?? ''}`).includes(q))
          .map((item) => ({ item, tag: c.label })),
      ),
    )
  }, [q])

  // Marca como activa la categoría que está en el centro de la pantalla.
  useEffect(() => {
    if (q) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.chapter ?? '')
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    document.querySelectorAll('[data-chapter]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [q])

  // Enlace directo (#/carta/alitas): baja hasta esa categoría cuando termina la transición de página.
  useEffect(() => {
    if (!category) return
    const id = window.setTimeout(() => {
      const el = document.getElementById(`cat-${category}`)
      if (el) scrollToTarget(el, { offset: -64 })
    }, 650)
    return () => window.clearTimeout(id)
  }, [category])

  // Mantiene visible el botón activo dentro de la barra horizontal (solo mueve la barra).
  useEffect(() => {
    const box = barRef.current
    const el = box?.querySelector<HTMLElement>(`[data-chip="${active}"]`)
    if (!box || !el) return
    box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' })
  }, [active])

  const goTo = (id: string) => {
    setQuery('')
    window.setTimeout(() => {
      const el = document.getElementById(`cat-${id}`)
      if (el) scrollToTarget(el, { offset: -64 })
    }, 30)
  }

  return (
    <div>
      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <label className="relative block w-full lg:max-w-md">
          <span className="sr-only">Buscar en la carta</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-bone" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca un plato: alitas, maracuyá…"
            className="w-full rounded-full border border-line bg-coal py-3.5 pl-12 pr-12 text-base placeholder:text-bone/70 focus:border-mostaza focus:outline-none"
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
      </div>

      <div className="sticky top-16 z-30 border-y border-line/70 bg-ink/85 backdrop-blur-xl">
        <div
          ref={barRef}
          role="tablist"
          aria-label="Categorías de la carta"
          className="scrollbar-none mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8"
        >
          {menu.map((c) => {
            const selected = !q && c.id === active
            return (
              <button
                key={c.id}
                role="tab"
                type="button"
                aria-selected={selected}
                data-chip={c.id}
                onClick={() => goTo(c.id)}
                className={cn(
                  'relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors',
                  selected ? 'text-cream' : 'text-bone hover:text-cream',
                )}
              >
                {selected && (
                  <motion.span
                    layoutId="chapter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-rojo"
                  />
                )}
                <span className="relative">{c.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {q ? (
          <motion.div
            key="search"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            className="mx-auto min-h-[60vh] max-w-3xl px-4 py-12 sm:px-6"
          >
            <p className="mb-6 text-bone">
              {results.length > 0
                ? `${results.length} resultado${results.length === 1 ? '' : 's'} para “${query.trim()}”`
                : `No encontramos “${query.trim()}”. Prueba con otra palabra.`}
            </p>
            <ul>
              {results.map(({ item, tag }) => (
                <ItemRow key={item.id} item={item} tag={tag} />
              ))}
            </ul>
          </motion.div>
        ) : (
          <motion.div key="story" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            {menu.map((c, i) => (
              <Chapter key={c.id} cat={c} index={i} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
