import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../services/api'

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: async (email, password) => {
        const data = await api.post('/auth/login', { email, password })
        localStorage.setItem('greenbasket-token', data.accessToken)
        set({ user: data.user, token: data.accessToken, isAuthenticated: true })
        return data.user
      },

      logout: () => {
        localStorage.removeItem('greenbasket-token')
        set({ user: null, token: null, isAuthenticated: false })
      },

      isAdmin: () => get().user?.role === 'admin',
    }),
    {
      name: 'greenbasket-auth',
      partialize: (state) => ({ user: state.user, token: state.token, isAuthenticated: state.isAuthenticated }),
    }
  )
)

export default useAuthStore
