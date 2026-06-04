import Link from "next/link";
import styles from "./not-found.module.css";
import Reveal from "@/components/Reveal";

export default function NotFound() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <Reveal>
          <div className={styles.content}>
            <div className={styles.imageWrapper}>
              <img src="/404-illustration.png" alt="404 Erro" className={styles.illustration} />
            </div>
            <h1 className={styles.title}>Elemento não encontrado</h1>
            <p className={styles.text}>
              Parece que o conteúdo que você está procurando não está em nosso banco de dados. 
              Pode ter sido movido ou ainda está em fase de pesquisa.
            </p>
            <div className={styles.actions}>
              <Link href="/" className={styles.primaryBtn}>Voltar para a Home</Link>
              <Link href="/noticias" className={styles.secondaryBtn}>Ver Notícias</Link>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
