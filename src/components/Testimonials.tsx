"use client";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    id: 1,
    name: "Dra. Ana Silva",
    role: "Pesquisadora Líder",
    quote: "A excelência das instalações mudou a nossa capacidade de inovação e entrega de resultados para a sociedade.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 2,
    name: "Carlos Mendes",
    role: "Parceiro Industrial",
    quote: "Temos orgulho de colaborar com uma instituição tão focada em pesquisa de ponta e inovação contínua.",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 3,
    name: "Prof. Roberto Costa",
    role: "Diretor Acadêmico",
    quote: "O compromisso com a educação e a ciência transforma não só alunos, mas o panorama científico nacional.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 4,
    name: "Dr. Marcos Vinícius",
    role: "Chefe de Inovação",
    quote: "A infraestrutura da Ceinfar permitiu escalar nossos protótipos de laboratório para a indústria em tempo recorde.",
    avatar: "https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 5,
    name: "Laura Bianchini",
    role: "CEO de Biotech",
    quote: "Uma verdadeira ponte entre a academia e o mercado. Nossas startups nasceram e cresceram neste ecossistema.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 6,
    name: "Prof. Henrique Almeida",
    role: "Pesquisador Convidado",
    quote: "Os laboratórios NB-3 são de padrão internacional, facilitando nossa pesquisa com virologia avançada.",
    avatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  }
];

export default function Testimonials() {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "start", slidesToScroll: 1 }, [Autoplay({ delay: 3000, stopOnInteraction: false })]);

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>O que dizem sobre nós</h2>
        <div className={styles.line}></div>
      </div>
      
      <div className={styles.viewport} ref={emblaRef}>
        <div className={styles.container}>
          {testimonials.map((t) => (
            <div key={t.id} className={styles.slide}>
              <div className={styles.card}>
                <div className={styles.quoteMark}>&ldquo;</div>
                <p className={styles.quote}>{t.quote}</p>
                <div className={styles.author}>
                  <img src={t.avatar} alt={t.name} className={styles.avatar} />
                  <div>
                    <h4 className={styles.name}>{t.name}</h4>
                    <span className={styles.role}>{t.role}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
