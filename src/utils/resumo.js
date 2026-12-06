import { diaDaSemana, formatarData, formatarDuracao, formatarHorasDecimais } from './tempo.js';

export function montarResumo(dados, calculo) {
    const linhas = [];

    if (dados.data) linhas.push(`${formatarData(dados.data)} (${diaDaSemana(dados.data)})`);

    const horarios = [`Entrada ${dados.entrada}`];
    if (dados.saidaIntervalo) {
        horarios.push(`saída p/ intervalo ${dados.saidaIntervalo}`, `retorno ${dados.retorno}`);
    }
    horarios.push(`saída final ${dados.saidaFinal}`);
    linhas.push(horarios.join(' | '));

    linhas.push(`Trabalhado: ${formatarDuracao(calculo.trabalhado)} (${formatarHorasDecimais(calculo.trabalhado)})`);
    linhas.push(`Intervalo: ${formatarDuracao(calculo.intervalo)} | Jornada: ${formatarDuracao(calculo.jornada)}`);
    linhas.push(`Saldo: ${formatarDuracao(calculo.saldo, true)}`);

    return linhas.join('\n');
}

export function gerarCSV(historico) {
    const cabecalho = [
        'Data', 'Entrada', 'Saída intervalo', 'Retorno', 'Saída final',
        'Trabalhado', 'Intervalo', 'Jornada', 'Saldo'
    ];
    const linhas = historico.map((item) => [
        formatarData(item.data),
        item.entrada,
        item.saidaIntervalo,
        item.retorno,
        item.saidaFinal,
        formatarDuracao(item.trabalhado),
        formatarDuracao(item.intervalo),
        formatarDuracao(item.jornada),
        formatarDuracao(item.saldo, true).replace('−', '-')
    ]);

    return [cabecalho, ...linhas].map((linha) => linha.join(';')).join('\r\n');
}
