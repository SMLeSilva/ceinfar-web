"use client";

import styles from "../app/noticias/noticias.module.css";

export default function NewsletterForm() {
  return (
    <form className={styles.newsletterForm} onSubmit={(e) => e.preventDefault()}>
      <input 
        type="email" 
        placeholder="Seu melhor e-mail" 
        required 
        className={styles.newsletterInput} 
      />
      <button type="submit" className={styles.newsletterButton}>
        Inscrever-se
      </button>
    </form>
  );
}
