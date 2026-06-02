import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],

      toggle: (product) => {
        const { items } = get()
        const exists = items.find((item) => item.id === product.id)
        if (exists) {
          set({ items: items.filter((item) => item.id !== product.id) })
        } else {
          set({ items: [...items, product] })
        }
      },

      isWishlisted: (id) => get().items.some((item) => item.id === id),

      clear: () => set({ items: [] }),
    }),
    {
      name: 'greenbasket-wishlist',
    }
  )
)

export default useWishlistStore
