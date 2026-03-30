import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ShoppingItem } from '../types'

interface ShoppingStore {
  items: ShoppingItem[]
  addItem: (name: string) => void
  removeItem: (id: string) => void
  toggleItem: (id: string) => void
  clearChecked: () => void
}

export const useShoppingStore = create<ShoppingStore>()(
  persist(
    (set) => ({
      items: [],
      addItem: (name) =>
        set((state) => ({
          items: [
            ...state.items,
            { id: crypto.randomUUID(), name: name.trim(), checked: false },
          ],
        })),
      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
      toggleItem: (id) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, checked: !item.checked } : item
          ),
        })),
      clearChecked: () =>
        set((state) => ({ items: state.items.filter((item) => !item.checked) })),
    }),
    { name: 'shopping-list' }
  )
)
