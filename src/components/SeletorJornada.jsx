import { ATALHOS_JORNADA } from '../config.js';
import Campo from './Campo.jsx';

export default function SeletorJornada({ valor, onChange }) {
    return (
        <Campo id="jornada" rotulo="Jornada diária" valor={valor} onChange={onChange}>
            <div className="atalhos" role="group" aria-label="Jornadas comuns">
                {ATALHOS_JORNADA.map((atalho) => (
                    <button
                        key={atalho.valor}
                        type="button"
                        aria-pressed={atalho.valor === valor}
                        onClick={() => onChange(atalho.valor)}
                    >
                        {atalho.rotulo}
                    </button>
                ))}
            </div>
        </Campo>
    );
}
