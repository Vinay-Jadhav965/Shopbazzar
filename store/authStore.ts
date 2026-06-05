import { create } from 'zustand'

export interface User {
  id: string
  name: string
  email: string
  phone: string
  avatar?: string
}

interface AuthStore {
  user: User | null
  isAuthenticated: boolean
  login: (user: User) => void
  logout: () => void
  updateUser: (userData: Partial<User>) => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  
  login: (user) => {
    set({ user, isAuthenticated: true })
    // Store in localStorage for persistence
    if (typeof window !== 'undefined') {
      localStorage.setItem('user', JSON.stringify(user))
    }
  },
  
  logout: () => {
    set({ user: null, isAuthenticated: false })
    // Remove from localStorage
    if (typeof window !== 'undefined') {
      localStorage.removeItem('user')
    }
  },
  
  updateUser: (userData) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...userData } : null
    }))
  }
}))

// Initialize auth state from localStorage
if (typeof window !== 'undefined') {
  const storedUser = localStorage.getItem('user')
  if (storedUser) {
    try {
      const user = JSON.parse(storedUser)
      useAuthStore.setState({ user, isAuthenticated: true })
    } catch (error) {
      console.error('Error parsing stored user data:', error)
      localStorage.removeItem('user')
    }
  }
}
