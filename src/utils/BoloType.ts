import type { CategoriaType } from "./CategoriaType"

export type BoloType = {
    id: number
    nome: string
    sabor: string
    preco: number
    peso: number
    destaque: boolean
    foto: string
    descricao?: string
    createdAt: string
    updatedAt: string
    categoriaId: number
    categoria: CategoriaType
    ativo: boolean
}
