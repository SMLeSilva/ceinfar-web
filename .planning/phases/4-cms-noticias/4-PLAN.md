---
wave: 4
depends_on: [3]
files_modified: ["src/data/posts.json", "src/actions/postActions.ts", "src/app/noticias/page.tsx", "src/app/noticias/noticias.module.css", "src/app/noticias/[slug]/page.tsx", "src/app/noticias/[slug]/noticia.module.css", "src/app/admin/page.tsx", "src/app/admin/admin.module.css"]
autonomous: true
---

# Phase 4 - Plan (CMS e Notícias)

## Goal
Construir o sistema de blog que engloba a exibição pública de notícias, rotas dinâmicas de posts e uma rota administrativa com formulário funcional para adicionar novas postagens ao sistema.

## Tasks

```xml
<task>
  <action>
    Criar o arquivo do banco de dados (JSON) inicial para o blog.
    - Criar `src/data/posts.json` contendo um array vazio `[]` ou com 1 post de exemplo fictício (id, slug, title, excerpt, content, date).
  </action>
  <read_first>
    - src/data/posts.json (criar)
  </read_first>
  <acceptance_criteria>
    - Arquivo JSON existe e é válido.
  </acceptance_criteria>
</task>

<task>
  <action>
    Criar a Server Action para publicar uma notícia.
    - Criar diretório `src/actions` e o arquivo `postActions.ts`.
    - Usar `"use server"` e implementar a função `addPost(formData: FormData)`.
    - A função vai ler o arquivo `src/data/posts.json` via Node `fs.readFileSync`, analisar o array, adicionar a nova notícia, e gravar com `fs.writeFileSync`.
    - Retornar redirect ou `revalidatePath('/noticias')` para limpar o cache.
  </action>
  <read_first>
    - src/actions/postActions.ts (criar)
  </read_first>
  <acceptance_criteria>
    - A função compila, acessa corretamente o FS local e processa dados de um Formulario.
  </acceptance_criteria>
</task>

<task>
  <action>
    Construir Interface de Administração (CMS).
    - Criar diretório `src/app/admin/` com `page.tsx` e `admin.module.css`.
    - Fazer um formulário simples apontando para a action `addPost`.
    - Componentes de input nativos (title, slug, excerpt, content) com design polido seguindo o UI-SPEC.
  </action>
  <read_first>
    - src/app/admin/page.tsx (criar)
    - src/app/admin/admin.module.css (criar)
  </read_first>
  <acceptance_criteria>
    - Rota administrativa possui `<form action={addPost}>` operante.
  </acceptance_criteria>
</task>

<task>
  <action>
    Construir Listagem Pública de Notícias.
    - Criar `src/app/noticias/page.tsx` e `noticias.module.css`.
    - Ler dinamicamente `src/data/posts.json` através do módulo Node nativo `fs` (Server Component).
    - Mapear a leitura numa Grid CSS para os "Cards de Notícia".
    - Adicionar um `<Hero>` genérico para a página.
  </action>
  <read_first>
    - src/app/noticias/page.tsx (criar)
    - src/app/noticias/noticias.module.css (criar)
  </read_first>
  <acceptance_criteria>
    - Rota lista todos os posts contidos no JSON.
  </acceptance_criteria>
</task>

<task>
  <action>
    Construir a Rota Dinâmica (Página do Post).
    - Criar `src/app/noticias/[slug]/page.tsx` e `noticia.module.css`.
    - Buscar a notícia com base no parâmetro `params.slug` lendo o JSON.
    - Renderizar título via `<Hero>` e corpo da notícia usando as medidas de legibilidade estipuladas.
  </action>
  <read_first>
    - src/app/noticias/[slug]/page.tsx (criar)
    - src/app/noticias/[slug]/noticia.module.css (criar)
  </read_first>
  <acceptance_criteria>
    - O App Router resolve slugs dinâmicos com sucesso e mostra o conteúdo exato.
  </acceptance_criteria>
</task>
```
