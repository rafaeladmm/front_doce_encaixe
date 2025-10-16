import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { useState, useEffect } from "react"
import type { CategoriaType } from "../utils/CategoriaType"
import { useAdminStore } from "./context/AdminContext"
import './AdminNovoBolo.css'
import './style.css';

const apiUrl = import.meta.env.VITE_API_URL

type Inputs = {
  nome: string
  sabor: string
  categoriaId: number
  preco: number
  peso: number
  foto: string
  descricao: string
}

export default function AdminNovoBolo() {
  const [categorias, setCategorias] = useState<CategoriaType[]>([])
  const { admin } = useAdminStore()

  const { register, handleSubmit, reset, setFocus } = useForm<Inputs>()

  useEffect(() => {
    async function getCategorias() {
      try {
        const response = await fetch(`${apiUrl}/categorias`)
        if (!response.ok) throw new Error("Erro ao buscar categorias")
        const dados = await response.json()
        setCategorias(dados)
      } catch (err) {
        console.error(err)
        toast.error("Não foi possível carregar as categorias")
      }
    }
    getCategorias()
    setFocus("nome")
  }, [])

  const optionsCategoria = categorias.map(cat => (
    <option key={cat.id} value={cat.id}>{cat.nome}</option>
  ))

  async function incluirBolo(data: Inputs) {
    // Valida se a categoria selecionada existe
    const categoriaValida = categorias.find(cat => cat.id === Number(data.categoriaId))
    if (!categoriaValida) {
      toast.error("Categoria inválida. Selecione uma categoria existente.")
      return
    }

    const novoBolo = {
      nome: data.nome,
      sabor: data.sabor,
      categoriaId: Number(data.categoriaId),
      preco: Number(data.preco),
      peso: Number(data.peso),
      foto: data.foto,
      descricao: data.descricao,
      adminId: admin.id
    }

    try {
      const response = await fetch(`${apiUrl}/bolos`, {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${admin.token}`
        },
        body: JSON.stringify(novoBolo)
      })

      if (response.status === 201) {
        toast.success("Bolo cadastrado com sucesso!")
        reset()
      } else {
        const erro = await response.json()
        console.error(erro)
        toast.error("Erro no cadastro do Bolo. Verifique os dados enviados.")
      }
    } catch (err) {
      console.error(err)
      toast.error("Erro de conexão com o servidor.")
    }
  }

  return (
    <div className="admin-novo-bolo-container">
      <h1 className="admin-novo-bolo-title mt-24">Inclusão de Bolos</h1>

      <form className="admin-novo-bolo-form" onSubmit={handleSubmit(incluirBolo)}>
        <div className="form-group">
          <label htmlFor="nome">Nome do Bolo</label>
          <input type="text" id="nome" {...register("nome")} required />
        </div>

        <div className="form-group">
          <label htmlFor="sabor">Sabor</label>
          <input type="text" id="sabor" {...register("sabor")} required />
        </div>

        <div className="form-group">
          <label htmlFor="categoriaId">Categoria</label>
          <select id="categoriaId" {...register("categoriaId")} required>
            <option value="">-- Selecione --</option>
            {optionsCategoria}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="preco">Preço R$</label>
          <input type="number" id="preco" {...register("preco")} required />
        </div>

        <div className="form-group">
          <label htmlFor="peso">Peso (kg)</label>
          <input type="number" id="peso" {...register("peso")} required />
        </div>

        <div className="form-group">
          <label htmlFor="foto">URL da Foto</label>
          <input type="text" id="foto" {...register("foto")} required />
        </div>

        <div className="form-group">
          <label htmlFor="descricao">Descrição</label>
          <textarea id="descricao" rows={4} {...register("descricao")}></textarea>
        </div>

        <button type="submit" className="btn-submit">Incluir</button>
      </form>
    </div>
  )
}
