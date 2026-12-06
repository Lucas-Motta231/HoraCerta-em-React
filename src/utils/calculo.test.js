import { calcular } from './calculo.js';
import { formatarDuracao } from './tempo.js';

const base = {
    entrada: '08:00',
    saidaIntervalo: '12:00',
    retorno: '13:00',
    saidaFinal: '17:30',
    jornada: '08:00'
};

describe('calcular', () => {
    test('dia normal com hora extra', () => {
        const r = calcular(base);
        expect(r.status).toBe('ok');
        expect(formatarDuracao(r.trabalhado)).toBe('08:30');
        expect(formatarDuracao(r.intervalo)).toBe('01:00');
        expect(formatarDuracao(r.saldo, true)).toBe('+00:30');
    });

    test('saldo negativo', () => {
        const r = calcular({ ...base, saidaFinal: '16:00' });
        expect(formatarDuracao(r.saldo, true)).toBe('−01:00');
    });

    test('jornada cumprida', () => {
        const r = calcular({ ...base, saidaFinal: '17:00' });
        expect(r.saldo).toBe(0);
    });

    test('sem intervalo', () => {
        const r = calcular({ ...base, saidaIntervalo: '', retorno: '', saidaFinal: '16:00' });
        expect(r.status).toBe('ok');
        expect(r.intervalo).toBe(0);
        expect(formatarDuracao(r.trabalhado)).toBe('08:00');
    });

    test('turno que passa da meia-noite', () => {
        const r = calcular({
            entrada: '22:00',
            saidaIntervalo: '02:00',
            retorno: '03:00',
            saidaFinal: '07:00',
            jornada: '08:00'
        });
        expect(r.status).toBe('ok');
        expect(r.viraDia).toBe(true);
        expect(formatarDuracao(r.trabalhado)).toBe('08:00');
    });

    test('campos obrigatórios ausentes', () => {
        expect(calcular({ ...base, saidaFinal: '' }).status).toBe('incompleto');
    });

    test('intervalo preenchido pela metade', () => {
        expect(calcular({ ...base, retorno: '' }).status).toBe('erro');
    });

    test('horários fora de ordem (mais de 24 h)', () => {
        expect(calcular({ ...base, retorno: '11:55' }).status).toBe('erro');
    });

    test('entrada igual à saída', () => {
        const r = calcular({ entrada: '08:00', saidaIntervalo: '', retorno: '', saidaFinal: '08:00', jornada: '08:00' });
        expect(r.status).toBe('erro');
    });
});
