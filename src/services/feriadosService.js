import { CHAVES, URL_FERIADOS } from '../config.js';
import { lerStorage, salvarStorage } from './storageService.js';

const requisicoesEmAndamento = new Map();

async function baixarFeriados(ano) {
    const numero = Number(ano);
    if (!Number.isInteger(numero) || numero < 1900 || numero > 2199) return {};

    const guardado = lerStorage(CHAVES.feriados + ano, null);
    if (guardado) return guardado;

    const controle = new AbortController();
    const limite = setTimeout(() => controle.abort(), 6000);

    try {
        const resposta = await fetch(URL_FERIADOS + ano, { signal: controle.signal });
        if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);

        const lista = await resposta.json();
        const mapa = {};
        for (const feriado of lista) {
            mapa[feriado.date] = feriado.name;
        }

        salvarStorage(CHAVES.feriados + ano, mapa);
        return mapa;
    } catch (erro) {
        console.warn(`Não foi possível carregar os feriados de ${ano}:`, erro);
        return {};
    } finally {
        clearTimeout(limite);
    }
}

// Nunca rejeita: em caso de falha devolve {}. Evita pedir o mesmo ano duas vezes ao mesmo tempo.
export function buscarFeriados(ano) {
    if (!requisicoesEmAndamento.has(ano)) {
        const promessa = baixarFeriados(ano).finally(() => requisicoesEmAndamento.delete(ano));
        requisicoesEmAndamento.set(ano, promessa);
    }
    return requisicoesEmAndamento.get(ano);
}
