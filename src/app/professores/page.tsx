import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import ProfessorGrid from "@/components/ProfessorGrid";
import { professores } from "@/data/professores";
import styles from "./professores.module.css";

export default function Professores() {
  return (
    <main>
      <Hero 
        title="Corpo Docente e Pesquisadores" 
        subtitle="Mentes brilhantes dedicadas à fronteira do conhecimento científico e inovação tecnológica."
        imageUrl="https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
        size="medium"
        align="left"
        overlayOpacity="heavy"
      />

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Nossa Equipe</h2>
            <p>Conheça os especialistas que transformam ciência em soluções reais.</p>
          </div>
          
          <Reveal>
            <ProfessorGrid professores={professores} />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
