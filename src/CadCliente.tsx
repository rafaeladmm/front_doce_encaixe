import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import './CadCliente.css';

type Inputs = {
  nome: string;
  email: string;
  cidade: string;
  senha: string;
  senha2: string;
};

const apiUrl = import.meta.env.VITE_API_URL;

export default function CadCliente() {
  const { register, handleSubmit } = useForm<Inputs>();

  async function cadastraCliente(data: Inputs) {
    if (data.senha !== data.senha2) {
      toast.error("Erro... Senha e Confirme Senha precisam ser iguais");
      return;
    }

    const response = await fetch(`${apiUrl}/clientes`, {
      headers: { "Content-Type": "application/json" },
      method: "POST",
      body: JSON.stringify({
        nome: data.nome,
        cidade: data.cidade,
        email: data.email,
        senha: data.senha
      })
    });

    console.log(response);
    if (response.status === 201) {
      toast.success("Ok! Cadastro realizado com sucesso...");
      // navigate("/login");
    } else {
      toast.error("Erro... Não foi possível realizar o cadastro");
    }
  }

  return (
    <section className="cadcliente-section">
      <div className="cadcliente-wrapper">
        <div className="cadcliente-card">
          <div className="cadcliente-header">
            <h1 className="cadcliente-title">Cadastro de Cliente</h1>
          </div>
          <form className="cadcliente-form" onSubmit={handleSubmit(cadastraCliente)}>
            <div className="input-group">
              <label htmlFor="nome">Nome:</label>
              <input
                type="text"
                id="nome"
                placeholder="Seu nome completo"
                required
                {...register("nome")}
              />
            </div>
            <div className="input-group">
              <label htmlFor="email">E-mail:</label>
              <input
                type="email"
                id="email"
                placeholder="nome@gmail.com"
                required
                {...register("email")}
              />
            </div>
            <div className="input-group">
              <label htmlFor="cidade">Cidade:</label>
              <input
                type="text"
                id="cidade"
                placeholder="Sua cidade"
                required
                {...register("cidade")}
              />
            </div>
            <div className="input-group">
              <label htmlFor="senha">Senha de Acesso:</label>
              <input
                type="password"
                id="senha"
                placeholder="••••••••"
                required
                {...register("senha")}
              />
            </div>
            <div className="input-group">
              <label htmlFor="senha2">Confirme a Senha:</label>
              <input
                type="password"
                id="senha2"
                placeholder="••••••••"
                required
                {...register("senha2")}
              />
            </div>
            <button type="submit" className="btn-primary">
              Criar sua Conta
            </button>
            <p className="cadcliente-login-text">
              Já possui uma conta?{" "}
              <Link to="/login" className="cadcliente-login-link">
                Faça Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
