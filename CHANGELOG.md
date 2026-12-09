# Changelog & Documentação Técnica — Pasta Mocidade Zuriel

## Organização do repositório — 09/12/2026

- O README identifica as entradas do aplicativo, a pasta oficial no Drive, os documentos técnicos e o painel de membros como uma aplicação separada.
- As pastas `Letras Musicas/` e `Letras Musicas 2/`, `HOme.css` e `letra.css` foram retiradas da árvore ativa. O aplicativo já carrega o acervo pela rota do hinário, pelos dados versionados e pelo Firestore. As páginas antigas e seus estilos continuam acessíveis no histórico a partir do commit `9a36160`.
- A cópia do acervo anterior no Google Drive fica em `G:\Meu Drive\PROJETOS\MEU PORTIFOLIO\sistema-igreja-zuriel - Arquivo legado`.

- **Pasta Oficial (Google Drive):** `G:\Meu Drive\PROJETOS\MEU PORTIFOLIO\sistema-igreja-zuriel\`
- **URL de Produção (Vercel):** https://pastamocidade.vercel.app/#home
- **Repositório GitHub:** `gustavohenriquemm/sistema-igreja-zuriel`

---

## Cards Natalinos Completos, Remoção de "Hinos do Congresso" e Animações — 07/12/2026
- **Como estava antes:** Os 4 cards de acesso rápido ainda usavam as imagens cinzas antigas do Congresso, a página de Hinos da Mocidade ainda exibia a caixa destacada "Congresso Zuriel — Hinos do Congresso" e as páginas internas mantinham o estilo anterior.
- **O que foi alterado:**
  - `img/natal-card-mocidade.jpg`, `img/natal-card-biblia.jpg`, `img/natal-card-ebd.jpg`, `img/natal-card-calendario.jpg` (novos): 4 fotografias natalinas luminosas geradas para substituir 100% das imagens antigas dos cards na `HomePage.js`.
  - `src/pages/HymnalPage.js`: Removida a seção destacada "Hinos do Congresso" — todos os hinos (113, 117, 118, etc.) agora ficam normalmente na lista geral.
  - `styles/christmas.css`: Adicionadas animações suaves de entrada em cascata nos cards e mini-cards, flutuação sutil na logo do banner, e estilização natalina clara completa nas páginas internas (Hinos, Bíblia, EBD, Calendário) com `padding-top` ajustado para as luzinhas nunca sobreporem o título.
  - `index.html`, `css/style.css`, `js/script.js`, `src/app.js`, `service-worker.js`: Atualizados para `v=20261207-natal3` e cache `igreja-zuriel-v125`.
- **Verificação:** Deploy Vercel (`success`) e capturas reais da Home (cards natalinos) e da página de Hinos da Mocidade (sem caixa de Congresso).

## Edição de Natal Luminosa com Banner "Feliz Natal" e Fundo Nevado Claro — 07/12/2026
- **Como estava antes:** A primeira versão natalina ficou escura demais (fundo preto/vinho pesado) e o banner principal era apenas um degradê sem fotografia festiva.
- **O que foi alterado:**
  - `img/natal-banner-home.jpg` (novo): Gerado banner fotográfico luminoso de Natal em vermelho festivo, bokeh dourado, ramos de pinheiro, frutas vermelhas e bolas douradas.
  - `img/natal-fundo.jpg` (novo): Gerada foto de fundo clara, nevada e iluminada (branco-creme com pinheiro nevado nos cantos e luzes douradas suaves).
  - `styles/christmas.css` & `src/pages/HomePage.js`: Tema completamente clareado — topbar vermelho natalino vibrante, banner principal **"Feliz Natal!"** com a logo oficial da **Mocidade Zuriel** em destaque, mini-cards e eventos em branco fosco com bordas douradas e alto contraste, e neve com sombra suave em `christmasSnow.js`.
  - `index.html`, `css/style.css`, `js/script.js`, `src/app.js` & `service-worker.js`: Atualizados para `v=20261207-natal2` e cache `igreja-zuriel-v124`.
- **Verificação:** Deploy Vercel (`success`), conferência visual no computador e celular.

## Edição de Natal com Neve e Logo Oficial Mocidade Zuriel — 07/12/2026
- **Como estava antes:** O site exibia o banner e atalhos do Congresso de Outubro (`congresso-banner.png`, `03 e 04/10`, `Mateus 5:6`), com fundo escuro simples sem neve nem ambientação natalina.
- **O que foi alterado:**
  - `img/logo-mocidade-zuriel.jpg` (novo): Adicionada a logo oficial enviada da **Mocidade Zuriel**, mantida em destaque na barra superior, no menu lateral e no banner principal da Home.
  - `styles/christmas.css` (novo) & `css/style.css`: Aplicada paleta natalina elegante (carmesim profundo, verde pinheiro e dourado da chama da logo), cordão sutil de luzinhas natalinas piscando abaixo da topbar e acabamento dourado nos cards de acesso rápido e eventos.
  - `src/utils/christmasSnow.js` (novo) & `src/app.js`: Adicionada neve suave caindo em Canvas 60 FPS (`#christmasSnowCanvas`, `pointer-events: none`, com flocos brancos e toques dourados sutis e respeito a `prefers-reduced-motion`).
  - `src/pages/HomePage.js` & `src/components/Layout.js`: Novo Hero Natalino com a logo oficial da Mocidade Zuriel e mensagem *"Porque um menino nos nasceu… (Isaías 9:6)"*, além dos 4 atalhos atualizados (*Hinos*, *Natal — Isaías 9:6*, *Agenda — Dezembro*, *EBD*).
  - `index.html`, `js/script.js` & `service-worker.js`: Atualizados os parâmetros de versão (`v=20261207-natal1`) e cache do Service Worker para `igreja-zuriel-v122`.
- **Como foi verificado:** Checagem de sintaxe JS, deploy no Vercel (`success`) e capturas reais em computador e celular no Chrome Headless.
- **Pendências:** Após o Natal (em janeiro), basta remover a importação de `christmas.css` e `initChristmasSnow()` se quiser voltar ao tema padrão.
