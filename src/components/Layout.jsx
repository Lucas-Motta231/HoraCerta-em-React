import { Outlet } from 'react-router-dom';
import Cabecalho from './Cabecalho.jsx';
import Rodape from './Rodape.jsx';

export default function Layout() {
    return (
        <>
            <Cabecalho />
            <main className="pagina miolo">
                <Outlet />
            </main>
            <Rodape />
        </>
    );
}
