import { Link, NavLink } from 'react-router-dom';

const LINKS = [
    { para: '/', rotulo: 'Calculadora', exato: true },
    { para: '/historico', rotulo: 'Histórico' },
    { para: '/como-usar', rotulo: 'Como usar' }
];

export default function Cabecalho() {
    return (
        <header className="topo">
            <div className="miolo topo-conteudo">
                <Link to="/" className="marca">
                    Hora<span>Certa</span>
                </Link>
                <nav aria-label="Principal" className="menu">
                    {LINKS.map((link) => (
                        <NavLink
                            key={link.para}
                            to={link.para}
                            end={link.exato}
                            className={({ isActive }) => (isActive ? 'ativo' : undefined)}
                        >
                            {link.rotulo}
                        </NavLink>
                    ))}
                </nav>
            </div>
        </header>
    );
}
