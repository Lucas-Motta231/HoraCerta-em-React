export default function PerguntaFrequente({ pergunta, children }) {
    return (
        <details>
            <summary>{pergunta}</summary>
            <p>{children}</p>
        </details>
    );
}
