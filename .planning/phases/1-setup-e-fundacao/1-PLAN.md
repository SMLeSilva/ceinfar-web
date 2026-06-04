---
wave: 1
depends_on: []
files_modified: ["src/app/layout.tsx", "src/app/page.tsx", "src/app/globals.css", "src/components/Header.tsx", "src/components/Header.module.css", "src/components/Footer.tsx", "src/components/Footer.module.css"]
autonomous: true
---

# Phase 1 - Plan (Setup e Fundação)

## Goal
Inicializar a estrutura base do site Next.js (App Router), implementar o Design System global via Vanilla CSS (CSS Modules) e preparar o roteamento padrão.

## Tasks

```xml
<task>
  <action>
    Limpar o boilerplate padrão do Next.js e criar as variáveis CSS do Design System Premium.
    - Em `src/app/globals.css`, remover todo conteúdo padrão.
    - Adicionar `:root` com variáveis de cores: `--color-primary: #0A2540;`, `--color-accent: #00D2D3;`, `--bg-base: #FAFAFA;`, `--bg-surface: #FFFFFF;`, `--text-main: #1A1F36;`, `--text-muted: #4F566B;`.
    - Adicionar estilos base (`body`, `a`, `*`) com reset apropriado (margin 0, padding 0, box-sizing border-box).
  </action>
  <read_first>
    - src/app/globals.css
  </read_first>
  <acceptance_criteria>
    - `src/app/globals.css` contém `:root` com `--color-primary` e `--bg-base`.
    - Não contém o CSS do boilerplate antigo do Next.js.
  </acceptance_criteria>
</task>

<task>
  <action>
    Configurar a tipografia premium em `src/app/layout.tsx` e o Layout Principal.
    - Usar `next/font/google` para carregar as fontes `Inter` e `Outfit`.
    - Atualizar a metadata do site: title para "Ceinfar | Inovação e Excelência", description para "Site institucional da Ceinfar".
    - Configurar a tag `<body>` para aplicar as variáveis e classes das fontes.
  </action>
  <read_first>
    - src/app/layout.tsx
  </read_first>
  <acceptance_criteria>
    - `src/app/layout.tsx` contém a importação e uso das fontes `Inter` e `Outfit`.
    - `metadata.title` contém `Ceinfar`.
  </acceptance_criteria>
</task>

<task>
  <action>
    Criar o componente Header (Navbar).
    - Criar `src/components/Header.tsx` e `src/components/Header.module.css`.
    - O Header deve ter o logotipo (texto temporário "CEINFAR" com font Outfit) e links: "Home", "Sobre", "Notícias", "Professores", "Equipamentos".
    - O CSS deve usar Glassmorphism (`backdrop-filter: blur(12px); background: rgba(255, 255, 255, 0.85);`) e `position: sticky; top: 0; z-index: 100;`.
    - Incluir o Header no `src/app/layout.tsx` acima do `{children}`.
  </action>
  <read_first>
    - src/app/layout.tsx
  </read_first>
  <acceptance_criteria>
    - `src/components/Header.tsx` contém os links de navegação.
    - `src/components/Header.module.css` contém `backdrop-filter`.
    - `src/app/layout.tsx` importou e renderizou `<Header />`.
  </acceptance_criteria>
</task>

<task>
  <action>
    Criar o componente Footer.
    - Criar `src/components/Footer.tsx` e `src/components/Footer.module.css`.
    - O Footer deve conter copyright "© 2026 Ceinfar. Todos os direitos reservados." e ter um fundo escuro (`var(--color-primary)`).
    - Incluir o Footer no `src/app/layout.tsx` abaixo do `{children}`.
  </action>
  <read_first>
    - src/app/layout.tsx
  </read_first>
  <acceptance_criteria>
    - `src/components/Footer.tsx` contém o texto de copyright.
    - `src/app/layout.tsx` renderizou `<Footer />`.
  </acceptance_criteria>
</task>

<task>
  <action>
    Preparar uma Página Inicial básica elegante (Hero section simplificada por enquanto).
    - Limpar `src/app/page.tsx` (remover os imports padrão Image, estilos, etc).
    - Exportar um componente com uma `main` centralizada.
    - Título `<h1>Transformando o Futuro da Ciência</h1>` estilizado.
  </action>
  <read_first>
    - src/app/page.tsx
  </read_first>
  <acceptance_criteria>
    - `src/app/page.tsx` não contém as classes css antigas como `page.main`.
    - Contém o título `Transformando o Futuro da Ciência`.
  </acceptance_criteria>
</task>
```
