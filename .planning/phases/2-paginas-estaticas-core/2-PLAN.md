---
wave: 2
depends_on: [1]
files_modified: ["src/app/page.tsx", "src/app/page.module.css", "src/app/sobre/page.tsx", "src/app/sobre/sobre.module.css", "src/components/Hero.tsx", "src/components/Hero.module.css", "src/components/Testimonials.tsx", "src/components/Testimonials.module.css", "src/components/Partners.tsx", "src/components/Partners.module.css", "src/components/Reveal.tsx", "src/components/Reveal.module.css"]
autonomous: true
---

# Phase 2 - Plan (Páginas Estáticas Core)

## Goal
Implementar a Home Page e a Página Sobre com alto apelo visual (animações e carrosséis), além das seções de Depoimentos e Parceiros.

## Tasks

```xml
<task>
  <action>
    Instalar biblioteca de carrossel leve (embla-carousel-react) para ser usada nas seções de Parceiros e Depoimentos.
    - Executar `npm install embla-carousel-react embla-carousel-autoplay`.
  </action>
  <read_first>
    - package.json
  </read_first>
  <acceptance_criteria>
    - `package.json` contém `embla-carousel-react` em dependencies.
  </acceptance_criteria>
</task>

<task>
  <action>
    Criar o componente Wrapper para Animações Reveal (`Reveal.tsx`).
    - Criar `src/components/Reveal.tsx` e `Reveal.module.css`.
    - O componente usará "use client" e um Hook de `IntersectionObserver` (`useInView` nativo ou similar via React refs) para adicionar a classe `.visible` quando os elementos entrarem na tela.
    - O CSS conterá `.reveal` (`opacity: 0; transform: translateY(30px); transition: 0.8s;`) e `.visible` (`opacity: 1; transform: translateY(0);`).
  </action>
  <read_first>
    - src/components/Reveal.tsx (criar)
    - src/components/Reveal.module.css (criar)
  </read_first>
  <acceptance_criteria>
    - `src/components/Reveal.tsx` existe e exporta um React Node encapsulado (`"use client"` no topo).
    - `src/components/Reveal.module.css` possui as classes `.reveal` e `.visible`.
  </acceptance_criteria>
</task>

<task>
  <action>
    Criar o componente Hero reutilizável para a Home e Sobre.
    - Criar `src/components/Hero.tsx` e `Hero.module.css`.
    - Receberá props: `title`, `subtitle`, `imageUrl` (opcional).
    - CSS: Hero deve ter `min-height: 80vh`, display flex centralizado, `background-image` e um overlay escuro (`linear-gradient` ou pseudo-elemento com cor primária opaca) para destacar o texto branco. Títulos estilizados em `Outfit` e brancos.
  </action>
  <read_first>
    - src/components/Hero.tsx (criar)
    - src/components/Hero.module.css (criar)
  </read_first>
  <acceptance_criteria>
    - `src/components/Hero.tsx` aceita as props descritas.
    - CSS possui as diretrizes de overlay e altura (`80vh` ou superior).
  </acceptance_criteria>
</task>

<task>
  <action>
    Criar Componente Testimonials (Depoimentos) usando Embla.
    - Criar `src/components/Testimonials.tsx` e `Testimonials.module.css`.
    - Usar `"use client"` e o hook `useEmblaCarousel` com o plugin `Autoplay`.
    - Criar 3 depoimentos fictícios de exemplo (Nome, Citação, Foto placeholder).
    - O visual deve ser elegante: Cards flutuantes, texto itálico sutil para citação, fontes limpas, padding amplo.
  </action>
  <read_first>
    - src/components/Testimonials.tsx (criar)
    - src/components/Testimonials.module.css (criar)
  </read_first>
  <acceptance_criteria>
    - O componente renderiza e usa o hook de carrossel.
    - Importa e utiliza CSS Modules para o design.
  </acceptance_criteria>
</task>

<task>
  <action>
    Criar Componente Partners (Parceiros).
    - Criar `src/components/Partners.tsx` e `Partners.module.css`.
    - Lista de div caixas estilizadas (placeholder) para colocar logos no futuro.
    - Ao dar `:hover`, dar `transform: scale(1.05)` com transição CSS para animação WOW. Grid display.
  </action>
  <read_first>
    - src/components/Partners.tsx (criar)
    - src/components/Partners.module.css (criar)
  </read_first>
  <acceptance_criteria>
    - Exporta um componente para renderizar grade de parceiros.
    - CSS tem efeitos de transição no `:hover`.
  </acceptance_criteria>
</task>

<task>
  <action>
    Montar a Home completa.
    - Modificar `src/app/page.tsx`.
    - Remover texto antigo.
    - Inserir `<Hero />` no topo com título "Transformando o Futuro da Ciência" e um subtitle atrativo.
    - Inserir seções com `<Testimonials>` e `<Partners>` envolvidos em `<Reveal>`.
  </action>
  <read_first>
    - src/app/page.tsx
  </read_first>
  <acceptance_criteria>
    - `src/app/page.tsx` importa `<Hero>`, `<Testimonials>`, `<Partners>` e `<Reveal>`.
    - Renderiza todos com sucesso.
  </acceptance_criteria>
</task>

<task>
  <action>
    Criar e Montar a Página Sobre.
    - Criar diretório e arquivo `src/app/sobre/page.tsx` e `src/app/sobre/sobre.module.css`.
    - Terá um `<Hero title="Sobre a Ceinfar" subtitle="Conheça nossa trajetória e missão" />`.
    - Criar seções para "Nossa História", "Missão", "Visão", "Valores" com um design textual limpo e espaçamento confortável (`padding: 4rem 2rem`).
    - Envolver os blocos de texto no componente `<Reveal />`.
  </action>
  <read_first>
    - src/app/sobre/page.tsx (criar)
    - src/app/sobre/sobre.module.css (criar)
  </read_first>
  <acceptance_criteria>
    - Arquivo foi criado.
    - Usa os componentes `<Reveal>` e `<Hero>`.
  </acceptance_criteria>
</task>
```
