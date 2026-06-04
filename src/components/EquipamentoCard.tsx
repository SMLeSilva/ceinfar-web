import styles from "./EquipamentoCard.module.css";
import { Equipamento } from "@/data/equipamentos";

interface EquipamentoCardProps {
  equipamento: Equipamento;
}

export default function EquipamentoCard({ equipamento }: EquipamentoCardProps) {
  return (
    <div className={styles.card}>
      <div 
        className={styles.imagePlaceholder} 
        style={equipamento.imageUrl ? { backgroundImage: `url(${equipamento.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
      >
        {!equipamento.imageUrl && <span className={styles.imageText}>Equipamento</span>}
      </div>
      <div className={styles.content}>
        <div className={styles.badgeWrapper}>
          <span className={styles.badge}>{equipamento.purpose}</span>
        </div>
        <h3 className={styles.name}>{equipamento.name}</h3>
        <p className={styles.model}>Modelo: <strong>{equipamento.model}</strong></p>
        <div className={styles.divider}></div>
        <p className={styles.technical}>{equipamento.technicalDescription}</p>
      </div>
    </div>
  );
}
