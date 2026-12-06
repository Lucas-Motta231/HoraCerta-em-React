import { CAMPOS_HORARIO } from '../config.js';
import Campo from './Campo.jsx';

export default function HorariosDoDia({ horarios, onChange }) {
    return (
        <fieldset>
            <legend>Horários do dia</legend>
            <div className="grade-horarios">
                {CAMPOS_HORARIO.map(({ chave, rotulo }) => (
                    <Campo
                        key={chave}
                        id={`horario-${chave}`}
                        rotulo={rotulo}
                        valor={horarios[chave]}
                        onChange={(valor) => onChange(chave, valor)}
                    />
                ))}
            </div>
            <p className="dica">Sem intervalo? Deixe os dois campos do meio vazios.</p>
        </fieldset>
    );
}
