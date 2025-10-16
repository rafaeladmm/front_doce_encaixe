import { useEffect, useState } from "react"
import { useClienteStore } from "./context/ClienteContext"
import type { PedidoType } from "./utils/PedidoType"
import './style.css';
import './MeusPedidos.css'

const apiUrl = import.meta.env.VITE_API_URL

export default function MeusPedidos() {
    const [pedidos, setPedidos] = useState<PedidoType[]>([])
    const { cliente } = useClienteStore()

    useEffect(() => {
        async function buscaDados() {
            if (!cliente.id) return
            const response = await fetch(`${apiUrl}/pedidos/${cliente.id}`)
            const dados = await response.json()
            setPedidos(dados)
        }
        buscaDados()
    }, [cliente.id])

    function dataDMA(data: string) {
        const ano = data.substring(0, 4)
        const mes = data.substring(5, 7)
        const dia = data.substring(8, 10)
        return `${dia}/${mes}/${ano}`
    }

    const pedidosTable = pedidos.map(pedido => (
        <tr key={pedido.id} className="pedido-linha">
            <th className="pedido-bolo">
                <p><b>{pedido.bolo.nome} ({pedido.bolo.sabor})</b></p>
                <p>Peso: {pedido.bolo.peso}g - R$: {Number(pedido.bolo.preco).toLocaleString("pt-br", { minimumFractionDigits: 2 })}</p>
            </th>
            <td className="pedido-foto">
                <img src={pedido.bolo.foto} alt={`Foto do Bolo ${pedido.bolo.nome}`} />
            </td>
            <td className="pedido-descricao">
                <p><b>{pedido.mensagem}</b></p>
                <p><i>Enviado em: {dataDMA(pedido.createdAt)}</i></p>
            </td>
            <td className="pedido-resposta">
                {pedido.resposta ?
                    <>
                        <p><b>{pedido.resposta}</b></p>
                        <p><i>Respondido em: {dataDMA(pedido.updatedAt as string)}</i></p>
                    </> :
                    <i>Aguardando...</i>
                }
            </td>
        </tr>
    ))

    return (
        <section className="minhas-propostas-container">
            <h1 className="titulo-principal">
                Listagem de <span className="destaque">Meus Pedidos</span>
            </h1>

            {pedidos.length === 0 ?
                <h2 className="nenhuma-proposta">
                    Ah... Você ainda não fez pedidos dos nossos bolos. 🙄
                </h2>
                :
                <table className="propostas-tabela">
                    <thead>
                        <tr>
                            <th>Bolo</th>
                            <th>Foto</th>
                            <th>Descrição</th>
                            <th>Resposta</th>
                        </tr>
                    </thead>
                    <tbody>
                        {pedidosTable}
                    </tbody>
                </table>
            }
        </section>
    )
}
