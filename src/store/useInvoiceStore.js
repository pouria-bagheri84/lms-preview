import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useInvoiceStore = create(
  persist(
    (set, get) => ({
      invoices: [],
      addInvoice: (invoice) => set(state => ({
        invoices: [invoice, ...state.invoices]
      })),
      getInvoices: () => get().invoices,
      clear: () => set({ invoices: [] })
    }),
    { name: 'invoice-storage' }
  )
);