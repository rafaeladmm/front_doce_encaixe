import './AdminDashboard.css'
import { useEffect, useState } from "react";
import { VictoryPie, VictoryLabel, VictoryTheme } from "victory";

const apiUrl = import.meta.env.VITE_API_URL;

type graficoCategoriaType = { categoria: string; num: number }
type graficoClienteType = { cidade: string; num: number }
type geralDadosType = { clientes: number; bolos: number; pedidos: number }

export default function AdminDashboard() {
  const [bolosCategoria, setBolosCategoria] = useState<graficoCategoriaType[]>([])
  const [clientesCidade, setClientesCidade] = useState<graficoClienteType[]>([])
  const [dados, setDados] = useState<geralDadosType>({} as geralDadosType)

  useEffect(() => {
    async function fetchDados() {
      const geraisRes = await fetch(`${apiUrl}/dashboard/gerais`).then(r => r.json())
      setDados(geraisRes)

      const bolosRes = await fetch(`${apiUrl}/dashboard/bolosCategoria`).then(r => r.json())
      setBolosCategoria(bolosRes)

      const clientesRes = await fetch(`${apiUrl}/dashboard/clientesCidade`).then(r => r.json())
      setClientesCidade(clientesRes)
    }
    fetchDados()
  }, [])

  const listaBolosCategoria = bolosCategoria.map(item => ({ x: item.categoria, y: item.num }))
  const listaClientesCidade = clientesCidade.map(item => ({ x: item.cidade, y: item.num }))

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Visão Geral do Sistema</h2>

      <div className="dashboard-cards">
        <div className="card card-clientes">
          <span className="card-number">{dados.clientes}</span>
          <p className="card-label">Nº Clientes</p>
        </div>
        <div className="card card-bolos">
          <span className="card-number">{dados.bolos}</span>
          <p className="card-label">Nº Bolos</p>
        </div>
        <div className="card card-pedidos">
          <span className="card-number">{dados.pedidos}</span>
          <p className="card-label">Nº Pedidos</p>
        </div>
      </div>

      <div className="dashboard-graficos">
        <div className="grafico-wrapper">
          <VictoryPie
            width={400}
            height={400}
            data={listaBolosCategoria}
            innerRadius={60}
            labelRadius={90}
            theme={VictoryTheme.material}
            colorScale={['#E56773', '#FEE29B', '#6B3E26', '#422e30']}
            style={{
              labels: { fontSize: 12, fill: "#6B3E26", fontFamily: "quicksand", fontWeight: "bold" }
            }}
          />
          <VictoryLabel
            textAnchor="middle"
            style={{ fontSize: 20, fill: "#6B3E26", fontFamily: "quicksand", fontWeight: "extrabold" }}
            x={200}
            y={200}
            text={["Bolos", " por Categoria"]}
          />
        </div>

        <div className="grafico-wrapper">
          <VictoryPie
            width={400}
            height={400}
            data={listaClientesCidade}
            innerRadius={60}
            labelRadius={90}
            theme={VictoryTheme.material}
            colorScale={['#E56773', '#FEE29B', '#6B3E26', '#422e30']}
            style={{
              labels: { fontSize: 12, fill: "#6B3E26", fontFamily: "quicksand", fontWeight: "extrabold" }
            }}
          />
          <VictoryLabel
            textAnchor="middle"
            style={{ fontSize: 20, fill: "#6B3E26", fontFamily: "quicksand", fontWeight: "bold" }}
            x={200}
            y={200}
            text={["Clientes", " por Cidade"]}
          />
        </div>
      </div>
    </div>
  )
}
