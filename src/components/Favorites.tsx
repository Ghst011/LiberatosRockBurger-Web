import { motion, useMotionValue, useSpring } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import type { PointerEvent, ReactNode } from 'react'
import { cn } from '../lib/cn'
import { cartaHref } from '../lib/route'
import { Reveal } from './Reveal'
import { SectionTitle } from './SectionTitle'

interface Fav {
  title: string
  text: string
  from: string
  image: string
  alt: string
  category: string
  tag?: string

  grid: string
  minH: string
  imgClass?: string
}

const favs: Fav[] = [
  {
    title: 'Angus Beef',
    text: 'Carne Angus de 150 g en pan brioche, con papas amarillas. Con tocino, aún más.',
    from: 'S/ 25',
    image: '/img/burger-angus.jpg',
    alt: 'Hamburguesa Angus Beef con tocino',
    category: 'burgers',
    tag: 'Recomendada',
    grid: 'lg:row-span-2',
    minH: 'min-h-[26rem]',
    imgClass: 'object-[50%_35%]',
  },
  {
    title: 'Alitas a tu manera',
    text: 'Combina hasta 3 sabores: BBQ, maracuyá, oriental, acevichada o broaster.',
    from: 'S/ 20',
    image: '/img/alitas-bbq.jpg',
    alt: 'Alitas bañadas en salsa BBQ con papas fritas',
    category: 'alitas',
    tag: 'Recomendadas',
    grid: 'lg:col-span-2',
    minH: 'min-h-[20rem]',
  },
  {
    title: 'Burger Club',
    text: '4 mini burgers para compartir y combinar, con papas nativas.',
    from: 'S/ 24',
    image: '/img/g-burger-club.jpg',
    alt: 'Cuatro mini hamburguesas con una canasta de papas fritas',
    category: 'burgers',
    grid: '',
    minH: 'min-h-[20rem]',
  },
  {
    title: 'Broaster crocante',
    text: 'Pecho o piernas doradas con papas nativas, camote y cremas.',
    from: 'S/ 20',
    image: '/img/g-broaster.jpg',
    alt: 'Presa de pollo broaster sobre papas fritas en una bandeja',
    category: 'salchis',
    grid: '',
    minH: 'min-h-[20rem]',
  },
]

/* tarjeta que se inclina */
function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 220, damping: 22 })
  const ry = useSpring(useMotionValue(0), { stiffness: 220, damping: 22 })

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 8)
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function Favorites() {
  return (
    <section id="favoritos" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <SectionTitle
        kicker="Para empezar"
        title="Lo que no te puedes"
        accent="perder"
        text="Las recomendaciones de la casa, las que más se piden en la mesa."
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-3 lg:grid-rows-[repeat(2,minmax(18rem,1fr))]">
        {favs.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.08} className={f.grid}>
            <TiltCard className={cn('group relative h-full overflow-hidden rounded-[1.75rem] border border-line bg-coal', f.minH)}>
              <img
                src={f.image}
                alt={f.alt}
                loading="lazy"
                decoding="async"
                className={cn(
                  'absolute inset-0 size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110',
                  f.imgClass,
                )}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              {f.tag && (
                <span className="absolute left-4 top-4 rounded-full bg-rojo px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                  {f.tag}
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <h3 className="font-display text-2xl uppercase leading-tight sm:text-3xl">{f.title}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-cream/80">{f.text}</p>
                  <p className="mt-3 font-marker text-lg text-mostaza">desde {f.from}</p>
                </div>
                <a
                  href={cartaHref(f.category)}
                  aria-label={`Ver ${f.title} en la carta`}
                  className="grid size-12 shrink-0 place-items-center rounded-full bg-cream text-ink transition-transform duration-300 group-hover:rotate-45 hover:bg-mostaza"
                >
                  <ArrowUpRight className="size-5" />
                </a>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
