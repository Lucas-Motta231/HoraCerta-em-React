import { useCallback, useEffect, useState } from 'react';
import { buscarFeriados } from '../services/feriadosService.js';

export function useFeriados(anos) {
    const [mapas, setMapas] = useState({});
    const chave = [...new Set(anos)].filter(Boolean).sort().join(',');

    useEffect(() => {
        const lista = chave ? chave.split(',') : [];
        let cancelado = false;

        Promise.all(lista.map(buscarFeriados)).then((resultados) => {
            if (cancelado) return;
            setMapas((atual) => {
                const novo = { ...atual };
                lista.forEach((ano, i) => {
                    novo[ano] = resultados[i];
                });
                return novo;
            });
        });

        return () => {
            cancelado = true;
        };
    }, [chave]);

    return useCallback(
        (dataISO) => (dataISO ? mapas[dataISO.slice(0, 4)]?.[dataISO] ?? null : null),
        [mapas]
    );
}
