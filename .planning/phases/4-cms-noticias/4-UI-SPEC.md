# Phase 4 - UI Design Contract (CMS e Notícias)

## Interface do Leitor (Blog)
- **Página de Listagem (/noticias):**
  - Grid de "Cards de Notícias".
  - Cada card mostrará a data, título em destaque, resumo (excerpt) e botão "Ler Mais".
  - Efeito hover padrão do Design System (Lift de -4px e shadow-pop).
- **Página da Notícia (Rota Dinâmica):**
  - `<Hero>` recebendo o Título da notícia e a Data.
  - O conteúdo da notícia renderizado num bloco de leitura limpo (estilo Medium), max-width reduzido para legibilidade (ex: 700px), fontes confortáveis para leitura (`Inter`).

## Interface Administrativa (/admin)
- **Painel Limpo:**
  - Layout minimalista focado na criação.
  - Formulário contendo: Título, Slug (URL amigável), Resumo e Conteúdo.
  - Botão de envio usando a cor `--color-accent` para chamar a atenção ao "Publicar Notícia".
