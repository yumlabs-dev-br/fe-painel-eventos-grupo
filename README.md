# Painel de Eventos (Frontend) — Sprint em trio

App React (Vite) para um painel de eventos, dividido em **três telas independentes**,
uma por integrante. Cada tela está em **seu próprio arquivo** — ninguém edita o arquivo
do outro, então **não há conflito de merge** e os três trabalham ao mesmo tempo.

O App (abas, dados compartilhados em `src/data/eventos.js`) já está pronto. Cada
integrante só preenche a sua tela.

## As três tarefas paralelas (uma por pessoa)

- **Tarefa A — Todos** · `src/telas/Lista.jsx`
  Renderize um `<article data-testid="card-lista">` para **cada** evento (título em `<h3>` + cidade).

- **Tarefa B — Favoritos** · `src/telas/Favoritos.jsx`
  Renderize um `<article data-testid="card-favorito">` **apenas** para os eventos com `favorito === true`.

- **Tarefa C — Buscar** · `src/telas/Busca.jsx`
  Um `<input aria-label="busca">` controlado; renderize um `<article data-testid="card-busca">`
  para cada evento cujo **título ou cidade** contenha o texto (ignorando maiúsculas). Vazio = todos.

## Rodar
```bash
npm install
npm run dev    # app (abas Todos / Favoritos / Buscar)
npm test       # testes das três telas (Vitest + Testing Library)
```

> Combinem quem faz A, B e C. Como cada tela é um arquivo separado, dá para todos
> commitarem em paralelo sem conflito. O grupo submete **um repositório**.
