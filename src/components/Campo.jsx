export default function Campo({ id, rotulo, tipo = 'time', valor, onChange, dica, children }) {
    return (
        <div className="campo">
            <label htmlFor={id}>{rotulo}</label>
            <input
                type={tipo}
                id={id}
                name={id}
                value={valor}
                onChange={(evento) => onChange(evento.target.value)}
            />
            {dica ? <p className="dica">{dica}</p> : null}
            {children}
        </div>
    );
}
