# Phase 3 - UI Design Contract (Catálogos)

## Estética e Identidade ("WOW Factor")
- **Páginas de Catálogo (Professores e Equipamentos):** Para evitar um aspecto de "tabela de banco de dados" monótona, vamos usar um layout de **Cards em Grid**, onde cada professor ou equipamento ganha vida através de um "Card" de design polido.
- **Card de Professor:**
  - Foto em formato circular ou quadrado com bordas arredondadas (com subtle drop shadow).
  - Nome em destaque (`Outfit`).
  - Chips/Badges coloridos com a "Área de Atuação" e "Qualificação".
  - Ícones elegantes para os meios de contato (Email/LinkedIn).
- **Card de Equipamento:**
  - Imagem do equipamento.
  - Título e Modelo com destaque.
  - Tabela ou Grid interno para a "Descrição Técnica" em layout limpo (pares chave-valor).
  - Tag para a "Finalidade".
- **Interações:**
  - Efeito Hover: O Card dá um leve "Lift" (`transform: translateY(-4px)`) e o box-shadow fica mais intenso, encorajando a visualização.
