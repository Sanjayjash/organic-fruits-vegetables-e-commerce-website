import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import AsyncStorage from '@react-native-async-storage/async-storage'

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, quantity = 1) => {
        const existing = get().items.find(i => i.id === product.id)
        if (existing) {
          set({
            items: get().items.map(i =>
              i.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
            ),
          })
        } else {
          set({ items: [...get().items, { ...product, quantity }] })
        }
      },

      removeItem: (id) => set({ items: get().items.filter(i => i.id !== id) }),

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) { get().removeItem(id); return }
        set({ items: get().items.map(i => i.id === id ? { ...i, quantity } : i) })
      },

      clearCart: () => set({ items: [] }),

      get totalItems() {
        return get().items.reduce((s, i) => s + i.quantity, 0)
      },
      get subtotal() {
        return get().items.reduce((s, i) => s + i.price * i.quantity, 0)
      },
    }),
    {
      name: 'greenbasket-cart',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ items: state.items }),
    }
  )
)

export default useCartStore
