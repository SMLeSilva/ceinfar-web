# Phase 4 - Research (CMS e Notícias)

## Desafio
A solicitação do usuário pede uma "Interface administrativa para publicação autônoma (no próprio site)". Num ambiente real de produção Next.js rodando em Edge (Vercel), arquivos locais não persistem. Para uma infraestrutura robusta e gratuita sem forçar a criação de banco de dados SQL externo ou Headless CMS, optaremos pela seguinte prova de conceito (PoC):

## Solução Arquitetural
1. **Banco de Dados (JSON Local):** Em vez de montar um banco completo, utilizaremos o `fs` (File System) do Node.js com um arquivo `src/data/posts.json`. Esta abordagem atende perfeitamente ao requisito da fase de desenvolvimento e é de fácil refatoração posterior caso o usuário queira injetar um Prisma/PostgreSQL.
2. **Next.js Server Actions:** O Next.js App Router (>= 13.4) permite criar funções assíncronas que rodam exclusivamente no servidor e são invocadas pelo cliente. Criaremos um `postActions.ts` que escuta o `formData` do painel de controle.
3. **Rotas Dinâmicas:** A página `/noticias/[slug]` consumirá os dados do JSON, renderizando conteúdo estático correspondente.

## Dependências
- Nenhuma dependência externa pesada será necessária. Usaremos os módulos nativos do Node (`fs`, `path`).
