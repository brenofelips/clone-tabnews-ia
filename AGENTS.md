# AGENTS.md

Contexto e diretrizes do projeto para agentes de IA.

## Visão Geral do Projeto

- **Objetivo**: Implementação do TabNews (https://tabnews.com.br) para o https://curso.dev utilizando agentes de IA.

## Stack e Tecnologias

- **Framework**: Next.js (App Router)
- **Biblioteca Base**: React
- **Linguagem**: JavaScript
- **Gerenciador de Pacotes**: npm
- **Banco de Dados**: PostgreSQL 19.0 (Docker Compose)

## Comandos Principais

- `docker compose --env-file .env.development -f infra/compose.yaml up -d`: Sobe o banco de dados local com as credenciais do `.env.development`.
- `docker compose --env-file .env.development -f infra/compose.yaml down`: Para o banco de dados local, mantendo os dados no volume.
- `npm run dev`: Inicia o servidor local de desenvolvimento.
- `npm run build`: Executa o build de produção do Next.js.
- `npm run start`: Inicia o servidor em modo de produção.
- `npm test`: Sobe o banco de dados local, faz o build, inicia o servidor de produção, executa os testes com o Vitest e desliga o servidor.
- `npm run lint`: Analisa o código com o ESLint.
- `npm run format`: Formata os arquivos com o Prettier.
- `npm run format:check`: Verifica a formatação sem alterar os arquivos.

## Testes

- Toda rota precisa de um teste E2E, que acessa o servidor e o banco de dados de verdade, sem mocks.
- O teste fica em `tests/`, no mesmo caminho da rota: `app/api/v1/status/route.js` é testada em `tests/api/v1/status.test.js`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
