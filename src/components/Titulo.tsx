import { Link } from "react-router-dom";
import { useClienteStore } from "../context/ClienteContext";
import { useNavigate } from "react-router-dom";
import './Titulo.css';
import '../style.css';

export default function Titulo() {
    const { cliente, deslogaCliente } = useClienteStore();
    const navigate = useNavigate();

    function clienteSair() {
        if (confirm("Confirma saída do sistema?")) {
            deslogaCliente();
            if (localStorage.getItem("clienteKey")) {
                localStorage.removeItem("clienteKey");
            }
            navigate("/login");
        }
    }

    const estaLogado = Boolean(cliente && cliente.id);

    return (
        <nav className="titulo-nav">
            <div className="titulo-container">

                {/* Coluna vazia para balancear */}
                <div className="titulo-placeholder" />

                {/* Logo centralizada */}
                <Link to="/" className="titulo-logo">
                    <img src="./logo.png" className="titulo-logo-img" alt="Logo Bolo" />
                </Link>

                {/* Botões à direita */}
                <div className="titulo-links">
                    {estaLogado ? (
                        <>
                            <span className="titulo-cliente-nome">{cliente.nome}</span>
                            <Link to="/minhasPropostas" className="titulo-btn">
                                Minhas Propostas
                            </Link>
                            <span className="titulo-sair" onClick={clienteSair}>
                                Sair
                            </span>
                        </>
                    ) : (
                        <Link to="/login" className="titulo-btn-login">
                            Identifique-se
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
