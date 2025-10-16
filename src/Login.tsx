import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { useClienteStore } from "./context/ClienteContext"
import { useAdminStore } from "./admin/context/AdminContext"
import './Login.css'

type Inputs = {
    email: string
    senha: string
    manter: boolean
}

const apiUrl = import.meta.env.VITE_API_URL

export default function Login() {
    const { register, handleSubmit } = useForm<Inputs>()    
    const { logaCliente } = useClienteStore()
    const { logaAdmin } = useAdminStore()
    const navigate = useNavigate()

    async function verificaLogin(data: Inputs) {
        try {
            let response = await fetch(`${apiUrl}/clientes/login`, {
                headers: { "Content-Type": "application/json" },
                method: "POST",
                body: JSON.stringify({ email: data.email, senha: data.senha })
            })
            
            if (response.ok) {
                const cliente = await response.json()
                logaCliente(cliente)
                if (data.manter) localStorage.setItem("clienteKey", cliente.id)
                else localStorage.removeItem("clienteKey")
                navigate("/")
                return
            }

            response = await fetch(`${apiUrl}/adminLogin`, {
                headers: { "Content-Type": "application/json" },
                method: "POST",
                body: JSON.stringify({ email: data.email, senha: data.senha })
            })

            if (response.ok) {
                const admin = await response.json()
                logaAdmin(admin)
                navigate("/admin")
                return
            }

            toast.error("Login ou senha incorretos")
        } catch (error) {
            console.error(error)
            toast.error("Erro de conexão com o servidor")
        }
    }

    return (
        <section className="login-container">
            <div className="login-card">
                <div className="login-card-inner">
                    <h1 className="login-title">Dados de Acesso</h1>
                    <form className="login-form" onSubmit={handleSubmit(verificaLogin)}>
                        <div className="login-field">
                            <label htmlFor="email">Seu e-mail</label>
                            <input type="email" id="email" placeholder="seuemail@exemplo.com" required {...register("email")} />
                        </div>
                        <div className="login-field">
                            <label htmlFor="password">Senha de Acesso</label>
                            <input type="password" id="password" placeholder="••••••••" required {...register("senha")} />
                        </div>
                        <div className="login-options">
                            <div className="login-remember">
                                <input id="remember" type="checkbox" {...register("manter")} />
                                <label htmlFor="remember">Manter Conectado</label>
                            </div>
                            <a href="#" className="login-forgot">Esqueceu sua senha?</a>
                        </div>
                        <button type="submit" className="login-btn">Entrar</button>
                        <p className="login-footer">
                            Ainda não possui conta? <Link to="/cadCliente" className="login-link">Cadastre-se</Link>
                        </p>
                    </form>
                </div>
            </div>
        </section>
    )
}
