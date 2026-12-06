import { podeCompartilhar } from '../services/navegadorService.js';

export default function BotoesAcoes({ onCopiar, onCompartilhar, onLimpar }) {
    return (
        <div className="acoes">
            <button type="submit" className="botao botao-principal">Salvar no histórico</button>
            <button type="button" className="botao" onClick={onCopiar}>Copiar resumo</button>
            {podeCompartilhar() ? (
                <button type="button" className="botao" onClick={onCompartilhar}>Compartilhar</button>
            ) : null}
            <button type="button" className="botao" onClick={onLimpar}>Limpar horários</button>
        </div>
    );
}
