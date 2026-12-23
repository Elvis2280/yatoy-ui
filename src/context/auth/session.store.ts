import { create } from 'zustand'

interface SessionState {
  isAuthenticated: boolean
  signIn: () => void
  signOut: () => void
}

export const useSessionStore = create<SessionState>((set) => ({
  isAuthenticated: false,
  signIn: () => set({ isAuthenticated: true }),
  signOut: () => set({ isAuthenticated: false }),
}))
