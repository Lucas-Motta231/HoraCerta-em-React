export const LINK_SITE_PESSOAL = 'https://lucas-motta231.github.io/pagina-css-lucas/';

export const CHAVES = {
    config: 'horacerta.config',
    rascunho: 'horacerta.rascunho',
    historico: 'horacerta.historico',
    feriados: 'horacerta.feriados.'
};

export const MAX_HISTORICO = 90;
export const MIN_POR_DIA = 24 * 60;
export const URL_FERIADOS = 'https://brasilapi.com.br/api/feriados/v1/';

export const JORNADA_PADRAO = '08:00';

export const ATALHOS_JORNADA = [
    { valor: '06:00', rotulo: '6h' },
    { valor: '08:00', rotulo: '8h' },
    { valor: '08:48', rotulo: '8h48' }
];

export const CAMPOS_HORARIO = [
    { chave: 'entrada', rotulo: 'Entrada' },
    { chave: 'saidaIntervalo', rotulo: 'Saída para intervalo' },
    { chave: 'retorno', rotulo: 'Retorno do intervalo' },
    { chave: 'saidaFinal', rotulo: 'Saída final' }
];

export const HORARIOS_VAZIOS = {
    entrada: '',
    saidaIntervalo: '',
    retorno: '',
    saidaFinal: ''
};
