export default function Mensagem({ mensagem }) {
    return (
        <p className="mensagem" role="status" aria-live="polite" data-tipo={mensagem?.tipo}>
            {mensagem?.texto}
        </p>
    );
}
