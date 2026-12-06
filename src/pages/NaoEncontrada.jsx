import { Link } from 'react-router-dom';
import TituloPagina from '../components/TituloPagina.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export default function NaoEncontrada() {
    useDocumentTitle('Página não encontrada | HoraCerta');

    return (
        <>
            <TituloPagina titulo="Página não encontrada">
                O endereço que você abriu não existe.
            </TituloPagina>
            <Link to="/">Voltar para a calculadora</Link>
        </>
    );
}
