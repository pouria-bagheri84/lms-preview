import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const usePurchaseStore = create(
  persist(
    (set, get) => ({
      purchasedCourses: [],
      purchase: (courseId) => set(state => ({
        purchasedCourses: [...new Set([...state.purchasedCourses, courseId])]
      })),
      isPurchased: (courseId) => get().purchasedCourses.includes(courseId),
      clear: () => set({ purchasedCourses: [] })
    }),
    { name: 'purchase-storage' }
  )
);