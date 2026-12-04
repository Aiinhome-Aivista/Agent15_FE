import { create } from 'zustand'
import api from '../api/client'

interface User { id: string; email: string; full_name: string; role: string }
interface AuthState {
  user: User | null
  token: string | null
  isInitialized: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  init: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isInitialized: false,
  login: async (email, password) => {
    const { data } = await api.post('/auth/login', { username: email, password })
    localStorage.setItem('token', data.access_token)
    set({ token: data.access_token, user: data.user })
  },
  logout: () => {
    localStorage.removeItem('token')
    set({ token: null, user: null })
  },
  init: () => {
    const token = localStorage.getItem('token')
    if (token) {
      set({ token })
      api.get('/auth/me').then(({ data }) => set({ user: data, isInitialized: true })).catch(() => {
        localStorage.removeItem('token')
        set({ token: null, user: null, isInitialized: true })
      })
    } else {
      set({ isInitialized: true })
    }
  }
}))
