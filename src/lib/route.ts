import { useSyncExternalStore } from 'react'

export type Route = { page: 'home' } | { page: 'carta'; category?: string }

/** Rutas por hash (#/carta, #/carta/burgers): funcionan en cualquier hosting estático. */
export const cartaHref = (category?: string) => (category ? `#/carta/${category}` : '#/carta')

function subscribe(cb: () => void) {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}

const snapshot = () => window.location.hash

export function parseRoute(hash: string): Route {
  const m = /^#\/carta(?:\/([\w-]+))?\/?$/.exec(hash)
  return m ? { page: 'carta', category: m[1] } : { page: 'home' }
}

export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribe, snapshot, () => '')
  return parseRoute(hash)
}
