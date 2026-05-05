# TamperMonkey Scripts

Repositório com scripts desenvolvidos para o **Tampermonkey**, focados em melhorar a experiência de uso no Moodle da UTFPR.

## Scripts disponíveis

### 1. Add Buttons

Adiciona novos botões de navegação no Moodle da UTFPR.

#### Funcionalidades

- Adiciona o botão **Painel**
- Adiciona o botão **Portal do Aluno**
- Insere os botões diretamente na barra de navegação do Moodle
- Abre o Portal do Aluno em uma nova aba

---

### 2. Dark Mode - Moodle UTFPR

Adiciona um tema escuro ao Moodle da UTFPR.

- Funcionalidades
- Altera fundo e textos para cores compatíveis com modo escuro
- Ajusta links, botões, cards, tabelas e formulários
- Aplica estilos em áreas como:
    - página principal
    - barra de navegação
    - rodapé
    - lista de eventos
    - visualização de cursos
    - tabelas e campos de formulário

---

#### Site compatível

```
    https://moodle.utfpr.edu.br/*
```

### Tecnologias utilizadas

- JavaScript
- CSS
- Tampermonkey
- DOM Manipulation

### Como instalar

1. Instale a extensão Tampermonkey no navegador.
2. Abra um dos arquivos *.user.js deste repositório.
3. Clique em Raw.
4. O Tampermonkey deverá reconhecer o script automaticamente.
5. Clique em Instalar.
6. Habilite o script no Tampermonkey
7. Acesse ou atualize o Moodle da UTFPR.

### Estrutura do repositório

```
    TamperMonkey/
    ├── Add Buttons-1.0.user.js
    └── Dark Mode - Moodle UTFPR-1.0.user.js
```

### Limitações

- Os scripts foram criados especificamente para o Moodle da UTFPR.
- Mudanças na estrutura HTML do Moodle podem fazer com que algum script pare de funcionar.
- O script de dark mode funciona de forma geral, porém não cobre 100% dos elementos. Isso ocorre devido à estrutura do próprio Moodle, que em muitos casos utiliza múltiplas `div`s sem semântica clara ou herança consistente de estilos. Como resultado, nem sempre é suficiente aplicar estilos apenas nos elementos pais, exigindo sobrescritas pontuais e podendo gerar inconsistências visuais.

### Autor

Desenvolvido por Gabriel Afini.