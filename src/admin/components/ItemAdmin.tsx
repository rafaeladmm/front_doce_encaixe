import { TiDeleteOutline } from "react-icons/ti"
import { FaListOl } from "react-icons/fa6"
import { useAdminStore } from "../context/AdminContext"
import type { AdminType } from "../../utils/AdminType"
import './ItemAdmin.css'
import '../style.css';

type ItemAdminProps = {
  adminLinha: AdminType
  admins: AdminType[]
  setAdmins: React.Dispatch<React.SetStateAction<AdminType[]>>
}

const apiUrl = import.meta.env.VITE_API_URL

export default function ItemAdmin({ adminLinha, admins, setAdmins }: ItemAdminProps) {
  const { admin } = useAdminStore()

  async function excluirAdmin() {
    if (!admin || admin.nivel === 1) {
      alert("Você não tem permissão para excluir admins")
      return
    }

    if (confirm(`Confirma a exclusão de ${adminLinha.nome}?`)) {
      const response = await fetch(`${apiUrl}/admins/${adminLinha.id}`, {
        method: "DELETE",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${admin.token}`
        },
      })

      if (response.status === 200) {
        const adminsAtualizados = admins.filter(x => x.id !== adminLinha.id)
        setAdmins(adminsAtualizados)
        alert("Admin excluído com sucesso")
      } else {
        alert("Erro... Admin não foi excluído")
      }
    }
  }

  async function alterarNivel() {
    const nivelStr = prompt(`Novo Nível do Admin ${adminLinha.nome}? (1 a 5)`)
    if (!nivelStr) return

    const nivel = Number(nivelStr)
    if (nivel < 1 || nivel > 5) {
      alert("Erro... Nível deve ser entre 1 e 5")
      return
    }

    const response = await fetch(`${apiUrl}/admins/nivel/${adminLinha.id}/${nivel}`, {
      method: "PATCH",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${admin.token}`
      },
    })

    if (response.status === 200) {
      const adminsAtualizados = admins.map(x => x.id === adminLinha.id ? { ...x, nivel } : x)
      setAdmins(adminsAtualizados)
      alert("Nível atualizado com sucesso")
    } else {
      alert("Erro ao alterar nível do admin")
    }
  }

  return (
    <tr className="item-admin-tr">
      <td className="item-admin-td">{adminLinha.nome}</td>
      <td className="item-admin-td">{adminLinha.email}</td>
      <td className="item-admin-td">{adminLinha.nivel}</td>
      <td className="item-admin-td item-admin-actions">
        <TiDeleteOutline 
          className="icon icon-delete" 
          title="Excluir"
          onClick={excluirAdmin} 
        />
        <FaListOl 
          className="icon icon-edit" 
          title="Alterar Nível"
          onClick={alterarNivel} 
        />
      </td>
    </tr>
  )
}
