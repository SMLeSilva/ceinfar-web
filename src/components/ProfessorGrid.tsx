"use client";

import { useState } from "react";
import ProfessorCard from "./ProfessorCard";
import { Professor } from "@/data/professores";
import styles from "../app/professores/professores.module.css";

interface ProfessorGridProps {
  professores: Professor[];
}

export default function ProfessorGrid({ professores }: ProfessorGridProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeArea, setActiveArea] = useState("Todos");
  const [activeCategory, setActiveCategory] = useState("Todos");

  const areas = ["Todos", ...Array.from(new Set(professores.map(p => p.area)))];
  const categories = ["Todos", ...Array.from(new Set(professores.map(p => p.category)))];

  const filteredProfessores = Array.isArray(professores) ? professores.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         p.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         p.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesArea = activeArea === "Todos" || p.area === activeArea;
    const matchesCategory = activeCategory === "Todos" || p.category === activeCategory;
    return matchesSearch && matchesArea && matchesCategory;
  }) : [];

  return (
    <div className={styles.layoutWrapper}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarSection}>
          <h3 className={styles.sidebarTitle}>Busca Direta</h3>
          <input 
            type="text" 
            placeholder="Nome ou especialidade..." 
            className={styles.searchInput}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className={styles.sidebarSection}>
          <h3 className={styles.sidebarTitle}>Categorias</h3>
          <div className={styles.areasWrapper}>
            {categories.map(category => (
              <button 
                key={category} 
                className={`${styles.areaBtn} ${activeCategory === category ? styles.activeArea : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                <span className={styles.areaDot}></span>
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.sidebarSection}>
          <h3 className={styles.sidebarTitle}>Áreas de Pesquisa</h3>
          <div className={styles.areasWrapper}>
            {areas.map(area => (
              <button 
                key={area} 
                className={`${styles.areaBtn} ${activeArea === area ? styles.activeArea : ""}`}
                onClick={() => setActiveArea(area)}
              >
                <span className={styles.areaDot}></span>
                {area}
              </button>
            ))}
          </div>
        </div>
      </aside>

      <div className={styles.mainContent}>
        <div className={styles.grid}>
          {filteredProfessores.map((prof) => (
            <ProfessorCard key={prof.id} professor={prof} />
          ))}
        </div>

        {filteredProfessores.length === 0 && (
          <div className={styles.noResults}>
            <p>Nenhum pesquisador encontrado para sua busca.</p>
          </div>
        )}
      </div>
    </div>
  );
}
