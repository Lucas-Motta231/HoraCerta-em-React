export default function TituloPagina({ titulo, children }) {
    return (
        <div className="titulo-pagina">
            <h1>{titulo}</h1>
            {children ? <p>{children}</p> : null}
        </div>
    );
}
