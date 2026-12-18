import { cartaHref } from '../lib/route'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, Star } from 'lucide-react'
import { useRef } from 'react'
import { cn } from '../lib/cn'
import { greetingUrl } from '../lib/whatsapp'
import { WhatsAppIcon } from './icons'
import { StatusBadge } from './StatusBadge'
import { Vinyl } from './Vinyl'

const words = [
  { text: 'Mucho', accent: false },
  { text: 'más que', accent: false },
  { text: 'hamburguesas', accent: true },
]

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const vinylY = useTransform(scrollYProgress, [0, 1], [0, -70])
  const ghostX = useTransform(scrollYProgress, [0, 1], [0, -160])

  return (
    <section ref={ref} id="inicio" className="relative isolate overflow-hidden pt-28 pb-20 lg:pt-32">
      {/* Fondo: resplandor rojo y palabra gigante */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_30%,rgba(226,38,47,0.28),transparent_70%),radial-gradient(40%_40%_at_10%_90%,rgba(244,196,79,0.10),transparent_70%)]"
      />
      <motion.span
        aria-hidden="true"
        style={{ x: ghostX }}
        className="text-outline pointer-events-none absolute -bottom-6 left-0 -z-10 select-none whitespace-nowrap font-display text-[26vw] uppercase leading-none opacity-60"
      >
        Rock · Burger
      </motion.span>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
          >
            <StatusBadge />
          </motion.div>

          <p className="mt-6 font-marker text-xl text-mostaza sm:text-2xl">
            Hamburguesería · Comas, Lima
          </p>

          <h1 className="mt-3 font-display text-[clamp(2.1rem,6.4vw,4.4rem)] uppercase leading-[0.95]">
            {words.map((w, i) => (
              <span key={w.text} className="block overflow-hidden pb-[0.1em]">
                <motion.span
                  className={cn('relative inline-block', w.accent && 'text-rojo')}
                  initial={{ y: '115%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.95, delay: 0.2 + i * 0.13, ease }}
                >
                  {w.text}
                  {w.accent && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 300 14"
                      preserveAspectRatio="none"
                      className="absolute -bottom-1 left-0 h-[0.2em] w-full text-mostaza"
                    >
                      <motion.path
                        d="M3 9 C 60 2, 120 13, 175 6 S 270 3, 297 8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.9, delay: 1.1, ease: 'easeInOut' }}
                      />
                    </svg>
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-bone"
          >
            Hamburguesas de pan artesanal, alitas, salchipapas, jugos con nombre de banda, tragos y
            helados artesanales. Con papas nativas y camote, siempre al ritmo del rock.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <motion.a
              href={cartaHref()}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-full bg-rojo px-7 py-4 text-base font-semibold text-cream shadow-[0_10px_40px_-10px_rgba(226,38,47,0.8)]"
            >
              Ver la carta
              <ArrowDown className="size-4" />
            </motion.a>
            <motion.a
              href={greetingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-coal/60 px-7 py-4 text-base font-semibold backdrop-blur transition-colors hover:border-menta hover:text-menta"
            >
              <WhatsAppIcon className="size-5" />
              Pedir por WhatsApp
            </motion.a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.05, ease }}
          >
          </motion.dl>
        </div>

        {/* Lado derecho: foto con vinilo y stickers */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <motion.div style={{ y: vinylY }} className="absolute -right-24 -top-10 w-[78%] lg:-right-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.7, rotate: -40 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, delay: 0.3, ease }}
            >
              <Vinyl className="w-full drop-shadow-[0_30px_50px_rgba(0,0,0,0.7)]" />
            </motion.div>
          </motion.div>

          <motion.div style={{ y: imageY }} className="relative">
            <motion.div
              initial={{ opacity: 0, y: 60, rotate: 6 }}
              animate={{ opacity: 1, y: 0, rotate: 3 }}
              transition={{ duration: 1.1, delay: 0.35, ease }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] border border-line shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)]"
            >
              <img
                src="/img/burger-angus.jpg"
                alt="Hamburguesa Angus Beef con tocino sobre una bandeja metálica"
                width={1000}
                height={1501}
                className="size-full object-cover"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            </motion.div>

            <div
              style={{ ['--r' as string]: '-7deg' }}
              className="animate-float absolute -left-5 top-10 rounded-2xl bg-mostaza px-4 py-3 text-ink shadow-xl sm:-left-10"
            >
              <p className="font-marker text-sm leading-none">Recomendada</p>
              <p className="font-display text-xl uppercase leading-tight">Angus Beef</p>
            </div>

            <div
              style={{ ['--r' as string]: '8deg', animationDelay: '-2.5s' }}
              className="animate-float absolute -bottom-6 -right-2 grid size-28 place-items-center rounded-full bg-rojo text-center shadow-xl sm:-right-6 sm:size-32"
            >
              <p className="font-marker text-xs leading-tight sm:text-sm">
                burgers
                <br />
                desde
                <span className="block font-display text-2xl leading-none sm:text-3xl">S/ 12</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
