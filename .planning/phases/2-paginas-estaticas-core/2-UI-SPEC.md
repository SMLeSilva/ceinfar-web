# Phase 2 - UI Design Contract (Páginas Estáticas Core)

## Estética e Identidade ("WOW Factor")
- **Página Inicial:** Uma grande imagem ou vídeo de fundo (Hero) com overlay escuro. Animações de entrada revelando os textos aos poucos (Fade-in-up).
- **Sobre:** Divisão elegante em blocos (História, Valores, Missão) com imagens intercaladas para quebrar longos textos. 
- **Componente Depoimentos:** Layout de cartões contendo a foto, citação destacada e o nome da pessoa. Animação de carrossel suave e interativo.
- **Componente Parceiros:** Grid ou carrossel de logos de parceiros da instituição (escala de cinza que ganha cor ao dar hover).
- **Animações (WOW Factor):**
  - Textos revelados (reveal na rolagem da página).
  - Hover effects em botões e cards (lift e drop-shadow).
  - Parallax suave no Hero da Home e da Sobre.

## Design Tokens Específicos
- **Hero Title:** `Outfit`, peso 800, branco, com text-shadow para legibilidade.
- **Botões:** Arredondados, usando a cor `--color-accent` e mudando suavemente a opacidade ou o transform (`scale(1.05)`) no `:hover`.
