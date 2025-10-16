import { useAdminStore } from "../context/AdminContext"
import { IoExitOutline } from "react-icons/io5"
import { BiSolidDashboard } from "react-icons/bi"
import { FaUsers } from "react-icons/fa6"
import { BsCashCoin } from "react-icons/bs"
import { FaRegUser } from "react-icons/fa"

import { Link, useNavigate } from "react-router-dom"
import './MenuLateral.css'
import '../style.css';

export function MenuLateral() {
  const navigate = useNavigate()
  const { admin, deslogaAdmin } = useAdminStore()

  function adminSair() {
    if (confirm("Confirma Saída?")) {
      deslogaAdmin()
      navigate("/", { replace: true })
    }
  }

  return (
    <aside className="menu-lateral">
      <div className="menu-lateral-conteudo">

        {/* Logo acima do título */}
        <img src="/logoimg.png" alt="Logo" className="menu-lateral-logo" />

        <h2 className="menu-lateral-titulo">Painel Admin</h2>

        <ul className="menu-lateral-lista">
          <li>
            <Link to="/admin" className="menu-lateral-item">
              <BiSolidDashboard className="menu-lateral-icone" />
              <span>Visão Geral</span>
            </Link>
          </li>
          <li>
            <Link to="/admin/bolos" className="menu-lateral-item">
              <span className="menu-lateral-icone">🍰</span>
              <span>Cadastro de Bolos</span>
            </Link>
          </li>
          <li>
            <Link to="/admin/clientes" className="menu-lateral-item">
              <FaUsers className="menu-lateral-icone" />
              <span>Controle de Clientes</span>
            </Link>
          </li>
          <li>
            <Link to="/admin/pedidos" className="menu-lateral-item">
              <BsCashCoin className="menu-lateral-icone" />
              <span>Controle de Pedidos</span>
            </Link>
          </li>
          {admin.nivel === 3 && (
            <li>
              <Link to="/admin/cadAdmin" className="menu-lateral-item">
                <FaRegUser className="menu-lateral-icone" />
                <span>Cadastro de Admins</span>
              </Link>
            </li>
          )}
          <li>
            <span className="menu-lateral-item menu-lateral-sair" onClick={adminSair}>
              <IoExitOutline className="menu-lateral-icone" />
              <span>Sair do Sistema</span>
            </span>
          </li>
        </ul>
      </div>
    </aside>
  )
}
