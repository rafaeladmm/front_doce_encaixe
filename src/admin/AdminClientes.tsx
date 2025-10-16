import { useEffect, useState } from "react";
import { TiDeleteOutline } from "react-icons/ti";
import { toast } from "sonner";
import { useAdminStore } from "./context/AdminContext";
import type { ClienteType } from "../utils/ClienteType";
import './AdminClientes.css';
import './style.css';

const apiUrl = import.meta.env.VITE_API_URL;

export default function AdminClientes() {
  const [clientes, setClientes] = useState<ClienteType[]>([]);
  const { admin } = useAdminStore();

  useEffect(() => {
    async function getClientes() {
      const response = await fetch(`${apiUrl}/clientes`, {
        headers: {
          Authorization: `Bearer ${admin.token}`
        }
      });
      const dados = await response.json();
      setClientes(dados);
    }
    getClientes();
  }, [admin]);

  async function excluirCliente(id: string) {
    if (!confirm("Deseja realmente excluir este cliente?")) return;

    const response = await fetch(`${apiUrl}/clientes/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${admin.token}`,
        "Content-Type": "application/json"
      }
    });

    if (response.status === 200) {
      setClientes(clientes.filter(c => c.id !== id));
      toast.success("Cliente excluído com sucesso!");
    } else {
      toast.error("Erro ao excluir cliente.");
    }
  }

  return (
    <div className="admin-clientes-container">
      <h1 className="admin-clientes-title mt-24">Controle de Clientes</h1>
      <table className="admin-clientes-table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {clientes.map(cliente => (
            <tr key={cliente.id}>
              <td>{cliente.nome}</td>
              <td>{cliente.email}</td>
              <td>
                <TiDeleteOutline
                  className="icone-excluir"
                  title="Excluir"
                  onClick={() => excluirCliente(cliente.id)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
