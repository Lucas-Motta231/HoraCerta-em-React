import { formatarDuracao } from '../utils/tempo.js';

export default function BarraDoDia({ calculo, inicio, fim }) {
    const descricao = `Trabalho de ${formatarDuracao(calculo.trabalhado)} e intervalo de ${formatarDuracao(calculo.intervalo)}`;

    return (
        <div className="bloco-linha">
            <div className="linha-dia" role="img" aria-label={descricao}>
                {calculo.trechos.map((trecho, indice) => (
                    <span key={indice} className={trecho.tipo} style={{ flexGrow: trecho.minutos }} />
                ))}
            </div>
            <p className="eixo">
                <span>{inicio}</span>
                <span>{fim}</span>
            </p>
            <p className="legenda">
                <span className="chave chave-trabalho" /> Trabalho
                <span className="chave chave-pausa" /> Intervalo
            </p>
        </div>
    );
}
