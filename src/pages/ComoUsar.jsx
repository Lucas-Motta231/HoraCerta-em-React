import PerguntaFrequente from '../components/PerguntaFrequente.jsx';
import TituloPagina from '../components/TituloPagina.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export default function ComoUsar() {
    useDocumentTitle('Como usar | HoraCerta');

    return (
        <>
            <TituloPagina titulo="Como usar a calculadora" />

            <div className="conteudo">
                <h2>Passo a passo</h2>
                <ol>
                    <li>Confira a data (ela já vem preenchida com o dia de hoje).</li>
                    <li>Digite a entrada, a saída para o intervalo, o retorno e a saída final.</li>
                    <li>Ajuste a jornada diária ou toque em um dos atalhos (6h, 8h, 8h48).</li>
                    <li>Veja o total trabalhado, o intervalo e o saldo. Toque em "Salvar no histórico" para guardar o dia.</li>
                </ol>

                <h2>Como o cálculo é feito</h2>
                <p>
                    <strong>Total trabalhado</strong> = (saída final − entrada) − intervalo.<br />
                    <strong>Saldo</strong> = total trabalhado − jornada diária. Se for positivo, são horas extras;
                    se for negativo, faltaram horas.
                </p>
                <p>
                    Exemplo: entrada 08:00, intervalo das 12:00 às 13:00 e saída às 17:30 resultam em 8h30 trabalhadas.
                    Com jornada de 8h, o saldo é de +00:30.
                </p>

                <h2>Perguntas frequentes</h2>
                <PerguntaFrequente pergunta="Funciona para turno que passa da meia-noite?">
                    Sim. Quando um horário é menor que o anterior, a calculadora entende que já é o dia seguinte.
                    Exemplo: entrada às 22:00 e saída às 06:00.
                </PerguntaFrequente>
                <PerguntaFrequente pergunta="E se eu não faço intervalo?">
                    Deixe os campos de saída e retorno do intervalo vazios. Só a entrada e a saída final são obrigatórias.
                </PerguntaFrequente>
                <PerguntaFrequente pergunta="Meus dados ficam salvos em algum servidor?">
                    Não. O histórico e as preferências ficam apenas no seu navegador (localStorage). A única consulta
                    externa é à BrasilAPI, para avisar quando a data é feriado nacional, e nela só o ano da data é informado.
                </PerguntaFrequente>
                <PerguntaFrequente pergunta="Isso substitui o cartão de ponto da empresa?">
                    Não. É uma ferramenta de apoio. Tolerâncias, adicional de horas extras e banco de horas dependem do
                    contrato e da convenção da sua categoria.
                </PerguntaFrequente>
            </div>
        </>
    );
}
