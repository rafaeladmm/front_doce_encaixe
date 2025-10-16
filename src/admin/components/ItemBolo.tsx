import { TiDeleteOutline } from "react-icons/ti"
import { FaRegStar, FaStar } from "react-icons/fa" // ✅ Importei a estrela cheia

import type { BoloType } from "../../utils/BoloType"
import { useAdminStore } from "../context/AdminContext"
import './ItemBolo.css'
import '../style.css';

type ItemBoloProps = {
  bolo: BoloType;
  bolos: BoloType[];
  setBolos: React.Dispatch<React.SetStateAction<BoloType[]>>;
}

const apiUrl = import.meta.env.VITE_API_URL

export default function ItemBolo({ bolo, bolos, setBolos }: ItemBoloProps) {
  const { admin } = useAdminStore()

  async function excluirBolo() {
    if (!admin || admin.nivel === 1) {
      alert("Você não tem permissão para excluir bolos")
      return
    }

    if (confirm(`Confirma a exclusão do bolo "${bolo.nome}"?`)) {
      const response = await fetch(`${apiUrl}/bolos/${bolo.id}`, {
        method: "DELETE",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${admin.token}`
        },
      })

      if (response.status === 200) {
        const bolosAtualizados = bolos.filter(x => x.id !== bolo.id)
        setBolos(bolosAtualizados)
        alert("Bolo excluído com sucesso")
      } else {
        alert("Erro... Bolo não foi excluído")
      }
    }
  }

  async function alterarDestaque() {
    const response = await fetch(`${apiUrl}/bolos/destacar/${bolo.id}`, {
      method: "PATCH",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${admin.token}`
      },
    })

    if (response.status === 200) {
      const bolosAtualizados = bolos.map(x => {
        if (x.id === bolo.id) {
          return { ...x, destaque: !x.destaque }
        }
        return x
      })
      setBolos(bolosAtualizados)
    }
  }

  return (
    <tr className={`item-bolo-row ${bolo.destaque ? 'destaque' : ''}`}>
      <td className="bolo-foto">
        <img src={bolo.foto} alt={`Foto do ${bolo.nome}`} />
      </td>
      <td>{bolo.nome}</td>
      <td>{bolo.sabor}</td>
      <td>R$ {Number(bolo.preco).toLocaleString("pt-br", { minimumFractionDigits: 2 })}</td>
      <td>{bolo.peso} kg</td>
      <td className="bolo-acoes">
        <TiDeleteOutline className="icone-excluir" title="Excluir" onClick={excluirBolo} />

        {bolo.destaque ? (
          <FaStar
            className="icone-destaque destaque-ativo"
            title="Remover destaque"
            onClick={alterarDestaque}
          />
        ) : (
          <FaRegStar
            className="icone-destaque"
            title="Destacar"
            onClick={alterarDestaque}
          />
        )}
      </td>
    </tr>
  )
}
