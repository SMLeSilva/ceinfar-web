import Reveal from "./Reveal";
import styles from "./InteractiveTimeline.module.css";

const timelineData = [
  {
    year: "2010",
    title: "Fundação",
    desc: "Criação do núcleo de estudos aplicados em uma pequena sala de laboratório, com apenas 5 pesquisadores fundadores.",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    year: "2015",
    title: "Primeira Patente Global",
    desc: "Registro do primeiro nanomaterial com aprovação da FDA para uso em liberação controlada de fármacos.",
    image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    year: "2019",
    title: "Expansão do Complexo",
    desc: "Inauguração do complexo principal de 15.000m² com laboratórios NB-3 e centro de química computacional.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    year: "2026",
    title: "Polo de Biotecnologia",
    desc: "Abertura do novo polo focado exclusivamente em genômica e biotecnologia verde, consolidando a liderança na América Latina.",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

export default function InteractiveTimeline() {
  return (
    <div className={styles.premiumTimeline}>
      <div className={styles.line}></div>
      {timelineData.map((item, index) => (
        <Reveal key={item.year} delay={index * 100}>
          <div className={`${styles.timelineItem} ${index % 2 === 0 ? styles.left : styles.right}`}>
            <div className={styles.dot}>
              <span className={styles.dotYear}>{item.year}</span>
            </div>
            <div className={styles.content}>
              <div className={styles.imageWrapper}>
                <img src={item.image} alt={item.title} />
              </div>
              <div className={styles.textWrapper}>
                <span className={styles.badge}>{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
