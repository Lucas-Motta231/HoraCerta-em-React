import { formatarDuracao, situacaoDoSaldo } from '../utils/tempo.js';

export default function SaldoAcumulado({ minutos }) {
    return (
        <p className="saldo-acumulado">
            Saldo acumulado: <strong data-estado={situacaoDoSaldo(minutos)}>{formatarDuracao(minutos, true)}</strong>
        </p>
    );
}
