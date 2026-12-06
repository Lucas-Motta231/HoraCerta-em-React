import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App.jsx';
import { HistoricoProvider } from './context/HistoricoContext.jsx';
import { dataDeHoje } from './utils/tempo.js';

const FLAGS = { v7_startTransition: true, v7_relativeSplatPath: true };

async function renderizar(rota = '/') {
    let resultado;
    await act(async () => {
        resultado = render(
            <MemoryRouter initialEntries={[rota]} future={FLAGS}>
                <HistoricoProvider>
                    <App />
                </HistoricoProvider>
            </MemoryRouter>
        );
    });
    return resultado;
}

function preencherDia() {
    fireEvent.change(screen.getByLabelText('Entrada'), { target: { value: '08:00' } });
    fireEvent.change(screen.getByLabelText('Saída para intervalo'), { target: { value: '12:00' } });
    fireEvent.change(screen.getByLabelText('Retorno do intervalo'), { target: { value: '13:00' } });
    fireEvent.change(screen.getByLabelText('Saída final'), { target: { value: '17:30' } });
}

beforeEach(() => {
    vi.stubGlobal(
        'fetch',
        vi.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve([]) }))
    );
});

afterEach(() => {
    vi.unstubAllGlobals();
});

describe('Calculadora', () => {
    test('mostra orientação antes de preencher', async () => {
        await renderizar();
        expect(screen.getByText('Preencha a entrada e a saída final para ver o cálculo.')).toBeInTheDocument();
        expect(screen.getByText('Total trabalhado').nextSibling).toHaveTextContent('--:--');
    });

    test('calcula total, intervalo e saldo ao digitar', async () => {
        await renderizar();
        preencherDia();

        expect(screen.getByText('08:30')).toBeInTheDocument();
        expect(screen.getByText('equivale a 8,50 h')).toBeInTheDocument();
        expect(screen.getByText('+00:30')).toBeInTheDocument();
        expect(screen.getByText('Hora extra')).toBeInTheDocument();
    });

    test('avisa quando o intervalo está incompleto', async () => {
        await renderizar();
        fireEvent.change(screen.getByLabelText('Entrada'), { target: { value: '08:00' } });
        fireEvent.change(screen.getByLabelText('Saída final'), { target: { value: '17:00' } });
        fireEvent.change(screen.getByLabelText('Saída para intervalo'), { target: { value: '12:00' } });

        expect(screen.getByText(/deixe os dois vazios/)).toBeInTheDocument();
    });

    test('atalho de jornada altera o saldo', async () => {
        const user = userEvent.setup();
        await renderizar();
        preencherDia();

        await user.click(screen.getByRole('button', { name: '8h48' }));
        expect(screen.getByLabelText('Jornada diária')).toHaveValue('08:48');
        expect(screen.getByText('−00:18')).toBeInTheDocument();
    });

    test('lembra horários e jornada depois de recarregar', async () => {
        const primeira = await renderizar();
        preencherDia();
        primeira.unmount();

        await renderizar();
        expect(screen.getByLabelText('Entrada')).toHaveValue('08:00');
        expect(screen.getByLabelText('Saída final')).toHaveValue('17:30');
    });

    test('mostra o feriado devolvido pela API', async () => {
        vi.stubGlobal(
            'fetch',
            vi.fn(() =>
                Promise.resolve({
                    ok: true,
                    json: () => Promise.resolve([{ date: dataDeHoje(), name: 'Feriado de teste', type: 'national' }])
                })
            )
        );
        await renderizar();
        expect(await screen.findByText(/feriado nacional: Feriado de teste/)).toBeInTheDocument();
    });

    test('continua funcionando se a API de feriados falhar', async () => {
        vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('sem rede'))));
        vi.spyOn(console, 'warn').mockImplementation(() => {});
        await renderizar();
        preencherDia();
        expect(await screen.findByText('08:30')).toBeInTheDocument();
    });
});

describe('Histórico', () => {
    test('salva o dia, mostra nos últimos dias e na página de histórico', async () => {
        const user = userEvent.setup();
        await renderizar();
        preencherDia();

        await user.click(screen.getByRole('button', { name: 'Salvar no histórico' }));
        expect(await screen.findByText('Dia salvo no histórico.')).toBeInTheDocument();

        const recentes = screen.getByRole('complementary');
        expect(within(recentes).getAllByText('+00:30')).toHaveLength(2);

        await user.click(screen.getByRole('link', { name: 'Histórico' }));
        expect(screen.getByRole('heading', { level: 1, name: 'Histórico' })).toBeInTheDocument();
        expect(screen.getByText('Saldo acumulado:')).toHaveTextContent('+00:30');
    });

    test('salvar a mesma data duas vezes atualiza o registro', async () => {
        const user = userEvent.setup();
        await renderizar();
        preencherDia();

        await user.click(screen.getByRole('button', { name: 'Salvar no histórico' }));
        fireEvent.change(screen.getByLabelText('Saída final'), { target: { value: '18:30' } });
        await user.click(screen.getByRole('button', { name: 'Salvar no histórico' }));

        expect(await screen.findByText('Registro desta data atualizado.')).toBeInTheDocument();
        expect(screen.getAllByRole('button', { name: 'Remover' })).toHaveLength(1);
    });

    test('remove um registro', async () => {
        const user = userEvent.setup();
        await renderizar();
        preencherDia();
        await user.click(screen.getByRole('button', { name: 'Salvar no histórico' }));

        await user.click(screen.getByRole('button', { name: 'Remover' }));
        expect(screen.queryByRole('button', { name: 'Remover' })).not.toBeInTheDocument();
        expect(screen.getByText(/Nenhum dia salvo ainda/)).toBeInTheDocument();
    });

    test('editar na página de histórico devolve os dados para a calculadora', async () => {
        const user = userEvent.setup();
        await renderizar();
        preencherDia();
        await user.click(screen.getByRole('button', { name: 'Salvar no histórico' }));

        await user.click(screen.getByRole('link', { name: 'Histórico' }));
        await user.click(screen.getByRole('button', { name: 'Editar' }));

        expect(await screen.findByRole('heading', { level: 1, name: 'Calculadora de horas trabalhadas' })).toBeInTheDocument();
        expect(screen.getByLabelText('Saída final')).toHaveValue('17:30');
        expect(await screen.findByText(/Registro carregado/)).toBeInTheDocument();
    });

    test('apagar todo o histórico pede confirmação', async () => {
        const user = userEvent.setup();
        vi.spyOn(window, 'confirm').mockReturnValue(true);
        await renderizar();
        preencherDia();
        await user.click(screen.getByRole('button', { name: 'Salvar no histórico' }));

        await user.click(screen.getByRole('link', { name: 'Histórico' }));
        await user.click(screen.getByRole('button', { name: 'Apagar histórico' }));

        expect(window.confirm).toHaveBeenCalled();
        expect(screen.getByText('Histórico apagado.')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Baixar CSV' })).toBeDisabled();
    });
});

describe('Navegação', () => {
    test('abre a página Como usar pelo menu e atualiza o título do documento', async () => {
        const user = userEvent.setup();
        await renderizar();

        await user.click(screen.getByRole('link', { name: 'Como usar' }));
        expect(screen.getByRole('heading', { level: 1, name: 'Como usar a calculadora' })).toBeInTheDocument();
        expect(document.title).toBe('Como usar | HoraCerta');
    });

    test('rota inexistente mostra página não encontrada', async () => {
        await renderizar('/nao-existe');
        expect(screen.getByRole('heading', { level: 1, name: 'Página não encontrada' })).toBeInTheDocument();
    });

    test('rodapé tem só o link para o site pessoal', async () => {
        await renderizar();
        const rodape = screen.getByRole('contentinfo');
        expect(within(rodape).getByRole('link', { name: 'Site pessoal' })).toBeInTheDocument();
        expect(rodape).toHaveTextContent(/^Site pessoal$/);
    });
});
