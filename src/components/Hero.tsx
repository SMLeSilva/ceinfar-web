import styles from "./Hero.module.css";
import Reveal from "./Reveal";

interface HeroProps {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  videoUrl?: string;
  size?: 'large' | 'medium' | 'small';
  align?: 'center' | 'left';
  overlayOpacity?: 'light' | 'medium' | 'heavy' | 'blue';
}

export default function Hero({ 
  title, 
  subtitle, 
  imageUrl, 
  videoUrl,
  size = 'large',
  align = 'center',
  overlayOpacity = 'medium'
}: HeroProps) {

  const overlayClass = `${styles.overlay} ${styles[`overlay_${overlayOpacity}`]}`;
  const contentClass = `${styles.content} ${styles[`align_${align}`]}`;
  const sectionClass = `${styles.hero} ${styles[`size_${size}`]}`;

  return (
    <section 
      className={sectionClass} 
      style={imageUrl ? { backgroundImage: `url(${imageUrl})` } : undefined}
    >
      {videoUrl && (
        <video autoPlay loop muted playsInline className={styles.videoBg}>
          <source src={videoUrl} type="video/mp4" />
        </video>
      )}
      <div className={overlayClass}></div>
      <div className={contentClass}>
        <Reveal>
          <h1 className={styles.title}>{title}</h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={200}>
            <p className={styles.subtitle}>{subtitle}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
