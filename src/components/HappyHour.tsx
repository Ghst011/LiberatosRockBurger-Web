import { cartaHref } from '../lib/route'
import { motion } from 'motion/react'
import { Clock } from 'lucide-react'
import { cn } from '../lib/cn'
import { isHappyHourAt, useLimaClock } from '../lib/time'
import { Reveal } from './Reveal'

export function HappyHour() {
  const clock = useLimaClock()
  const active = isHappyHourAt(clock)
  const weekdayMon_Thu = clock.day >= 1 && clock.day <= 4

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-mostaza p-8 text-ink sm:p-12 lg:p-14">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-rojo/20 blur-3xl"
          />
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <span
                className={cn(
                  'inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-bold',
                  active ? 'bg-ink text-mostaza' : 'bg-ink/10 text-ink',
                )}
              >
                <span className={cn('size-2 rounded-full bg-current', active && 'animate-pulse-ring')} />
                {active ? 'Activo ahora' : weekdayMon_Thu ? 'Hoy, todo el día' : 'Hoy, de 7 a 9 p. m.'}
              </span>
              <h2 className="mt-5 font-display text-5xl uppercase leading-[0.9] sm:text-6xl lg:text-7xl">
                Happy
                <br />
                Hour <span className="text-rojo">2x1</span>
              </h2>
              <p className="mt-5 max-w-md text-lg font-medium">
                En todos los tragos de la carta. Pide uno y el segundo va por la casa.
              </p>

              <ul className="mt-6 grid max-w-md gap-3 sm:grid-cols-2">
                <li className="rounded-2xl bg-ink/10 p-4">
                  <p className="text-sm font-semibold uppercase tracking-wider">Lunes a jueves</p>
                  <p className="mt-1 flex items-center gap-2 font-display text-lg">
                    <Clock className="size-4" /> Todo el día
                  </p>
                </li>
                <li className="rounded-2xl bg-ink/10 p-4">
                  <p className="text-sm font-semibold uppercase tracking-wider">Viernes a domingo</p>
                  <p className="mt-1 flex items-center gap-2 font-display text-lg">
                    <Clock className="size-4" /> 7 a 9 p. m.
                  </p>
                </li>
              </ul>

              <motion.a
                href={cartaHref('tragos')}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 font-semibold text-cream"
              >
                Ver los tragos
              </motion.a>
            </div>

            <div className="relative mx-auto w-full max-w-xs lg:max-w-none">
              <motion.div
                whileHover={{ rotate: -2, scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 200, damping: 16 }}
                className="aspect-[3/4] rotate-3 overflow-hidden rounded-[2rem] border-4 border-ink shadow-2xl"
              >
                <img
                  src="/img/cerveza.jpg"
                  alt="Jarra de cerveza helada sobre un posavasos amarillo"
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={1200}
                  className="size-full object-cover"
                />
              </motion.div>
              <div
                style={{ ['--r' as string]: '-10deg' }}
                className="animate-float absolute -left-4 -top-4 grid size-24 place-items-center rounded-full bg-rojo font-display text-3xl text-cream shadow-xl sm:-left-8 sm:size-28"
              >
                2x1
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
