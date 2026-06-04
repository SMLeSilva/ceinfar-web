---
wave: 3
depends_on: [2]
files_modified: ["src/data/professores.ts", "src/data/equipamentos.ts", "src/components/ProfessorCard.tsx", "src/components/ProfessorCard.module.css", "src/components/EquipamentoCard.tsx", "src/components/EquipamentoCard.module.css", "src/app/professores/page.tsx", "src/app/professores/professores.module.css", "src/app/equipamentos/page.tsx", "src/app/equipamentos/equipamentos.module.css"]
autonomous: true
---

# Phase 3 - Plan (Catálogos)

## Goal
Construir as páginas de catálogo estático para Professores/Pesquisadores e Equipamentos usando um sistema limpo de cards.

## Tasks

```xml
<task>
  <action>
    Criar Mock Data (Fontes de Verdade estáticas) para Professores e Equipamentos.
    - Criar a pasta `src/data` caso não exista.
    - Criar `src/data/professores.ts` exportando `professores` com id, name, role, area, qualifications e contactEmail. Fazer 3 exemplos fictícios.
    - Criar `src/data/equipamentos.ts` exportando `equipamentos` com id, name, model, technicalDescription (string) e purpose. Fazer 3 exemplos fictícios.
  </action>
  <read_first>
    - src/data/professores.ts (criar)
    - src/data/equipamentos.ts (criar)
  </read_first>
  <acceptance_criteria>
    - Os arquivos de data exportam arrays contendo pelo menos 3 itens cada.
  </acceptance_criteria>
</task>

<task>
  <action>
    Criar Componente `ProfessorCard`.
    - Criar `src/components/ProfessorCard.tsx` e `ProfessorCard.module.css`.
    - Props com base nos dados gerados (nome, role, area, qualificacao, contato).
    - Card com bordas arredondadas (radius 16px), fundo branco, e no topo um circulo como "Avatar" (cinza claro para placeholder).
    - O campo "Área" deve ser um Badge colorido (fundo claro com cor accent do Design System).
    - Efeito Hover: transição suave e leve subida com `transform: translateY(-5px)`.
  </action>
  <read_first>
    - src/components/ProfessorCard.tsx (criar)
    - src/components/ProfessorCard.module.css (criar)
  </read_first>
  <acceptance_criteria>
    - O CSS contém a classe para o Badge.
    - Efeito `:hover` está presente e operante no container principal do card.
  </acceptance_criteria>
</task>

<task>
  <action>
    Criar Componente `EquipamentoCard`.
    - Criar `src/components/EquipamentoCard.tsx` e `EquipamentoCard.module.css`.
    - Props com nome, modelo, descrição técnica e finalidade.
    - Possui um box com fundo cinza simulando a imagem na parte superior.
    - Título da máquina destacado (`Outfit`), e a Finalidade como um pequeno badge verde ou azul indicativo.
    - CSS: Manter consistência das sombras do `ProfessorCard`.
  </action>
  <read_first>
    - src/components/EquipamentoCard.tsx (criar)
    - src/components/EquipamentoCard.module.css (criar)
  </read_first>
  <acceptance_criteria>
    - O componente foi criado e estilizado conforme as sombras em `ProfessorCard`.
  </acceptance_criteria>
</task>

<task>
  <action>
    Montar a Página de Professores.
    - Criar diretório `src/app/professores/` e os arquivos `page.tsx` / `professores.module.css`.
    - Usar o `<Hero title="Corpo Docente e Pesquisadores" subtitle="Nossos especialistas à frente da inovação." />`.
    - No CSS do grid: `display: grid; gap: 2rem; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));`.
    - Mapear os `professores` e renderizar dentro do grid, encapsulado em `<Reveal>`.
  </action>
  <read_first>
    - src/app/professores/page.tsx (criar)
    - src/app/professores/professores.module.css (criar)
  </read_first>
  <acceptance_criteria>
    - A rota `/professores` importa o banco de dados hardcoded e gera os cards.
  </acceptance_criteria>
</task>

<task>
  <action>
    Montar a Página de Equipamentos.
    - Criar diretório `src/app/equipamentos/` e os arquivos `page.tsx` / `equipamentos.module.css`.
    - Usar `<Hero title="Infraestrutura e Equipamentos" subtitle="Tecnologia de ponta a serviço da ciência." />`.
    - Usar o mesmo sistema de Grid (`display: grid`) que a página de professores, importando e mapeando `equipamentos`.
    - Envolver o mapeamento com `<Reveal>`.
  </action>
  <read_first>
    - src/app/equipamentos/page.tsx (criar)
    - src/app/equipamentos/equipamentos.module.css (criar)
  </read_first>
  <acceptance_criteria>
    - A rota `/equipamentos` mapeia o array exportado de `equipamentos.ts`.
  </acceptance_criteria>
</task>
```
