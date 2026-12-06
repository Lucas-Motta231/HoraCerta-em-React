import { createContext, useCallback, useContext, useMemo } from 'react';
import { CHAVES, MAX_HISTORICO } from '../config.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

const HistoricoContext = createContext(null);

export function HistoricoProvider({ children }) {
    const [armazenado, setHistorico] = useLocalStorage(CHAVES.historico, []);
    const historico = useMemo(() => (Array.isArray(armazenado) ? armazenado : []), [armazenado]);

    const salvar = useCallback(
        (registro) => {
            const jaExistia = historico.some((item) => item.data === registro.data);
            setHistorico((atual) => {
                const lista = Array.isArray(atual) ? atual : [];
                return [...lista.filter((item) => item.data !== registro.data), registro]
                    .sort((a, b) => b.data.localeCompare(a.data))
                    .slice(0, MAX_HISTORICO);
            });
            return jaExistia;
        },
        [historico, setHistorico]
    );

    const remover = useCallback(
        (id) => setHistorico((atual) => atual.filter((item) => item.id !== id)),
        [setHistorico]
    );

    const apagarTudo = useCallback(() => setHistorico([]), [setHistorico]);

    const saldoAcumulado = useMemo(
        () => historico.reduce((soma, item) => soma + item.saldo, 0),
        [historico]
    );

    const valor = useMemo(
        () => ({ historico, saldoAcumulado, salvar, remover, apagarTudo }),
        [historico, saldoAcumulado, salvar, remover, apagarTudo]
    );

    return <HistoricoContext.Provider value={valor}>{children}</HistoricoContext.Provider>;
}

export function useHistorico() {
    const contexto = useContext(HistoricoContext);
    if (!contexto) throw new Error('useHistorico deve ser usado dentro de HistoricoProvider');
    return contexto;
}
