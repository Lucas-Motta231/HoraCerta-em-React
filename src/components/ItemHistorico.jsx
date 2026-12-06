import { diaDaSemana, formatarData, formatarDuracao, situacaoDoSaldo } from '../utils/tempo.js';

export default function ItemHistorico({ item, feriado, onEditar, onRemover }) {
    return (
        <li className="item">
            <div className="item-topo">
                <strong className="item-data">{formatarData(item.data)}</strong>
                <span className="item-dia">{diaDaSemana(item.data)}</span>
                {feriado ? <span className="selo">Feriado: {feriado}</span> : null}
            </div>

            <dl className="item-metricas">
                <div>
                    <dt>Trabalhado</dt>
                    <dd>{formatarDuracao(item.trabalhado)}</dd>
                </div>
                <div>
                    <dt>Intervalo</dt>
                    <dd>{formatarDuracao(item.intervalo)}</dd>
                </div>
                <div>
                    <dt>Saldo</dt>
                    <dd data-estado={situacaoDoSaldo(item.saldo)}>{formatarDuracao(item.saldo, true)}</dd>
                </div>
            </dl>

            <div className="item-acoes">
                <button type="button" onClick={() => onEditar(item)}>Editar</button>
                <button type="button" className="remover" onClick={() => onRemover(item.id)}>Remover</button>
            </div>
        </li>
    );
}
