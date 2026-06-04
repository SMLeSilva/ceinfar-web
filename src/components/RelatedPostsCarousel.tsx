"use client";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Link from "next/link";
import styles from "./RelatedPostsCarousel.module.css";

interface RelatedPostsCarouselProps {
  posts: any[];
}

export default function RelatedPostsCarousel({ posts }: RelatedPostsCarouselProps) {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: "start", slidesToScroll: 1 },
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  );

  return (
    <div className={styles.viewport} ref={emblaRef}>
      <div className={styles.container}>
        {posts.map((rp: any) => (
          <div key={rp.id} className={styles.slide}>
            <Link href={`/noticias/${rp.slug}`} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img src={rp.imageUrl} alt={rp.title} className={styles.image} />
              </div>
              <div className={styles.content}>
                <span className={styles.category}>{rp.category || "Ciência"}</span>
                <h3>{rp.title}</h3>
                <span className={styles.date}>{new Date(rp.date).toLocaleDateString('pt-BR')}</span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
