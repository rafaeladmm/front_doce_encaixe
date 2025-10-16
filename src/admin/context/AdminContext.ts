import type { AdminType } from '../../utils/AdminType'
import { create } from 'zustand'

type AdminStore = {
    admin: AdminType
    logaAdmin: (adminLogado: AdminType) => void
    deslogaAdmin: () => void
}

export const useAdminStore = create<AdminStore>((set) => ({
    admin: JSON.parse(localStorage.getItem('admin') || '{}') as AdminType,

    logaAdmin: (adminLogado) => {
        localStorage.setItem('admin', JSON.stringify(adminLogado))
        set({ admin: adminLogado })
    },

    deslogaAdmin: () => {
        localStorage.removeItem('admin')
        set({ admin: {} as AdminType })
    }
}))
