import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Reveal } from './Reveal'
import { SectionTitle } from './SectionTitle'

interface Photo {
  id: string
  src: string
  alt: string
  w: number
  h: number
}

const photos: Photo[] = [
  { id: 'hamburguesa', src: '/img/g-hamburguesa.jpg', alt: 'Hamburguesa con pan de ajonjolí y papas fritas en bandeja', w: 1400, h: 631 },
  { id: 'poster', src: '/img/g-poster.jpg', alt: 'Mantel ilustrado con una mano haciendo el gesto del rock', w: 997, h: 920 },
  { id: 'salchipapas', src: '/img/g-salchipapas.jpg', alt: 'Salchipapas con cremas y dos batidos en la mesa', w: 748, h: 930 },
  { id: 'fachada', src: '/img/g-fachada.jpg', alt: 'Fachada del local de noche con el letrero de jugos y postres', w: 994, h: 927 },
  { id: 'huevo', src: '/img/g-salchi-huevo.jpg', alt: 'Plato de papas con huevo frito y salchicha', w: 748, h: 972 },
  { id: 'jugo', src: '/img/g-jugo.jpg', alt: 'Jarra de jugo de fruta amarillo con sorbete', w: 745, h: 926 },
  { id: 'helado', src: '/img/helado.jpg', alt: 'Helado artesanal de dos sabores en cono', w: 1500, h: 1000 },
  { id: 'piqueo', src: '/img/piqueos.jpg', alt: 'Piqueo de pollo crocante con lechuga', w: 1000, h: 1333 },
]

export function Gallery() {
  const [current, setCurrent] = useState<number | null>(null)

  const close = useCallback(() => setCurrent(null), [])
  const step = useCallback(
    (dir: 1 | -1) => setCurrent((c) => (c === null ? c : (c + dir + photos.length) % photos.length)),
    [],
  )

  useEffect(() => {
    if (current === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [current, close, step])

  const open = current === null ? null : photos[current]

  return (
    <section id="galeria" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <SectionTitle
        kicker="Así se vive"
        title="Mira lo que te"
        accent="espera"
        text="Toca una foto para verla en grande."
      />

      <div className="mt-12 columns-2 gap-4 lg:columns-3 xl:columns-4">
        {photos.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 0.07} className="mb-4 break-inside-avoid">
            <button
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`Ampliar foto: ${p.alt}`}
              className="group relative block w-full overflow-hidden rounded-2xl border border-line bg-coal"
            >
              <motion.img
                layoutId={`photo-${p.id}`}
                src={p.src}
                alt={p.alt}
                width={p.w}
                height={p.h}
                loading="lazy"
                decoding="async"
                className="w-full transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/25" />
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Foto ampliada"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            className="fixed inset-0 z-[70] grid place-items-center bg-ink/90 p-4 backdrop-blur-md"
          >
            <motion.img
              key={open.id}
              layoutId={`photo-${open.id}`}
              src={open.src}
              alt={open.alt}
              onClick={(e) => e.stopPropagation()}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <button
              type="button"
              onClick={close}
              aria-label="Cerrar"
              className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-cream/10 backdrop-blur hover:bg-cream/20"
            >
              <X className="size-6" />
            </button>
            {(['prev', 'next'] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  step(dir === 'next' ? 1 : -1)
                }}
                aria-label={dir === 'next' ? 'Foto siguiente' : 'Foto anterior'}
                className={`absolute top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 backdrop-blur hover:bg-cream/20 ${
                  dir === 'next' ? 'right-4' : 'left-4'
                }`}
              >
                {dir === 'next' ? <ChevronRight className="size-6" /> : <ChevronLeft className="size-6" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
