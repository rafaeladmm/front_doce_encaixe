import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import './style.css';

import ItemAdmin from "./components/ItemAdmin"
import type { AdminType } from "../utils/AdminType"
import './AdminCadAdmin.css'

const apiUrl = import.meta.env.VITE_API_URL

export default function AdminCadAdmin() {
  const [admins, setAdmins] = useState<AdminType[]>([])

  useEffect(() => {
    async function getAdmins() {
      const response = await fetch(`${apiUrl}/admins`)
      const dados = await response.json()
      setAdmins(dados)
    }
    getAdmins()
  }, [])

  const listaAdmins = admins.map(admin => (
    <ItemAdmin key={admin.id} adminLinha={admin} admins={admins} setAdmins={setAdmins} />
  ))

  return (
    <div className="admin-cadadmin-container">
      <div className="admin-cadadmin-header">
        <h1>Cadastro de Administradores do Sistema</h1>
        <Link to="/admin/cadAdmin/novo" className="btn-novo-admin">Novo Admin</Link>
      </div>

      <div className="admin-cadadmin-table-wrapper">
        <table className="admin-cadadmin-table">
          <thead>
            <tr>
              <th>Nome do Admin</th>
              <th>E-mail</th>
              <th>Nível</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {listaAdmins}
          </tbody>
        </table>
      </div>
    </div>
  )
}
