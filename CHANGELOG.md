# Changelog & Documentação Técnica — Pasta Mocidade Zuriel

- **Pasta Oficial (Google Drive):** `G:\Meu Drive\PROJETOS\MEU PORTIFOLIO\sistema-igreja-zuriel\`
- **URL de Produção (Vercel):** https://pastamocidade.vercel.app/#home
- **Repositório GitHub:** `gustavohenriquemm/sistema-igreja-zuriel`

---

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
