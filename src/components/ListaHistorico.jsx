import { useFeriados } from '../hooks/useFeriados.js';
import ItemHistorico from './ItemHistorico.jsx';

export default function ListaHistorico({ itens, onEditar, onRemover }) {
    const nomeDoFeriado = useFeriados(itens.map((item) => item.data.slice(0, 4)));

    if (itens.length === 0) {
        return <p className="dica">Nenhum dia salvo ainda. Use "Salvar no histórico" para registrar o cálculo.</p>;
    }

    return (
        <ul className="lista-historico">
            {itens.map((item) => (
                <ItemHistorico
                    key={item.id}
                    item={item}
                    feriado={nomeDoFeriado(item.data)}
                    onEditar={onEditar}
                    onRemover={onRemover}
                />
            ))}
        </ul>
    );
}
