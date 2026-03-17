// ==UserScript==
// @name         Add Buttons
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Adiciona um botão "Painel" e "Portal do aluno" no Moodle
// @author       You
// @match        https://moodle.utfpr.edu.br/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=edu.br
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // Localiza o elemento antes do qual queremos inserir o botão
    const targetNavItem = document.querySelector('.nav-item > a[href="https://moodle.utfpr.edu.br/course/request.php"]');
    if (!targetNavItem) return; // Garante que o script não dê erro se o elemento não for encontrado

    const targetParent = targetNavItem.closest('.nav-item'); // Seleciona o elemento <li> pai

    // Cria o primeiro item de navegação para o "Painel"
    const newNavItem1 = document.createElement('li');
    newNavItem1.className = 'nav-item';

    // Cria o link "Painel"
    const newNavLink1 = document.createElement('a');
    newNavLink1.className = 'nav-link';
    newNavLink1.href = 'https://moodle.utfpr.edu.br/my/';
    newNavLink1.innerText = 'Painel';

    // Adiciona o link "Painel" ao item de navegação
    newNavItem1.appendChild(newNavLink1);

    // Cria o segundo item de navegação para o "Portal do Aluno"
    const newNavItem2 = document.createElement('li');
    newNavItem2.className = 'nav-item';

    // Cria o link "Portal do Aluno"
    const newNavLink2 = document.createElement('a');
    newNavLink2.className = 'nav-link';
    newNavLink2.href = 'https://sistemas2.utfpr.edu.br/dpls/sistema/aluno02/mpmenu.inicio';
    newNavLink2.innerText = 'Portal do Aluno';
    newNavLink2.target = '_blank';

    // Adiciona o link "Portal do Aluno" ao item de navegação
    newNavItem2.appendChild(newNavLink2);

    // Insere os novos itens de navegação antes do item alvo
    targetParent.parentNode.insertBefore(newNavItem1, targetParent); // Insere o "Painel"
    targetParent.parentNode.insertBefore(newNavItem2, targetParent); // Insere o "Portal do Aluno"
})();


