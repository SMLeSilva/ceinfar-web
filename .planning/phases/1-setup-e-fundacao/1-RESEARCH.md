# Phase 1 - Research (Setup e Fundação)

## Stack Tecnológico
- **Framework:** Next.js (App Router).
- **Linguagem:** TypeScript.
- **Estilização:** Vanilla CSS e CSS Modules (pedido expresso para não usar Tailwind CSS por padrão).
- **Fontes:** `next/font/google` para otimização de tipografia.
- **Roteamento:** Arquitetura do App Router do Next.js (`app/page.tsx`, `app/layout.tsx`, etc.).

## Estratégia de Implementação da Fundação
- **Estrutura de Pastas:**
  - `src/app`: Rotas e layout global.
  - `src/components`: Componentes reutilizáveis (botoões, seções).
  - `src/styles`: CSS global e utilitários.
- **Configuração Inicial:** Limpeza do boiler plate padrão gerado pelo Next.js (apagando conteúdo padrão do `page.tsx` e CSS global).
- **Design System em CSS:** A implementação de um design premium exige atenção rigorosa a espaçamentos consistentes, tipografia impecável e uso estratégico de cores com contraste. Tudo deve estar unificado no `globals.css`.
