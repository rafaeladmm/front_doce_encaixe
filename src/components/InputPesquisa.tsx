import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { BoloType } from "../utils/BoloType";
import './InputPesquisa.css';
import '../style.css';

const apiUrl = import.meta.env.VITE_API_URL;

type Inputs = {
    termo: string
}

type InputPesquisaProps = {
    setBolos: React.Dispatch<React.SetStateAction<BoloType[]>>
}

export function InputPesquisa({ setBolos }: InputPesquisaProps) {
    const { register, handleSubmit, reset } = useForm<Inputs>();

    async function enviaPesquisa(data: Inputs) {
        if (data.termo.length < 2) {
            toast.error("Informe, no mínimo, 2 caracteres");
            return;
        }

        const response = await fetch(`${apiUrl}/bolos/pesquisa/${data.termo}`);
        const dados = await response.json();
        setBolos(dados);
    }

    async function mostraDestaques() {
        const response = await fetch(`${apiUrl}/bolos/destaques`);
        const dados = await response.json();
        reset({ termo: "" });
        setBolos(dados);
    }

    return (
        <div className="input-pesquisa-container">
            <form className="input-pesquisa-form" onSubmit={handleSubmit(enviaPesquisa)}>
                <label htmlFor="termo" className="sr-only">Pesquisar</label>
                <div className="input-wrapper">
                    <input
                        type="search"
                        id="termo"
                        className="input-pesquisa"
                        placeholder="Informe modelo, sabor, categoria ou preço máximo"
                        required
                        {...register('termo')}
                    />
                    <button type="submit" className="input-search-btn">
                        <svg className="icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
                        </svg>
                    </button>
                </div>
            </form>
            <button type="button" className="btn-destaques" onClick={mostraDestaques}>
                Exibir Destaques
            </button>
        </div>
    );
}
