# Phase 1 - UI Design Contract (Setup e Fundação)

## Estética e Identidade (Premium / "WOW Factor")
- **Competição:** O objetivo é se equiparar e superar a qualidade visual do portal do CNPEM.
- **Cores Principais:** Uso de paleta de cores elegantes. Fundo primário limpo (ex: #FFFFFF, #FAFAFA), elementos de contraste sofisticados (ex: Azuis profundos, turquesas vibrantes ou tons da marca atualizados para HSL).
- **Tipografia:** Google Fonts modernas como `Inter` (para UI e legibilidade) e `Outfit` ou `Montserrat` (para títulos expressivos).
- **Transições e Efeitos:** Glassmorphism sutil, sombras ricas, animações fluídas (micro-interações em botões e links).
- **Sem Tailwind CSS:** Utilizaremos CSS Modules e um `globals.css` com CSS Variables (Custom Properties) para o Design System.

## Design System e Tokens
- Definição das Variáveis CSS em `app/globals.css`:
  - `--color-primary`, `--color-secondary`, `--color-accent`
  - `--bg-base`, `--bg-surface`, `--text-main`, `--text-muted`
  - Variáveis para transições (`--transition-smooth`)
  - Espaçamentos e bordas.
