import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'  // CSS global
import './style.css'

// Páginas de cliente
import App from './App.tsx'
import Login from './Login.tsx'
import Detalhes from './Detalhes.tsx'
import MeusPedidos from './MeusPedidos.tsx'
import CadCliente from './CadCliente.tsx'

// Páginas do Admin
import AdminLayout from './admin/AdminLayout.tsx'
import AdminLogin from './admin/AdminLogin.tsx'
import AdminDashboard from './admin/AdminDashboard.tsx'
import AdminBolos from './admin/AdminBolos.tsx'
import AdminNovoBolo from './admin/AdminNovoBolo.tsx'
import AdminPedidos from './admin/AdminPedido.tsx'
import AdminCadAdmin from './admin/AdminCadAdmin.tsx'

// Layout geral do cliente
import Layout from './Layout.tsx'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'

// Rotas do sistema
const rotas = createBrowserRouter([
  // Rotas de Admin
  {
    path: "/adminLogin",
    element: <AdminLogin />,   // login do admin sem layout
  },
  {
    path: "/admin",
    element: <AdminLayout />,  // layout do admin
    children: [
      { index: true, element: <AdminDashboard /> },        // /admin
      { path: "bolos", element: <AdminBolos /> },         // /admin/bolos
      { path: "bolos/novo", element: <AdminNovoBolo /> }, // /admin/bolos/novo
      { path: "pedidos", element: <AdminPedidos /> },     // /admin/pedidos
      { path: "cadAdmin", element: <AdminCadAdmin /> },   // /admin/cadAdmin
    ],
  },
  // Rotas de Cliente
  {
    path: '/',
    element: <Layout />,         // layout geral do cliente
    children: [
      { index: true, element: <App /> },                   // /
      { path: 'login', element: <Login /> },              // /login
      { path: 'detalhes/:boloId', element: <Detalhes /> },// /detalhes/:boloId
      { path: 'minhasPropostas', element: <MeusPedidos /> }, // /minhasPropostas
      { path: 'cadCliente', element: <CadCliente /> },    // /cadCliente
    ],
  },
])

// Renderização da aplicação
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={rotas} />
  </StrictMode>,
)
