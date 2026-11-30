# Portfólio - Rafael Visconcini

Portfólio pessoal feito com **HTML, CSS e JavaScript puro**.

## Páginas

| Página | Conteúdo |
|--------|----------|
| `index.html` | Apresentação, foto de perfil, redes sociais, áreas de atuação e projetos em destaque |
| `sobre.html` | Quem sou, linha do tempo e barras de habilidades |
| `projetos.html` | Cards de projetos com filtro por categoria |
| `contato.html` | Formas de contato e formulário com validação |

## Estrutura

```
Portfolio/
├── index.html
├── sobre.html
├── projetos.html
├── contato.html
├── css/style.css   (um único CSS para todas as páginas)
├── js/script.js    (um único JS para todas as páginas)
└── img/            (foto de perfil e favicon)
```

## Conceitos utilizados

**HTML**
- Tags semânticas: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`/`figcaption`, `time`, `address`, `dl`/`dt`/`dd`
- Listas (`ul`, `ol`), formulário (`fieldset`, `legend`, `label`, `input`, `select`, `textarea`, `checkbox`)
- Links externos (`target="_blank"`), `mailto:`, imagens com `alt`, atributos `data-*`

**CSS**
- Variáveis (`:root`) e tema claro/escuro
- Google Fonts, `text-shadow`, degradê em texto, `text-transform`
- Seletores de descendência, filho (`>`), irmão adjacente (`+`), atributo (`[type="email"]`), pseudo-classes (`:hover`, `:focus`, `:nth-child`) e pseudo-elementos (`::before`, `::after`)
- Flexbox e Grid
- `position`: `relative`, `absolute`, `sticky` e `fixed`
- `transition` e animações com `@keyframes` (surgir, flutuar, girar, piscar, tremer)
- Responsividade com `@media`

**JavaScript (manipulação do DOM)**
- Menu marcando a página atual e menu hambúrguer no celular
- Troca de tema claro/escuro salva no `localStorage`
- Efeito de digitação no título
- Contadores animados com `setInterval`
- Barras de habilidade preenchidas pelo `data-nivel`
- Filtro de projetos por categoria
- Validação do formulário, contador de caracteres e mensagem criada com `createElement`
- Botão "voltar ao topo" e ano atual no rodapé

## Como abrir

Basta abrir o `index.html` no navegador, ou acessar pelo GitHub Pages.
