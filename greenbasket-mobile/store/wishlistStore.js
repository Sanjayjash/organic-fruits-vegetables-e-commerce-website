import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import AsyncStorage from '@react-native-async-storage/async-storage'

const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],
      toggle: (product) => {
        const exists = get().items.find(i => i.id === product.id)
        if (exists) {
          set({ items: get().items.filter(i => i.id !== product.id) })
        } else {
          set({ items: [...get().items, product] })
        }
      },
      isWishlisted: (id) => get().items.some(i => i.id === id),
      clear: () => set({ items: [] }),
    }),
    {
      name: 'greenbasket-wishlist',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
)

export default useWishlistStore
