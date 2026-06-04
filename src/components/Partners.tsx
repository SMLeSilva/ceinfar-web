import styles from "./Partners.module.css";

const partners = [
  { id: 1, name: "Instituto de Inovação", img: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
  { id: 2, name: "BioTech S/A", img: "https://images.unsplash.com/photo-1554774853-719586f82d77?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
  { id: 3, name: "Fundação Nacional de Pesquisa", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
  { id: 4, name: "PharmaCorp", img: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
];

export default function Partners() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h3 className={styles.title}>Instituições Parceiras</h3>
        <div className={styles.grid}>
          {partners.map((p) => (
            <div key={p.id} className={styles.cardWrapper}>
              <div className={styles.card}>
                <div 
                  className={styles.logoImage} 
                  style={{ backgroundImage: `url(${p.img})` }}
                  title={p.name}
                ></div>
              </div>
              <p className={styles.partnerName}>{p.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
