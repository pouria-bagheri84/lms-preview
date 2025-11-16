import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      add: (course) => set(state => ({
        items: [...state.items.filter(i => i.id !== course.id), course]
      })),
      remove: (id) => set(state => ({
        items: state.items.filter(i => i.id !== id)
      })),
      clear: () => set({ items: [] }),
      total: () => get().items.reduce((sum, i) => sum + i.price, 0)
    }),
    { name: 'cart-storage' }
  )
);