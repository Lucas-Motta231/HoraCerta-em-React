import { formatarDuracao, formatarHorasDecimais, situacaoDoSaldo } from '../utils/tempo.js';
import BarraDoDia from './BarraDoDia.jsx';

const TEXTO_SALDO = {
    extra: 'Hora extra',
    falta: 'Saldo negativo',
    ok: 'Jornada cumprida'
};

export default function Resultado({ calculo, horarios }) {
    const ok = calculo.status === 'ok';
    const situacao = ok ? situacaoDoSaldo(calculo.saldo) : 'vazio';

    let aviso = '';
    if (!ok) {
        aviso = calculo.mensagem;
    } else if (calculo.viraDia) {
        aviso = 'Turno atravessa a meia-noite: os horários menores foram considerados no dia seguinte.';
    }

    return (
        <div className="resultado">
            {aviso ? (
                <p className="aviso" data-tipo={calculo.status === 'erro' ? 'erro' : 'info'}>
                    {aviso}
                </p>
            ) : null}

            <div className="total">
                <p className="rotulo">Total trabalhado</p>
                <p className="valor-grande">{ok ? formatarDuracao(calculo.trabalhado) : '--:--'}</p>
                <p className="dica">{ok ? `equivale a ${formatarHorasDecimais(calculo.trabalhado)}` : ''}</p>
            </div>

            <div className="grade-resultado">
                <div>
                    <p className="rotulo">Intervalo</p>
                    <p className="valor">{ok ? formatarDuracao(calculo.intervalo) : '--:--'}</p>
                </div>
                <div>
                    <p className="rotulo">Jornada</p>
                    <p className="valor">{ok ? formatarDuracao(calculo.jornada) : '--:--'}</p>
                </div>
                <div className="saldo" data-estado={situacao} aria-live="polite">
                    <p className="rotulo">Saldo</p>
                    <p className="valor">{ok ? formatarDuracao(calculo.saldo, true) : '--:--'}</p>
                    <p className="dica">{ok ? TEXTO_SALDO[situacao] : ''}</p>
                </div>
            </div>

            {ok ? <BarraDoDia calculo={calculo} inicio={horarios.entrada} fim={horarios.saidaFinal} /> : null}
        </div>
    );
}
