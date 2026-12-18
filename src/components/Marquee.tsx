import { cn } from '../lib/cn'

const items = [
  'Hamburguesas',
  'Alitas',
  'Salchipapas',
  'Broaster',
  'Jugos',
  'Tragos',
  'Helados artesanales',
  'Happy Hour 2x1',
]

function Half({ dark }: { dark?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden="true">
      {items.map((t) => (
        <span key={t} className="flex items-center">
          <span className="px-6 font-display text-2xl uppercase sm:text-3xl">{t}</span>
          <span className={cn('text-2xl', dark ? 'text-rojo' : 'text-mostaza')}>✦</span>
        </span>
      ))}
    </div>
  )
}

/** Cinta que se desplaza sin parar; dos filas en sentidos opuestos. */
export function Marquee() {
  return (
    <div className="relative z-10 -my-4 overflow-hidden py-8" role="presentation">
      <div className="-rotate-[1.6deg] bg-rojo py-3 text-cream shadow-2xl">
        <div className="flex w-max animate-marquee">
          <Half />
          <Half />
        </div>
      </div>
      <div className="mt-[-0.4rem] rotate-[1.2deg] bg-mostaza py-3 text-ink shadow-2xl">
        <div className="flex w-max animate-marquee-reverse">
          <Half dark />
          <Half dark />
        </div>
      </div>
    </div>
  )
}
