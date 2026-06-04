import styles from "./ProfessorCard.module.css";
import { Professor } from "@/data/professores";

interface ProfessorCardProps {
  professor: Professor;
}

const categoryStyles: Record<string, { bg: string; text: string }> = {
  "Pré-Clínico": {
    bg: "rgba(16, 185, 129, 0.12)",
    text: "#059669"
  },
  "Clínico": {
    bg: "rgba(14, 165, 233, 0.12)",
    text: "#0284C7"
  },
  "Translacional": {
    bg: "rgba(139, 92, 246, 0.12)",
    text: "#7C3AED"
  },
  "Pesquisa Básica": {
    bg: "rgba(245, 158, 11, 0.12)",
    text: "#D97706"
  }
};

export default function ProfessorCard({ professor }: ProfessorCardProps) {
  const badgeStyle = categoryStyles[professor.category] || {
    bg: "rgba(0, 210, 211, 0.1)",
    text: "var(--color-primary)"
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.avatar} style={professor.imageUrl ? { backgroundImage: `url(${professor.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}></div>
        <div className={styles.badge} style={{ backgroundColor: badgeStyle.bg, color: badgeStyle.text }}>
          {professor.area}
        </div>
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{professor.name}</h3>
        <p className={styles.role}>{professor.role}</p>
        <p className={styles.qualifications}>{professor.qualifications}</p>
      </div>
      <div className={styles.footer}>
        <a href={`mailto:${professor.contactEmail}`} className={styles.contact}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="20" height="16" x="2" y="4" rx="2"/>
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
          </svg>
          <span className={styles.emailText}>{professor.contactEmail}</span>
        </a>
      </div>
    </div>
  );
}
