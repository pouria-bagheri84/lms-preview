import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      login: (email, name = 'کاربر') => set({ user: { email, name } }),
      logout: () => set({ user: null }),
      isLoggedIn: () => !!useAuthStore.getState().user
    }),
    { name: 'auth-storage' }
  )
);