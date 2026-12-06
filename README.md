# HoraCerta – Projeto final (React)

**Aluno:** Lucas Motta Poncio
**Curso:** Engenharia de Software – UTFPR, Campus Dois Vizinhos
**Tecnologias:** React 18, React Router 6, Vite, Vitest e Testing Library

Refatoração do Projeto 2 (calculadora de horas trabalhadas em HTML, CSS e JavaScript puro) para React. O objetivo não foi criar um produto novo, e sim ver como o framework muda a organização de uma aplicação que já funcionava.

## Funcionalidades mantidas

- Cálculo de total trabalhado, intervalo e saldo (hora extra ou negativo) com jornada configurável.
- Turno que passa da meia-noite e dia sem intervalo.
- Histórico com saldo acumulado, edição, remoção e exportação em CSV.
- Aviso de feriado nacional via BrasilAPI (`fetch`, `async/await`, `Promise.all`).
- Copiar resumo (Clipboard), compartilhar (Web Share, quando suportado) e baixar CSV (Blob).
- Dados no `localStorage`, com as **mesmas chaves** da versão anterior: quem usou a versão em JS puro no mesmo endereço mantém o histórico.

## Como executar

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm test         # 24 testes automatizados
npm run build    # versão de produção na pasta dist/
npm run preview  # testa o build localmente
```

## Estrutura

```
src/
├── main.jsx                 ponto de entrada (Router + Provider)
├── App.jsx                  tabela de rotas
├── config.js                constantes (chaves, atalhos, campos)
├── components/              Cabecalho, Rodape, Layout, Campo, HorariosDoDia, SeletorJornada,
│                            Resultado, BarraDoDia, ListaHistorico, ItemHistorico, ...
├── pages/                   Calculadora, HistoricoPagina, ComoUsar, NaoEncontrada
├── context/                 HistoricoContext (estado compartilhado entre páginas)
├── hooks/                   useLocalStorage, useFeriados, useMensagem, useDocumentTitle
├── services/                feriadosService (API), storageService, navegadorService
└── utils/                   calculo, tempo, resumo, registro (funções puras)
```

## Incrementos da atividade

| Incremento | Onde aparece |
|---|---|
| 1. Migração para framework | Toda a interface foi reescrita como componentes React com Vite; a lógica de cálculo (`utils/calculo.js`) foi reaproveitada |
| 2. Componentização | `Campo` é usado para data, quatro horários e jornada (props `id`, `rotulo`, `tipo`, `valor`, `onChange` e `children`); `ListaHistorico` e `ItemHistorico` são reutilizados em duas páginas; `PerguntaFrequente` e `TituloPagina` também recebem props |
| 3. Estado | `useState` para a data, `useLocalStorage` para horários e jornada, `Context` para o histórico. O resultado **não é guardado**: é derivado com `useMemo(() => calcular(dados))` |
| 4. Efeitos e ciclo de vida | `useEffect` em `useLocalStorage` (persistir), `useFeriados` (buscar feriados com limpeza para evitar atualização após desmontar), `useMensagem` (temporizador com cleanup), `useDocumentTitle` e na `Calculadora` (receber registro enviado pela rota para edição) |
| 5. Serviços e APIs | `feriadosService` concentra `fetch`, cache em `localStorage`, tempo limite com `AbortController` e remoção de requisições duplicadas; `useFeriados` usa `Promise.all` para os anos do histórico |
| 6. Navegação | React Router: `/` (calculadora), `/historico`, `/como-usar` e rota `*` para página não encontrada; `NavLink` marca a página ativa; `navigate` com `state` leva o registro do histórico para edição |
| 7. Qualidade e publicação | Código separado por responsabilidade, 24 testes (cálculo e interface), build de produção com Vite e deploy automático com GitHub Actions |

## Decisões

- **HashRouter:** o GitHub Pages não sabe redirecionar rotas de SPA. Com `HashRouter` (endereços como `#/historico`) o site funciona em qualquer subcaminho, sem configuração extra. Por isso o Vite usa `base: './'`.
- **Estado derivado:** na versão antiga havia um objeto `estado.calculo` e chamadas manuais a `atualizarResultado()`. Agora o cálculo é recalculado a partir do estado a cada render.
- **Context só para o histórico:** é o único dado usado por mais de uma página. O resto fica no estado local da página.

## Publicação no GitHub Pages

1. Crie um repositório no GitHub e envie o projeto para a branch `main` (não envie `node_modules` nem `dist`: o `.gitignore` já cuida disso).
2. Em **Settings → Pages**, em **Source**, escolha **GitHub Actions**.
3. A cada `push` na `main`, o workflow `.github/workflows/deploy.yml` roda `npm ci`, `npm test`, `npm run build` e publica a pasta `dist`. Se um teste falhar, o site não é atualizado.
4. O site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.
5. Antes de publicar, troque o endereço em `src/config.js` (`LINK_SITE_PESSOAL`) pelo link do site pessoal. O rodapé tem só esse hyperlink.

## Comparação com a versão em JavaScript puro

| Aspecto | JavaScript puro | React |
|---|---|---|
| Arquivos | 3 (`index.html`, `style.css`, `script.js`) | 34 arquivos de código (`.js`/`.jsx`) + CSS |
| Linhas | 953 (HTML 198 + JS 755, com comentários) | 1.025 de JS/JSX, sem testes |
| Manipulação direta do DOM | 56 linhas (`querySelector`, `createElement`, `textContent`, `dataset`...) | Só em `navegadorService` (copiar e baixar arquivo) e em `document.title` |
| Atualizar a tela | Chamar funções à mão (`atualizarResultado()`, `renderizarHistorico()`) | A tela é consequência do estado |
| Reuso de interface | Funções que criam elementos | Componentes com props |
| Eventos do histórico | Delegação de eventos com `data-acao` | `onClick` com callbacks recebidos por props |
| Páginas | Uma só | 4 rotas |
| Testes | Verificação manual | 24 automatizados (Vitest + Testing Library) |
| Publicação | Copiar arquivos estáticos | Build + deploy automático |
| Tamanho entregue | ≈ 46 kB sem compressão (HTML + CSS + JS) | ≈ 194 kB sem compressão (≈ 64 kB com gzip) |

**Leitura da comparação:** para uma calculadora pequena, o React entrega mais estrutura do que o problema exige e deixa o pacote final cerca de quatro vezes maior. Em troca, a interface sempre reflete o estado, os componentes são reutilizados, a navegação e os testes ficam naturais e o código é mais fácil de crescer. Em um projeto maior, esse custo se paga.

## Limitações

- A BrasilAPI só informa feriados **nacionais**. Se estiver fora do ar, a calculadora funciona normalmente, sem o aviso.
- Ferramenta de apoio: tolerâncias, adicional de horas extras e banco de horas dependem do contrato e da convenção da categoria.
- Os dados ficam só no navegador; limpar os dados do site apaga o histórico (por isso existe o CSV).
