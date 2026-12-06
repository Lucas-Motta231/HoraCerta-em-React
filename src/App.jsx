import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Calculadora from './pages/Calculadora.jsx';
import ComoUsar from './pages/ComoUsar.jsx';
import HistoricoPagina from './pages/HistoricoPagina.jsx';
import NaoEncontrada from './pages/NaoEncontrada.jsx';

export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<Calculadora />} />
                <Route path="historico" element={<HistoricoPagina />} />
                <Route path="como-usar" element={<ComoUsar />} />
                <Route path="*" element={<NaoEncontrada />} />
            </Route>
        </Routes>
    );
}
