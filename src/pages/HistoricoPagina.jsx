import { useNavigate } from 'react-router-dom';
import ListaHistorico from '../components/ListaHistorico.jsx';
import Mensagem from '../components/Mensagem.jsx';
import SaldoAcumulado from '../components/SaldoAcumulado.jsx';
import TituloPagina from '../components/TituloPagina.jsx';
import { useHistorico } from '../context/HistoricoContext.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useMensagem } from '../hooks/useMensagem.js';
import { baixarArquivo } from '../services/navegadorService.js';
import { gerarCSV } from '../utils/resumo.js';

export default function HistoricoPagina() {
    useDocumentTitle('Histórico | HoraCerta');

    const { historico, saldoAcumulado, remover, apagarTudo } = useHistorico();
    const [mensagem, mostrarMensagem] = useMensagem();
    const navigate = useNavigate();
    const vazio = historico.length === 0;

    function editar(registro) {
        navigate('/', { state: { registro } });
    }

    function exportar() {
        baixarArquivo('horacerta-historico.csv', '\ufeff' + gerarCSV(historico), 'text/csv;charset=utf-8');
    }

    function apagar() {
        if (!window.confirm('Apagar todo o histórico? Esta ação não pode ser desfeita.')) return;
        apagarTudo();
        mostrarMensagem('Histórico apagado.');
    }

    return (
        <>
            <TituloPagina titulo="Histórico">
                Os dias que você salvou ficam guardados neste navegador.
            </TituloPagina>

            <section className="cartao cartao-historico">
                <div className="historico-topo">
                    <h2>Dias salvos</h2>
                    <SaldoAcumulado minutos={saldoAcumulado} />
                </div>

                <ListaHistorico itens={historico} onEditar={editar} onRemover={remover} />

                <div className="acoes">
                    <button type="button" className="botao" disabled={vazio} onClick={exportar}>Baixar CSV</button>
                    <button type="button" className="botao botao-perigo" disabled={vazio} onClick={apagar}>
                        Apagar histórico
                    </button>
                </div>
                <Mensagem mensagem={mensagem} />
            </section>
        </>
    );
}
