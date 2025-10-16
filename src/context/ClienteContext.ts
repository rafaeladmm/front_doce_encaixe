import type { ClienteType } from '../utils/ClienteType'
import { create } from 'zustand'

type ClienteStore = {
    cliente: ClienteType
    logaCliente: (clienteLogado: ClienteType) => void
    deslogaCliente: () => void
}

export const useClienteStore = create<ClienteStore>((set) => ({
    cliente: JSON.parse(localStorage.getItem('cliente') || '{}') as ClienteType,

    logaCliente: (clienteLogado) => {
        localStorage.setItem('cliente', JSON.stringify(clienteLogado))
        set({ cliente: clienteLogado })
    },

    deslogaCliente: () => {
        localStorage.removeItem('cliente')
        set({ cliente: {} as ClienteType })
    }
}))
