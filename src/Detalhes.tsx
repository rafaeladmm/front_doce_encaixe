import type { BoloType } from "./utils/BoloType";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useClienteStore } from "./context/ClienteContext";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import './Detalhes.css';

const apiUrl = import.meta.env.VITE_API_URL;

type Inputs = { mensagem: string };

export default function Detalhes() {
  const params = useParams();
  const [bolo, setBolo] = useState<BoloType>();
  const { cliente } = useClienteStore();
  const { register, handleSubmit, reset } = useForm<Inputs>();

  useEffect(() => {
    async function buscaDados() {
      const response = await fetch(`${apiUrl}/bolos/${params.boloId}`);
      const dados = await response.json();
      setBolo(dados);
    }
    buscaDados();
  }, [params.boloId]);

  async function enviaPedido(data: Inputs) {
    try {
      const response = await fetch(`${apiUrl}/pedidos`, {
        headers: { "Content-Type": "application/json" },
        method: "POST",
        body: JSON.stringify({
          clienteId: cliente.id,
          boloId: Number(params.boloId),
          mensagem: data.mensagem,
        }),
      });

      if (response.status === 201) {
        toast.success("Obrigado! Seu pedido foi enviado com sucesso.");
        reset();
      } else {
        toast.error("Erro... Não foi possível enviar seu pedido.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Erro de conexão com o servidor.");
    }
  }

  return (
    <section className="detalhes-container">
      <img
        src={bolo?.foto}
        alt={`Foto do Bolo ${bolo?.nome}`}
        className="detalhes-imagem"
      />
      <div className="detalhes-info">
        <h2 className="detalhes-titulo">
          {bolo?.nome} - {bolo?.sabor}
        </h2>

        <div className="detalhes-cards">
          <div className="detalhes-card">🍰 Categoria: {bolo?.categoria.nome}</div>
          <div className="detalhes-card">⚖️ Peso: {bolo?.peso} kg</div>
          <div className="detalhes-card">💰 Preço: R$ {Number(bolo?.preco).toLocaleString("pt-br", { minimumFractionDigits: 2 })}</div>
        </div>

        {bolo?.descricao && <p className="detalhes-descricao">{bolo.descricao}</p>}

        {cliente.id ? (
          <>
            <h3>🙂Você pode fazer um pedido para este bolo!</h3>
            <form onSubmit={handleSubmit(enviaPedido)}>
              <input
                type="text"
                value={`${cliente.nome} (${cliente.email})`}
                disabled
                readOnly
                className="detalhes-cliente"
              />
              <textarea
                {...register("mensagem")}
                placeholder="Descreva seu pedido"
                required
                className="detalhes-textarea"
              />
              <button type="submit" className="detalhes-btn">
                Enviar Pedido
              </button>
            </form>
          </>
        ) : (
          <h2>✨ Gostou? Identifique-se e faça um pedido!</h2>
        )}
      </div>
    </section>
  );
}
