import { useEffect, useState } from "react"
import type { PedidoType } from "../utils/PedidoType"
import ItemPedido from "./components/ItemPedido"
import './AdminPedido.css'
import './style.css';

const apiUrl = import.meta.env.VITE_API_URL

export default function AdminPedido() {
  const [pedidos, setPedidos] = useState<PedidoType[]>([])

  useEffect(() => {
    async function getPedidos() {
      const response = await fetch(`${apiUrl}/pedidos`)
      const dados = await response.json()
      setPedidos(dados)
    }
    getPedidos()
  }, [])

  const listaPedidos = pedidos.map(pedido => (
    <ItemPedido 
      key={pedido.id} 
      pedido={pedido} 
      pedidos={pedidos} 
      setPedidos={setPedidos} 
    />
  ))

  return (
    <div className="admin-pedido-container mt-24 p-4">
      <h1 className="admin-pedido-title mb-4">
        Controle de Pedidos
      </h1>

      <div className="admin-pedido-table-container">
        <table className="admin-pedido-table">
          <thead>
            <tr>
              <th>Foto do Bolo</th>
              <th>Nome do Bolo</th>
              <th>Preço R$</th>
              <th>Cliente</th>
              <th>Quantidade</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {listaPedidos}
          </tbody>
        </table>
      </div>
    </div>
  )
}
