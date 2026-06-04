# Phase 3 - Research (Catálogos)

## Stack e Gerenciamento de Dados
- **Renderização e Dados:** O usuário especificou claramente: "Não haverá forma autônoma (no próprio site) de alterar o catálogo". Isso significa que as páginas serão 100% estáticas ou utilizarão mock data (arquivos estáticos) localmente.
- **Implementação Técnica:**
  - Vamos criar os arquivos `src/data/professores.ts` e `src/data/equipamentos.ts` para servir como um banco de dados "hardcoded". Isso facilita a futura atualização se a equipe de TI da Ceinfar quiser alterar as informações sem mexer no componente React inteiro.
  - Renderização estática da Next.js.
- **Componentes:**
  - `ProfessorCard.tsx`
  - `EquipamentoCard.tsx`
- **Ícones:** Uso de ícones SVG in-line em vez de uma biblioteca pesada, mantendo o frontend ultraleve e rápido.
