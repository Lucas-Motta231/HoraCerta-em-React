export function paraMinutos(texto) {
    if (!texto) return null;
    const [horas, minutos] = texto.split(':').map(Number);
    return horas * 60 + minutos;
}

export function formatarDuracao(minutos, comSinal = false) {
    const absoluto = Math.abs(Math.round(minutos));
    const horas = String(Math.floor(absoluto / 60)).padStart(2, '0');
    const resto = String(absoluto % 60).padStart(2, '0');

    let sinal = '';
    if (minutos < 0) {
        sinal = '−';
    } else if (comSinal && absoluto > 0) {
        sinal = '+';
    }
    return `${sinal}${horas}:${resto}`;
}

export function formatarHorasDecimais(minutos) {
    return `${(minutos / 60).toFixed(2).replace('.', ',')} h`;
}

export function dataDeHoje() {
    const agora = new Date();
    const mes = String(agora.getMonth() + 1).padStart(2, '0');
    const dia = String(agora.getDate()).padStart(2, '0');
    return `${agora.getFullYear()}-${mes}-${dia}`;
}

export function formatarData(iso) {
    const [ano, mes, dia] = iso.split('-');
    return `${dia}/${mes}/${ano}`;
}

export function diaDaSemana(iso) {
    const [ano, mes, dia] = iso.split('-').map(Number);
    return new Intl.DateTimeFormat('pt-BR', { weekday: 'long' }).format(new Date(ano, mes - 1, dia));
}

export function situacaoDoSaldo(minutos) {
    if (minutos > 0) return 'extra';
    if (minutos < 0) return 'falta';
    return 'ok';
}
