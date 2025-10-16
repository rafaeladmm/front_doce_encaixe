import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Toaster, toast } from 'sonner';
import { useAdminStore } from "./context/AdminContext";
import { useNavigate } from "react-router-dom";
import './AdminLogin.css';
import './style.css';

const apiUrl = import.meta.env.VITE_API_URL;

type Inputs = {
  email: string;
  senha: string;
};

export default function AdminLogin() {
  const { register, handleSubmit, setFocus } = useForm<Inputs>();
  const navigate = useNavigate();
  const { logaAdmin } = useAdminStore();

  useEffect(() => {
    setFocus("email");
  }, [setFocus]);

  async function verificaLogin(data: Inputs) {
    console.log("Iniciando login com dados:", data);

    // Confirma URL da API
    console.log("Tentando POST para:", `${apiUrl}/adminLogin`);

    try {
      const response = await fetch(`${apiUrl}/adminLogin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.email, senha: data.senha })
      });

      console.log("Status da resposta:", response.status);
      const texto = await response.text();
      console.log("Corpo da resposta:", texto);

      // Tenta parsear JSON
      let admin;
      try {
        admin = JSON.parse(texto);
      } catch {
        toast.error("Resposta inválida da API");
        return;
      }

      if (response.ok && admin?.token) {
        console.log("Login OK, admin:", admin);
        logaAdmin(admin);
        navigate("/admin", { replace: true });
      } else if (response.status === 400) {
        toast.error("Login ou senha incorretos");
      } else {
        toast.error("Erro inesperado. Tente novamente mais tarde.");
      }

    } catch (error) {
      console.error("Erro no fetch:", error);
      toast.error("Erro de conexão com o servidor");
    }
  }

  return (
    <main className="admin-login-container">
      <img src="../../fusca.png" alt="Revenda" className="admin-login-logo" />
      <div className="admin-login-box">
        <h1 className="admin-login-title">Admin: Revenda Herbie</h1>
        <form className="admin-login-form" onSubmit={handleSubmit(verificaLogin)}>
          <div className="form-group">
            <label htmlFor="email">E-mail:</label>
            <input type="email" id="email" {...register("email")} required />
          </div>
          <div className="form-group">
            <label htmlFor="senha">Senha:</label>
            <input type="password" id="senha" {...register("senha")} required />
          </div>
          <button type="submit" className="btn-submit">Entrar</button>
        </form>
      </div>
      <Toaster richColors position="top-right" />
    </main>
  );
}
