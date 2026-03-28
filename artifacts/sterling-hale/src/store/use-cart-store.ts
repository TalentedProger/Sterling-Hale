import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartState {
  sessionId: string;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      sessionId: crypto.randomUUID(),
      isCartOpen: false,
      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),
    }),
    {
      name: 'sterling-hale-cart',
      partialize: (state) => ({ sessionId: state.sessionId }),
    }
  )
);
