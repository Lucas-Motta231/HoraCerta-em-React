import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CHAVES, HORARIOS_VAZIOS, JORNADA_PADRAO } from '../config.js';
import BotoesAcoes from '../components/BotoesAcoes.jsx';
import Campo from '../components/Campo.jsx';
import HorariosDoDia from '../components/HorariosDoDia.jsx';
import ListaHistorico from '../components/ListaHistorico.jsx';
import Mensagem from '../components/Mensagem.jsx';
import Resultado from '../components/Resultado.jsx';
import SaldoAcumulado from '../components/SaldoAcumulado.jsx';
import SeletorJornada from '../components/SeletorJornada.jsx';
import TituloPagina from '../components/TituloPagina.jsx';
import { useHistorico } from '../context/HistoricoContext.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useFeriados } from '../hooks/useFeriados.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { useMensagem } from '../hooks/useMensagem.js';
import { compartilharTexto, copiarTexto } from '../services/navegadorService.js';
import { calcular } from '../utils/calculo.js';
import { criarRegistro } from '../utils/registro.js';
import { montarResumo } from '../utils/resumo.js';
import { dataDeHoje, diaDaSemana, formatarDuracao } from '../utils/tempo.js';

export default function Calculadora() {
    useDocumentTitle('Calculadora de Horas Trabalhadas | HoraCerta');

    const [data, setData] = useState(dataDeHoje);
    const [rascunho, setRascunho] = useLocalStorage(CHAVES.rascunho, HORARIOS_VAZIOS);
    const [config, setConfig] = useLocalStorage(CHAVES.config, { jornada: JORNADA_PADRAO });
    const { historico, saldoAcumulado, salvar, remover } = useHistorico();
    const [mensagem, mostrarMensagem] = useMensagem();
    const nomeDoFeriado = useFeriados([data.slice(0, 4)]);
    const location = useLocation();
    const navigate = useNavigate();

    const horarios = useMemo(() => ({ ...HORARIOS_VAZIOS, ...rascunho }), [rascunho]);
    const jornada = config.jornada || JORNADA_PADRAO;
    const dados = useMemo(() => ({ data, ...horarios, jornada }), [data, horarios, jornada]);
    const calculo = useMemo(() => calcular(dados), [dados]);

    const feriado = nomeDoFeriado(data);
    const infoData = data
        ? [diaDaSemana(data), feriado && `feriado nacional: ${feriado}`].filter(Boolean).join(' — ')
        : '';

    function alterarHorario(campo, valor) {
        setRascunho((atual) => ({ ...HORARIOS_VAZIOS, ...atual, [campo]: valor }));
    }

    function limparHorarios() {
        setRascunho(HORARIOS_VAZIOS);
    }

    function carregarRegistro(registro) {
        setData(registro.data);
        setRascunho({
            entrada: registro.entrada,
            saidaIntervalo: registro.saidaIntervalo,
            retorno: registro.retorno,
            saidaFinal: registro.saidaFinal
        });
        setConfig({ jornada: formatarDuracao(registro.jornada) });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        mostrarMensagem('Registro carregado. Altere os horários e salve novamente.');
    }

    // Quando a página do histórico manda um registro para edição (navigate com state)
    useEffect(() => {
        const registro = location.state?.registro;
        if (!registro) return;
        carregarRegistro(registro);
        navigate(location.pathname, { replace: true, state: null });
    }, [location.state]);

    function salvarDia(evento) {
        evento.preventDefault();

        if (calculo.status !== 'ok') {
            mostrarMensagem(calculo.mensagem, 'erro');
            return;
        }
        if (!data) {
            mostrarMensagem('Escolha a data do dia para salvar.', 'erro');
            return;
        }

        const atualizou = salvar(criarRegistro(dados, calculo));
        mostrarMensagem(atualizou ? 'Registro desta data atualizado.' : 'Dia salvo no histórico.');
    }

    async function copiarResumo() {
        if (calculo.status !== 'ok') {
            mostrarMensagem('Preencha os horários antes de copiar.', 'erro');
            return;
        }
        try {
            await copiarTexto(montarResumo(dados, calculo));
            mostrarMensagem('Resumo copiado!');
        } catch {
            mostrarMensagem('Não foi possível copiar automaticamente.', 'erro');
        }
    }

    async function compartilharResumo() {
        if (calculo.status !== 'ok') {
            mostrarMensagem('Preencha os horários antes de compartilhar.', 'erro');
            return;
        }
        try {
            await compartilharTexto('Horas trabalhadas – HoraCerta', montarResumo(dados, calculo));
        } catch (erro) {
            if (erro.name !== 'AbortError') mostrarMensagem('Não foi possível compartilhar.', 'erro');
        }
    }

    return (
        <>
            <TituloPagina titulo="Calculadora de horas trabalhadas">
                Informe entrada, intervalo e saída. O total, as horas extras e o saldo do dia aparecem na hora.
            </TituloPagina>

            <div className="calculadora">
                <section className="cartao" aria-label="Calculadora">
                    <form onSubmit={salvarDia} noValidate>
                        <Campo id="data" rotulo="Data" tipo="date" valor={data} onChange={setData} dica={infoData} />
                        <HorariosDoDia horarios={horarios} onChange={alterarHorario} />
                        <SeletorJornada valor={jornada} onChange={(valor) => setConfig({ jornada: valor })} />

                        <div className="perfuracao" aria-hidden="true" />

                        <Resultado calculo={calculo} horarios={horarios} />

                        <BotoesAcoes
                            onCopiar={copiarResumo}
                            onCompartilhar={compartilharResumo}
                            onLimpar={limparHorarios}
                        />
                        <Mensagem mensagem={mensagem} />
                    </form>
                </section>

                <aside className="cartao recentes" aria-labelledby="titulo-recentes">
                    <div className="historico-topo">
                        <h2 id="titulo-recentes">Últimos dias</h2>
                        <SaldoAcumulado minutos={saldoAcumulado} />
                    </div>
                    <ListaHistorico itens={historico.slice(0, 3)} onEditar={carregarRegistro} onRemover={remover} />
                    {historico.length > 0 ? (
                        <Link to="/historico" className="ver-tudo">Ver todo o histórico</Link>
                    ) : null}
                </aside>
            </div>
        </>
    );
}
