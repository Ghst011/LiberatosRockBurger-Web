import { create } from 'zustand'

interface UIState {
  /** Categoría activa de la carta. */
  category: string
  setCategory: (id: string) => void
}

export const useUI = create<UIState>((set) => ({
  category: 'burgers',
  setCategory: (category) => set({ category }),
}))
