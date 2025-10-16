import { Link } from "react-router-dom"
import type { BoloType } from "../utils/BoloType"
import './CardBolo.css'  
import '../style.css';

export function CardBolo({ data }: { data: BoloType }) {
    return (
        <div className="card-bolo">
            <img className="card-bolo-img" src={data.foto} alt={`Foto de ${data.nome}`} />
            <div className="card-bolo-body">
                <h5 className="card-bolo-title">
                    {data.categoria.nome} - {data.nome}
                </h5>
                <p className="card-bolo-preco">
                    Preço R$: {Number(data.preco).toLocaleString("pt-br", { minimumFractionDigits: 2 })}
                </p>
                <p className="card-bolo-peso">
                    Peso: {Number(data.peso).toLocaleString("pt-br", { minimumFractionDigits: 2 })} kg
                </p>
                {data.descricao && (
                    <p className="card-bolo-descricao">
                        {data.descricao}
                    </p>
                )}
                <Link to={`/detalhes/${data.id}`} className="card-bolo-btn">
                    Ver Detalhes
                    <svg className="card-bolo-btn-icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 5h12m0 0L9 1m4 4L9 9" />
                    </svg>
                </Link>
            </div>
        </div>
    )
}
