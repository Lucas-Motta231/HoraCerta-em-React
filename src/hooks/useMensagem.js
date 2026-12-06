import { useCallback, useEffect, useState } from 'react';

export function useMensagem(duracao = 4000) {
    const [mensagem, setMensagem] = useState(null);

    useEffect(() => {
        if (!mensagem) return undefined;
        const temporizador = setTimeout(() => setMensagem(null), duracao);
        return () => clearTimeout(temporizador);
    }, [mensagem, duracao]);

    const mostrar = useCallback((texto, tipo = 'ok') => {
        setMensagem({ texto, tipo });
    }, []);

    return [mensagem, mostrar];
}
