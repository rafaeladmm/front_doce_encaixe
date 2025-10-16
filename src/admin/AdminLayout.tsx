import { Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import { Toaster } from 'sonner';
import { useAdminStore } from "./context/AdminContext";
import { useNavigate } from "react-router-dom";

import { MenuLateral } from './components/MenuLateral';
import './AdminLayout.css';
import './style.css';

export default function AdminLayout() {
  const { admin } = useAdminStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (Object.keys(admin).length === 0) {
      navigate("/admin/login", { replace: true });
    }
  }, [admin, navigate]);

  if (Object.keys(admin).length === 0) {
    return null;
  }

  return (
    <div className="admin-layout">
      <MenuLateral />
      <main className="admin-content">
        {/* Aqui qualquer rota filha, como /admin/clientes, será renderizada */}
        <Outlet />
      </main>
      <Toaster richColors position="top-right" />
    </div>
  );
}
