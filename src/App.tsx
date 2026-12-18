import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useCallback, useEffect } from 'react'
import { CartDrawer } from './components/CartDrawer'
import { CategoryGrid } from './components/CategoryGrid'
import { Favorites } from './components/Favorites'
import { FloatingCart } from './components/FloatingCart'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { HappyHour } from './components/HappyHour'
import { Hero } from './components/Hero'
import { Location } from './components/Location'
import { Marquee } from './components/Marquee'
import { MenuPage } from './components/MenuPage'
import { Navbar } from './components/Navbar'
import { Rating } from './components/Rating'
import { parseRoute, useRoute } from './lib/route'
import { initSmoothScroll, scrollToTarget } from './lib/scroll'

function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Favorites />
      <CategoryGrid />
      <HappyHour />
      <Gallery />
      <Rating />
      <Location />
    </>
  )
}

export default function App() {
  const route = useRoute()

  // Se llama cuando la página nueva ya está montada: la carta empieza arriba y el inicio
  // baja a la sección pedida (#galeria, etc.). Con AnimatePresence "wait" la página nueva
  // solo existe después de que termina la salida de la anterior.
  const settle = useCallback(() => {
    const id = window.location.hash.slice(1)
    const el = parseRoute(window.location.hash).page === 'home' && id ? document.getElementById(id) : null
    if (el) scrollToTarget(el, { immediate: true })
    else scrollToTarget(0, { immediate: true })
  }, [])

  // Desplazamiento suave global y enlaces internos (#galeria, #inicio…) con animación.
  useEffect(() => {
    const stop = initSmoothScroll()
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return
      const href = a.getAttribute('href') ?? ''
      if (href.startsWith('#/') || parseRoute(window.location.hash).page !== 'home') return
      const id = href.slice(1)
      const el = id === 'inicio' || id === '' ? null : document.getElementById(id)
      if (id !== 'inicio' && !el) return
      e.preventDefault()
      history.replaceState(null, '', id === 'inicio' ? window.location.pathname : href)
      scrollToTarget(el ?? 0)
    }
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('click', onClick)
      stop()
    }
  }, [])

  // Carga inicial con un hash (p. ej. /#galeria): aún no hubo animación de entrada.
  useEffect(() => {
    if (window.location.hash) settle()
  }, [settle])

  return (
    // "user" respeta la preferencia del sistema de reducir movimiento.
    <MotionConfig reducedMotion="user">
      <div className="grain">
        <Navbar />
        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key={route.page}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              onAnimationStart={(def) => {
                if (typeof def === 'object' && 'y' in def) settle()
              }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {route.page === 'carta' ? <MenuPage category={route.category} /> : <Home />}
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer />
        <FloatingCart />
        <CartDrawer />
      </div>
    </MotionConfig>
  )
}
