export function criarRegistro(dados, calculo) {
    return {
        id: Date.now(),
        data: dados.data,
        entrada: dados.entrada,
        saidaIntervalo: dados.saidaIntervalo,
        retorno: dados.retorno,
        saidaFinal: dados.saidaFinal,
        jornada: calculo.jornada,
        trabalhado: calculo.trabalhado,
        intervalo: calculo.intervalo,
        saldo: calculo.saldo
    };
}
