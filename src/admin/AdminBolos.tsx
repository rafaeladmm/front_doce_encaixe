import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

import ItemBolo from './components/ItemBolo'
import type { BoloType } from "../utils/BoloType"
import './AdminBolos.css'
import './style.css';

const apiUrl = import.meta.env.VITE_API_URL

export default function AdminBolos() {
  const [bolos, setBolos] = useState<BoloType[]>([])

  useEffect(() => {
    async function getBolos() {
      const response = await fetch(`${apiUrl}/bolos`)
      const dados = await response.json()
      setBolos(dados)
    }
    getBolos()
  }, [])

  const listaBolos = bolos.map(bolo => (
    <ItemBolo key={bolo.id} bolo={bolo} bolos={bolos} setBolos={setBolos} />
  ))

  return (
    <div className="admin-bolos-container">
      <div className="admin-bolos-header">
        <h1>Cadastro de Bolos</h1>
        <Link to="/admin/bolos/novo" className="btn-novo-bolo">
          Novo Bolo
        </Link>
      </div>

      <div className="admin-bolos-table-container">
        <table className="admin-bolos-table">
          <thead>
            <tr>
              <th>Foto</th>
              <th>Nome do Bolo</th>
              <th>Sabor</th>
              <th>Preço R$</th>
              <th>Peso (kg)</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {listaBolos}
          </tbody>
        </table>
      </div>
    </div>
  )
}
