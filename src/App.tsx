import { CardBolo } from "./components/CardBolo";
import { InputPesquisa } from "./components/InputPesquisa";
import type { BoloType } from "./utils/BoloType";
import { useEffect, useState } from "react";
import { useClienteStore } from "./context/ClienteContext";
import './App.css';
import './style.css';


const apiUrl = import.meta.env.VITE_API_URL;

export default function App() {
  const [bolos, setBolos] = useState<BoloType[]>([]);
  const { logaCliente } = useClienteStore();

  useEffect(() => {
    async function buscaDestaques() {
      const response = await fetch(`${apiUrl}/bolos/destaques`);
      const dados = await response.json();
      setBolos(dados);
    }
    buscaDestaques();

    async function buscaCliente(id: string) {
      const response = await fetch(`${apiUrl}/clientes/${id}`);
      const dados = await response.json();
      logaCliente(dados);
    }
    const clienteId = localStorage.getItem("clienteKey");
    if (clienteId) buscaCliente(clienteId);
  }, []);

  const listaBolos = bolos.map(bolo => (
    <CardBolo data={bolo} key={bolo.id} />
  ));

  return (
    <div className="app-container">
      <InputPesquisa setBolos={setBolos} />
      <div className="app-conteudo">
        <h1 className="app-titulo">
          Bolos <span className="app-titulo-destaque">em destaque</span>
        </h1>
        <div className="app-grid">
          {listaBolos}
        </div>
      </div>
    </div>
  );
}
