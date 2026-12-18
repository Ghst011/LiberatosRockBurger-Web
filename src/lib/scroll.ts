import Lenis from 'lenis'

/** Desplazamiento suave global (Lenis). Se desactiva si el sistema pide menos movimiento. */
let lenis: Lenis | null = null

export function initSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  lenis = new Lenis({
    lerp: 0.085,
    wheelMultiplier: 0.95,
    syncTouch: false,
    anchors: false,
  })
  let raf = 0
  const loop = (t: number) => {
    lenis?.raf(t)
    raf = requestAnimationFrame(loop)
  }
  raf = requestAnimationFrame(loop)
  return () => {
    cancelAnimationFrame(raf)
    lenis?.destroy()
    lenis = null
  }
}

/** Lleva la página a una posición o elemento (con o sin animación). */
export function scrollToTarget(target: number | HTMLElement, opts: { immediate?: boolean; offset?: number } = {}) {
  const { immediate = false, offset = 0 } = opts
  if (lenis) {
    lenis.scrollTo(target, { immediate, offset, duration: 1.3, easing: (t) => 1 - Math.pow(1 - t, 4) })
    return
  }
  const top = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY + offset
  window.scrollTo({ top, behavior: immediate ? 'instant' : 'smooth' })
}

/** Bloquea el desplazamiento (menú móvil, carrito abierto). */
export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop()
  else lenis?.start()
}
