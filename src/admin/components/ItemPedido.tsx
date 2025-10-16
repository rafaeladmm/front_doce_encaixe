import { TiDeleteOutline } from "react-icons/ti"
import { FaRegEdit } from "react-icons/fa"
import type { PedidoType } from "../../utils/PedidoType"
import { useAdminStore } from "../context/AdminContext"
import './ItemPedido.css'
import '../style.css';

type ItemPedidoProps = {
  pedido: PedidoType,
  pedidos: PedidoType[],
  setPedidos: React.Dispatch<React.SetStateAction<PedidoType[]>>
}

const apiUrl = import.meta.env.VITE_API_URL

export default function ItemPedido({ pedido, pedidos, setPedidos }: ItemPedidoProps) {
  const { admin } = useAdminStore()

  async function excluirPedido() {
    if (confirm(`Confirma Exclusão da Mensagem de "${pedido.cliente.nome}"?`)) {
      const response = await fetch(`${apiUrl}/pedidos/${pedido.id}`, {
        method: "DELETE",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${admin.token}`
        },
      })

      if (response.status === 200) {
        const pedidosAtualizados = pedidos.filter(x => x.id !== pedido.id)
        setPedidos(pedidosAtualizados)
        alert("Pedido excluído com sucesso")
      } else {
        alert("Erro... Pedido não foi excluído")
      }
    }
  }

  async function responderPedido() {
    const respostaAdmin = prompt(`Resposta da Revenda para "${pedido.mensagem}"`)
    if (!respostaAdmin || respostaAdmin.trim() === "") return

    const response = await fetch(`${apiUrl}/pedidos/${pedido.id}`, {
      method: "PATCH",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${admin.token}`
      },
      body: JSON.stringify({ resposta: respostaAdmin })
    })

    if (response.status === 200) {
      const pedidosAtualizados = pedidos.map(x => {
        if (x.id === pedido.id) return { ...x, resposta: respostaAdmin }
        return x
      })
      setPedidos(pedidosAtualizados)
    }
  }

  return (
    <tr className={`item-pedido-row ${pedido.resposta ? 'respondido' : ''}`}>
      <td className="pedido-foto">
        <img src={pedido.bolo.foto} alt={`Foto do ${pedido.bolo.nome}`} />
      </td>
      <td>{pedido.bolo.nome}</td>
      <td>R$ {Number(pedido.bolo.preco).toLocaleString("pt-br", { minimumFractionDigits: 2 })}</td>
      <td>{pedido.cliente.nome}</td>
      <td>{pedido.mensagem}</td>
      <td>{pedido.resposta || 'Aguardando...'}</td>
      <td className="pedido-acoes">
        {pedido.resposta ? (
          <img src="/ok.png" alt="Ok" className="icone-ok" />
        ) : (
          <>
            <TiDeleteOutline className="icone-excluir" title="Excluir" onClick={excluirPedido} />
            <FaRegEdit className="icone-responder" title="Responder" onClick={responderPedido} />
          </>
        )}
      </td>
    </tr>
  )
}
