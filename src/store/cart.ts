import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export interface CartLine {
  key: string
  name: string
  variant?: string
  price: number
  qty: number
}

interface CartState {
  lines: CartLine[]
  isOpen: boolean
  /** Marca de tiempo del último producto agregado; sirve para animar el botón flotante. */
  lastAdded: number
  add: (line: Omit<CartLine, 'qty'>) => void
  inc: (key: string) => void
  dec: (key: string) => void
  remove: (key: string) => void
  clear: () => void
  setOpen: (open: boolean) => void
}

// localStorage puede fallar (modo privado, datos bloqueados): se envuelve para que la página siga funcionando.
const safeStorage = {
  getItem: (name: string) => {
    try {
      return localStorage.getItem(name)
    } catch {
      return null
    }
  },
  setItem: (name: string, value: string) => {
    try {
      localStorage.setItem(name, value)
    } catch {
      /* sin almacenamiento: el carrito vive solo en memoria */
    }
  },
  removeItem: (name: string) => {
    try {
      localStorage.removeItem(name)
    } catch {
      /* nada que hacer */
    }
  },
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      lastAdded: 0,
      add: (line) =>
        set((s) => {
          const exists = s.lines.some((l) => l.key === line.key)
          return {
            lastAdded: Date.now(),
            lines: exists
              ? s.lines.map((l) => (l.key === line.key ? { ...l, qty: l.qty + 1 } : l))
              : [...s.lines, { ...line, qty: 1 }],
          }
        }),
      inc: (key) =>
        set((s) => ({ lines: s.lines.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l)) })),
      dec: (key) =>
        set((s) => ({
          lines: s.lines
            .map((l) => (l.key === key ? { ...l, qty: l.qty - 1 } : l))
            .filter((l) => l.qty > 0),
        })),
      remove: (key) => set((s) => ({ lines: s.lines.filter((l) => l.key !== key) })),
      clear: () => set({ lines: [] }),
      setOpen: (isOpen) => set({ isOpen }),
    }),
    {
      name: 'liberatos-cart',
      storage: createJSONStorage(() => safeStorage),
      partialize: (s) => ({ lines: s.lines }),
    },
  ),
)

export const selectCount = (s: CartState) => s.lines.reduce((n, l) => n + l.qty, 0)
export const selectTotal = (s: CartState) => s.lines.reduce((n, l) => n + l.qty * l.price, 0)
