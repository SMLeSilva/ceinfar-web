# Phase 2 - Research (Páginas Estáticas Core)

## Stack Tecnológico para Animações e Carrossel
- **Animações na Rolagem:** Por simplicidade e performance mantendo vanilla e leve, podemos usar CSS normal + um simples hook de `IntersectionObserver` que adiciona uma classe `.visible`. Assim mantemos as diretrizes do Next.js App Router (usando um componente "use client").
- **Carrossel:**
  - Evitar bibliotecas super pesadas. `embla-carousel-react` é moderno, fluido, leve e sem dependências, o que garante a estética premium que procuramos.
- **Gerenciamento de Imagens:** Componente `<Image>` nativo do Next.js para otimização de imagens pesadas da Home e da Galeria.

## Estratégia
- Componentes modulares `Hero.tsx`, `Testimonials.tsx` e `Partners.tsx` serão criados para limpar as páginas.
- Criação de hooks ou componentes wrapper como `Reveal.tsx` para animar conteúdo ao rolar.
