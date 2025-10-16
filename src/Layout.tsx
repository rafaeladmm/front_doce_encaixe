import Titulo from './components/Titulo'
import { Outlet } from 'react-router-dom'
import { Toaster } from 'sonner'
import './Layout.css'
import './style.css';


export default function Layout() {
  return (
    <div className="layout-container">
      <Titulo />
      <main className="layout-main">
        <Outlet />
      </main>
      <Toaster richColors position="top-center" />
    </div>
  )
}
