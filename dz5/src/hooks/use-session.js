import { create } from 'zustand'
import { appQueryClient } from './use-app-query-client'

export const useSession = create((set) => ({
    isAuthenticate: Boolean(localStorage.getItem('token')),
    user: null,

    setAuthenticate: (bool) => set({ isAuthenticate: bool }),
    setUser: (user) => set({ user }),

    clear: () => {
        appQueryClient.clear()
        localStorage.removeItem('token')
        set({ isAuthenticate: false, user: null })
    },
}))