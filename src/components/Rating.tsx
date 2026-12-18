import { motion } from 'motion/react'
import { Star } from 'lucide-react'
import { business, mapsLinks } from '../data/business'
import { Reveal } from './Reveal'

export function Rating() {
  const fill = (business.rating / 5) * 100

  return (
    <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
      <Reveal>
        <div className="grid items-center gap-8 rounded-[2rem] border border-line bg-gradient-to-br from-smoke to-coal p-8 sm:p-12 md:grid-cols-[auto_1fr_auto]">
          <div className="flex items-end gap-4">
            <motion.span
              initial={{ scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 160, damping: 14 }}
              className="font-display text-8xl leading-none text-mostaza sm:text-9xl"
            >
              {business.rating}
            </motion.span>
            <div className="pb-3">
              <div
                role="img"
                aria-label={`${business.rating} de 5 estrellas`}
                className="relative inline-flex text-line"
              >
                <div className="flex">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} className="size-6 fill-current" />
                  ))}
                </div>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${fill}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.3, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-y-0 left-0 overflow-hidden text-mostaza"
                >
                  <div className="flex">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} className="size-6 shrink-0 fill-current" />
                    ))}
                  </div>
                </motion.div>
              </div>
              <p className="mt-1 text-sm text-bone">{business.reviews} opiniones en Google</p>
            </div>
          </div>

          <p className="max-w-xl text-lg leading-relaxed text-bone">
            La gente que ya pasó por Liberatos lo califica con{' '}
            <strong className="text-cream">{business.rating} de 5</strong>. ¿Ya viniste? Cuéntanos qué
            tal te fue y ayuda a que más gente nos encuentre.
          </p>

          <a
            href={mapsLinks.place}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-line px-7 py-4 font-semibold transition-colors hover:border-mostaza hover:text-mostaza"
          >
            Ver opiniones en Google
          </a>
        </div>
      </Reveal>
    </section>
  )
}
