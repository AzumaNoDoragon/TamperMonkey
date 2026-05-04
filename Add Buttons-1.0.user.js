// ==UserScript==
// @name         Add Buttons
// @namespace    http://tampermonkey.net/
// @version      2.0
// @description  Adiciona um botão "Painel" e "Portal do aluno" no Moodle
// @author       Gabriel Afini
// @match        https://moodle.utfpr.edu.br/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const target = document.querySelector('.nav-item > a[href="https://moodle.utfpr.edu.br/course/request.php"]');
    if (!target) return;

    const parent = target.closest('.nav-item');
    const container = parent.parentNode;

    const links = [
        { text: 'Painel', href: 'https://moodle.utfpr.edu.br/my/' },
        { text: 'Portal do Aluno', href: 'https://sistemas2.utfpr.edu.br/dpls/sistema/aluno02/mpmenu.inicio', target: '_blank' }
    ];

    links.forEach(({ text, href, target: tg }) => {
        const li = document.createElement('li');
        li.className = 'nav-item';

        const a = document.createElement('a');
        a.className = 'nav-link';
        a.href = href;
        a.innerText = text;
        if (tg) a.target = tg;

        li.appendChild(a);
        container.insertBefore(li, parent);
    });
})();
