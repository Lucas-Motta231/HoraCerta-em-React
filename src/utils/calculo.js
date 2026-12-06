import { MIN_POR_DIA } from '../config.js';
import { paraMinutos } from './tempo.js';

export function calcular(dados) {
    const entrada = paraMinutos(dados.entrada);
    const saidaIntervalo = paraMinutos(dados.saidaIntervalo);
    const retorno = paraMinutos(dados.retorno);
    const saidaFinal = paraMinutos(dados.saidaFinal);
    const jornada = paraMinutos(dados.jornada);

    if (entrada === null || saidaFinal === null) {
        return { status: 'incompleto', mensagem: 'Preencha a entrada e a saída final para ver o cálculo.' };
    }

    const temIntervalo = saidaIntervalo !== null || retorno !== null;
    if (temIntervalo && (saidaIntervalo === null || retorno === null)) {
        return { status: 'erro', mensagem: 'Preencha a saída e o retorno do intervalo, ou deixe os dois vazios.' };
    }

    if (jornada === null) {
        return { status: 'erro', mensagem: 'Informe a jornada diária.' };
    }

    const marcas = temIntervalo
        ? [entrada, saidaIntervalo, retorno, saidaFinal]
        : [entrada, saidaFinal];
    const sequencia = [];
    let viraDia = false;

    for (let i = 0; i < marcas.length; i++) {
        let valor = marcas[i];
        while (i > 0 && valor < sequencia[i - 1]) {
            valor += MIN_POR_DIA;
            viraDia = true;
        }
        sequencia.push(valor);
    }

    const total = sequencia[sequencia.length - 1] - sequencia[0];
    if (total >= MIN_POR_DIA) {
        return { status: 'erro', mensagem: 'Confira a ordem dos horários: o período passou de 24 horas.' };
    }

    const intervalo = temIntervalo ? sequencia[2] - sequencia[1] : 0;
    const trabalhado = total - intervalo;
    if (trabalhado <= 0) {
        return { status: 'erro', mensagem: 'Confira os horários: o total trabalhado ficou zerado.' };
    }

    const trechos = temIntervalo
        ? [
            { tipo: 'trabalho', minutos: sequencia[1] - sequencia[0] },
            { tipo: 'pausa', minutos: intervalo },
            { tipo: 'trabalho', minutos: sequencia[3] - sequencia[2] }
        ]
        : [{ tipo: 'trabalho', minutos: total }];

    return {
        status: 'ok',
        trabalhado,
        intervalo,
        jornada,
        saldo: trabalhado - jornada,
        trechos,
        viraDia
    };
}
