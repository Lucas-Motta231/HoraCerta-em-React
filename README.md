HoraCerta (React)

Versão publicada: https://lucas-motta231.github.io/HoraCerta-em-React/

Aluno: Lucas Motta Poncio
Curso: Engenharia de Software – UTFPR, Campus Dois Vizinhos
Tecnologias: React 18, React Router 6 e Vite

Sobre o projeto

O HoraCerta é uma calculadora de horas trabalhadas. A pessoa informa a entrada, a saída para o intervalo, o retorno e a saída final, e a aplicação mostra na hora o total trabalhado, o tempo de intervalo e o saldo do dia, indicando se houve hora extra ou se faltaram horas.

Este projeto é a reimplementação, em React, da versão feita anteriormente com HTML, CSS e JavaScript puro. O objetivo não foi criar um produto novo, e sim entender como um framework muda a organização de uma aplicação que já funcionava.

Funcionalidades
Cálculo do total trabalhado, do intervalo e do saldo em relação à jornada diária.
Jornada configurável, com atalhos para 6h, 8h e 8h48.
Turnos que passam da meia-noite e dias sem intervalo.
Barra visual que mostra os períodos de trabalho e de intervalo.
Histórico dos dias salvos, com saldo acumulado, edição e remoção.
Aviso de feriado nacional, consultado na BrasilAPI.
Cópia de um resumo do dia para a área de transferência.
Página com explicação de uso e perguntas frequentes.

Os dados ficam apenas no navegador, usando o localStorage. A única consulta externa é à BrasilAPI, que recebe somente o ano da data para informar os feriados. Se ela estiver fora do ar, a calculadora continua funcionando normalmente, apenas sem o aviso de feriado.

Páginas
Calculadora: tela principal, com o formulário e o resultado.
Histórico: lista dos dias salvos e do saldo acumulado.
Como usar: passo a passo, explicação do cálculo e perguntas frequentes.
Página não encontrada: exibida quando o endereço não existe.
Organização do código

O código fica na pasta src e é dividido por responsabilidade:

components: peças reutilizáveis da interface, como campo de formulário, seletor de jornada, resultado, barra do dia, item do histórico, cabeçalho e rodapé.
pages: uma por rota, montando os componentes de cada tela.
hooks: lógica com estado e efeitos, como persistência no localStorage, busca de feriados, mensagens temporárias e título da página.
services: acesso à API de feriados.
utils: funções puras de cálculo, formatação de horários, criação de registros e montagem do resumo.
Incrementos da atividade
Migração para framework: toda a interface foi reescrita como componentes React com Vite. A lógica de cálculo da versão anterior foi reaproveitada.
Componentização: o componente de campo é usado para a data, os quatro horários e a jornada. Os componentes do histórico, dos títulos e das perguntas frequentes também recebem propriedades e são reutilizados.
Estado da aplicação: o estado local da calculadora guarda os dados digitados, e o histórico fica no componente principal e é repassado às páginas por propriedades. O resultado não é armazenado: ele é recalculado a partir do estado a cada atualização da tela.
Efeitos e ciclo de vida: efeitos cuidam de gravar o histórico no navegador, buscar os feriados quando a data muda, apagar mensagens depois de alguns segundos e atualizar o título da página.
Serviços e APIs: a consulta de feriados fica isolada em um serviço, usa fetch com async/await, guarda o resultado em memória para não repetir pedidos e trata falhas sem quebrar a tela.
Navegação: o React Router organiza as páginas, o menu destaca a página ativa e a edição de um dia do histórico leva os dados de volta para a calculadora.
Qualidade e publicação: o projeto é compilado com o Vite e publicado automaticamente no GitHub Pages por um fluxo do GitHub Actions a cada envio para a branch principal.
Decisões
Roteamento por hash: o GitHub Pages não redireciona rotas de aplicações de página única. Com endereços baseados em hash, o site funciona em qualquer subcaminho sem configuração extra.
Estado derivado: na versão em JavaScript puro era preciso chamar funções manualmente para atualizar o resultado. Agora a tela é consequência direta do estado.
Simplicidade: o histórico é compartilhado entre páginas por propriedades, sem biblioteca de estado, porque a aplicação é pequena.
Dados protegidos: registros antigos ou inválidos no armazenamento do navegador são ignorados, para não impedir a aplicação de carregar.
Comparação com a versão em JavaScript puro
Aspecto	JavaScript puro	React
Atualizar a tela	Chamar funções manualmente	A tela é consequência do estado
Reuso de interface	Funções que criam elementos	Componentes com propriedades
Páginas	Uma só	Quatro rotas
Publicação	Copiar arquivos estáticos	Build e deploy automáticos

Para uma aplicação pequena como esta, o React traz mais estrutura do que o problema exige e gera um pacote final maior. Em troca, a interface sempre reflete o estado, os componentes são reaproveitados e o código fica mais fácil de evoluir. Em um projeto maior, esse custo se paga.

Limitações
A BrasilAPI informa apenas feriados nacionais.
A aplicação é uma ferramenta de apoio e não substitui o cartão de ponto: tolerâncias, adicional de horas extras e banco de horas dependem do contrato e da convenção de cada categoria.
Os dados ficam só no navegador. Limpar os dados do site apaga o histórico.
