// ==UserScript==
// @name         Dark Mode - Moodle UTFPR
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Adiciona um dark mode ao Moodle da UTFPR
// @author       GabrielAfini
// @match        https://moodle.utfpr.edu.br/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // Estilos para o dark mode
    const darkStyle = `
        /* Estilo geral de fundo e texto */
        body, html {
        background-color: #121212 !important;
        color: #e0e0e0 !important;
        }
        /* Estilo das áreas de conteúdo */
        .region-main, .block, .card, .navbar, .page-footer, .region-main-box {
            background-color: #1e1e1e;
            color: #e0e0e0;
        }
        /* Ajustes para links gerais */
        a {
            color: #bb86fc !important;
        }
        a:hover {
            color: #ff79c6 !important;
        }
        /* Modificar campos de input */
        input, select, textarea, .form-control {
            background-color: #333;
            color: #fff;
            border: 1px solid #444;
        }
        /* Estilo para botões */
        button, .btn, .btn-primary, .btn-secondary, .urlselect{
            background-color: #3700b3 !important;
            color: #e0e0e0 !important;
            border: 1px solid #444;
            border-color: #3700b3 !important;
        }
        /* Estilo para cada item da lista de eventos */
        .list-group-item.timeline-event-list-item {
            background-color: #1e1e1e;
            color: #e0e0e0;
            border: 0;
            padding-top: 10px;
            padding-bottom: 5px;
        }
        /* Estilo do nome do evento */
        .event-name-container {
            color: #e0e0e0; /* Texto claro */
        }
        /* Cor do título do evento (link) */
        .event-name-container a {
            color: #bb86fc; /* Cor do link */
            text-decoration: none; /* Remover sublinhado */
        }
        /* Cor do título ao passar o mouse */
        .event-name-container a:hover {
            color: #ff79c6; /* Cor do link quando o mouse passa */
        }
        /* Cor da data do evento */
        .timeline-name small {
            color: #bbb; /* Cor mais clara para a data */
        }
        /* Separador de eventos (linha) */
        .pt-2.border-bottom {
            border-bottom: 1px solid #444; /* Cor escura para a linha separadora */
        }
        /* Estilo para os links dentro do rodapé */
        #page-footer .footer-support-link a {
            color: #bb86fc; /* Cor de destaque (roxa) para os links */
            text-decoration: none; /* Remover sublinhado */
        }

        /* Cor do link quando o mouse passa sobre ele */
        #page-footer .footer-support-link a:hover {
            color: #ffffff; /* Cor do link ao passar o mouse */
            text-decoration: underline; /* Sublinhado ao passar o mouse */
        }
        /* Ajuste para os elementos internos do rodapé */
        #course-footer {
            margin-top: 10px; /* Adiciona espaço acima do conteúdo de cursos no rodapé */
        }

        /* Estilo para o texto pequeno ou links adicionais */
        #page-footer small {
            color: #bbb; /* Cor do texto pequeno ou links adicionais */
        }
        /* Ajustar os links dentro da região principal */
        #region-main a {
            color: #bb86fc; /* Cor de links no modo escuro */
        }

        #region-main a:hover {
            color: #ff79c6; /* Cor dos links ao passar o mouse */
        }
        .container-fluid.p-0 a:hover, #courses-view a:hover {
            color: #ff79c6; /* Cor dos links ao passar o mouse */
        }
        /* Estilo para links dentro do div com id "courses-view" */
        #courses-view-6745344f0d6dd6745344f0660b14 a {
            color: #bb86fc; /* Cor de links no modo escuro */
        }
        #courses-view-6745344f0d6dd6745344f0660b14 a:hover {
            color: #ff79c6; /* Cor dos links ao passar o mouse */
        }
        /* Ajuste para bordas dentro do div específico */
        #courses-view-6745344f0d6dd6745344f0660b14 {
            border: 1px solid #444; /* Borda escura */
        }
        /* Estilo para o contêiner com o id "paged-content-container-0" */
        #paged-content-container-0 {
            background-color: #1e1e1e; /* Fundo escuro */
            color: #e0e0e0; /* Texto claro */
        }
        /* Estilo para o contêiner de página "page-container-0" */
        #page-container-0 {
            background-color: #1e1e1e; /* Fundo escuro */
            color: #e0e0e0; /* Texto claro */
        }
        /* Estilo para links dentro desses contêineres */
        #paged-content-container-0 a,
        #page-container-0 a {
            color: #bb86fc; /* Cor de links no modo escuro */
        }
        #paged-content-container-0 a:hover,
        #page-container-0 a:hover {
            color: #ff79c6; /* Cor dos links ao passar o mouse */
        }
        /* Ajuste de bordas e outros elementos visuais */
        #paged-content-container-0,
        #page-container-0 {
            border: 1px solid #444; /* Borda escura */
        }
        /* Caso haja listas ou blocos internos, aplicar o tema de dark mode também */
        #paged-content-container-0 .list-group,
        #page-container-0 .list-group {
            background-color: #1e1e1e; /* Fundo escuro */
            color: #e0e0e0; /* Texto claro */
        }
        /* Estilo para itens de lista específicos (usando a classe list-group-item) */
        .list-group-item.course-listitem {
            background-color: #1e1e1e; /* Fundo escuro */
            color: #e0e0e0; /* Cor de texto clara */
        }
        /* Estilo para o rodapé (footer) */
        footer, #page-footer {
            background-color: #1e1e1e !important; /* Fundo escuro */
            color: #e0e0e0 !important; /* Texto claro */
        }
        footer a, #page-footer a {
            color: #bb86fc !important; /* Cor de links no rodapé */
        }

        footer a:hover, #page-footer a:hover {
            color: #ff79c6 !important; /* Cor dos links ao passar o mouse */
        }
        /* Estilo de cabeçalho e barra de navegação lateral */
        #header, .navbar, .side-nav, .nav-sidebar {
            background-color: #121212 !important;
            color: #e0e0e0 !important;
        }
        .form-control, .input-group-text, .activity-header {
            background-color: #333 !important;
            color: #e0e0e0 !important;
            border: 1px solid #444 !important;
        }
        /* Estilo para as laterais da página */
        #page-wrapper {
            background-color: #121212 !important;
        }
        /* Estilo para a caixa principal */
        .box, .login-container {
            background-color: #1e1e1e; /* Fundo escuro para a caixa */
            border: 1px solid #333; /* Borda mais suave */
        }

        /* Estilo da tabela */
        table.generaltable {
            width: 100%;
            border-collapse: collapse; /* Para não deixar bordas duplas */
        }

        /* Estilo para as células da tabela (th e td) */
        th.cell.c0, td.cell.c1 {
            background-color: #333; /* Fundo mais escuro para células */
            color: #e0e0e0; /* Texto claro para contraste */
            border: 1px solid #444; /* Borda suave e escura */
            padding: 8px; /* Adiciona espaçamento interno */
        }

        /* Estilo para a célula de "Status de envio" */
        td.cell.c1.lastcol {
            background-color: #444; /* Cor de fundo para a última coluna */
        }

        /* Estilo específico para a célula de "Status da avaliação" */
        td.submissionnotgraded.cell.c1.lastcol {
            background-color: #555; /* Cor de fundo específica */
        }

        /* Estilo para a linha da última célula */
        tr.lastrow th.cell.c0, tr.lastrow td.cell.c1 {
            background-color: #444; /* Fundo escuro para a linha final */
        }

        /* Quando o mouse passa sobre as células, podemos alterar a cor */
        th.cell.c0:hover, td.cell.c1:hover {
            background-color: #555; /* Cor mais clara quando passar o mouse */
        }

        /* Estilo para bordas e destacar o texto */
        th.cell.c0 {
            font-weight: bold; /* Destaca os títulos */
        }
        /* Alterar a cor dos links do menu de navegação */
        #nav-drawer a {
            color: #bb86fc;
        }
         #nav-drawer a:hover {
            color: #ff79c6;
        }

        /* Melhorando a cor do texto dentro do menu de navegação */
        .nav-drawer-toggle {
            color: #ffffff;
        }
        /* Modificar a cor de tabelas */
        table, .generaltable {
            background-color: #1e1e1e;
            color: #e0e0e0;
        }
        th, td {
            border: 1px solid #444;
        }
        /* Estilo para a lista de eventos */
        .list-group.list-group-flush {
            background-color: #1e1e1e;
            border: none;
            color: #e0e0e0;
        }
        /* Estilo do botão de ação */
        .timeline-action-button .event-action a {
            background-color: #333; /* Fundo escuro do botão */
            color: #fff; /* Texto claro no botão */
            border: 1px solid #444; /* Borda do botão */
            padding: 5px 10px; /* Ajuste de padding */
            text-decoration: none; /* Remover sublinhado */
        }
        /* Cor do botão ao passar o mouse */
        .timeline-action-button .event-action a:hover {
            background-color: #444; /* Fundo um pouco mais claro */
            border-color: #555; /* Borda mais clara */
        }
        /* Estilo para o rodapé no dark mode */
        #page-footer {
            background-color: #222; /* Cor escura para o fundo do rodapé */
            color: #e0e0e0; /* Cor clara para o texto no rodapé */
        }
        /* Estilo adicional para o container do rodapé */
        #page-footer .footer-dark-inner {
            padding: 20px; /* Espaçamento interno no rodapé */
        }
        /* Estilo para a área de conteúdo principal (região) */
        #region-main-box, #region-main {
            background-color: #1e1e1e; /* Fundo escuro para o conteúdo */
            color: #e0e0e0; /* Texto claro */
        }
        /* Garantir que as seções dentro de #region-main também sigam o estilo escuro */
        #region-main .region-main-content {
            background-color: #1e1e1e; /* Fundo escuro para as seções internas */
            color: #e0e0e0; /* Texto claro */
        }
        /* Ajuste de bordas, se necessário */
        #region-main-box, #region-main {
            border: 1px solid #444; /* Borda escura para contraste */
        }
        /* Estilo para o container principal (container-fluid) */
        .container-fluid.p-0 {
            background-color: #1e1e1e; /* Fundo escuro para o container */
            color: #e0e0e0; /* Texto claro */
        }
        /* Estilo para a visualização de cursos (#courses-view) */
        #courses-view {
            background-color: #1e1e1e; /* Fundo escuro para a área de visualização de cursos */
            color: #e0e0e0; /* Texto claro */
        }
        /* Ajuste para links dentro do container e visualização de cursos */
        .container-fluid.p-0 a, #courses-view a {
            color: #bb86fc; /* Cor de links no modo escuro */
        }
        /* Garantir que as bordas dentro do container sejam escurecidas */
        .container-fluid.p-0, #courses-view {
            border: 1px solid #444; /* Borda escura */
        }
        /* Estilo para o div específico com o id "courses-view" */
        #courses-view-6745344f0d6dd6745344f0660b14 {
            background-color: #1e1e1e; /* Fundo escuro */
            color: #e0e0e0; /* Texto claro */
        }
        /* Ajuste para as áreas internas ou listas, caso existam */
        #courses-view-6745344f0d6dd6745344f0660b14 .list-group,
        #courses-view-6745344f0d6dd6745344f0660b14 .block {
            background-color: #1e1e1e; /* Fundo escuro para listas ou blocos dentro */
            color: #e0e0e0; /* Texto claro */
        }
    `;

    const styleElement = document.createElement("style");
    styleElement.textContent = darkStyle;
    document.head.appendChild(styleElement);
})();
