# Pasta Mocidade Zuriel

Aplicativo da Mocidade da Igreja Parque Luiza (Grupo Zuriel) para consultar hinos, Harpa Cristã, Bíblia, lições da Escola Bíblica Dominical, calendário e avisos.

- [Aplicativo publicado](https://pastamocidade.vercel.app/#home)
- [Painel de membros da liderança](https://painel-mocidade-zuriel.vercel.app/), aplicação separada deste repositório.
- Pasta oficial do aplicativo: `G:\Meu Drive\PROJETOS\MEU PORTIFOLIO\sistema-igreja-zuriel`.

## Executar localmente

Na raiz do projeto, inicie um servidor estático e abra o endereço que ele indicar.

```sh
npx serve .
```

O Firebase fornece autenticação e armazenamento para as funções administrativas do aplicativo. A função `api/notifications.js` roda na Vercel. Consulte a documentação de instalação para verificar os pré-requisitos das operações administrativas.

## Estrutura

| Caminho | Responsabilidade |
| --- | --- |
| `index.html`, `js/script.js`, `src/app.js` | Entrada e navegação do aplicativo |
| `src/pages/`, `src/components/`, `src/services/` | Telas, componentes e acesso ao conteúdo |
| `data/hymns/`, `src/data/` | Acervo e dados usados para carregar os hinos e outros conteúdos |
| `css/`, `styles/`, `img/` | Estilos e imagens |
| `manifest.json`, `service-worker.js` | Instalação e funcionamento offline |
| `admin/`, `authentication/`, `database/`, `config/`, `api/` | Administração de conteúdo do aplicativo, Firebase e notificações |

## Documentação

- [Instalação](docs/INSTALACAO.md)
- [Deploy na Vercel](docs/DEPLOY-VERCEL.md)
- [Notificações](docs/NOTIFICACOES.md)
- [Regras do Firestore](docs/firestore.rules)
- [Histórico das mudanças](CHANGELOG.md)
- [Acervo HTML anterior](https://github.com/gustavohenriquemm/sistema-igreja-zuriel/tree/9a361602ce8da72f5ea6392716d2847622046f63)
