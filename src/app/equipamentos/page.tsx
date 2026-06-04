import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import EquipamentoCard from "@/components/EquipamentoCard";
import { equipamentos } from "@/data/equipamentos";
import styles from "./equipamentos.module.css";

export default function Equipamentos() {
  return (
    <main>
      <Hero 
        title="Infraestrutura e Equipamentos" 
        subtitle="Tecnologia de ponta a serviço da ciência."
        imageUrl="https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
        size="medium"
        align="center"
        overlayOpacity="medium"
      />
      <section className={styles.section}>
        <div className={styles.container}>
          <Reveal>
            <div className={styles.grid}>
              {equipamentos.map((eq) => (
                <EquipamentoCard key={eq.id} equipamento={eq} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
