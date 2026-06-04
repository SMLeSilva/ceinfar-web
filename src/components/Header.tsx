"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const getLinkClass = (path: string) => {
    return pathname === path ? `${styles.link} ${styles.active}` : styles.link;
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link href="/" className={styles.logoLink}>
            <img src="/logo.png" alt="CEINFAR Logo" className={styles.logoImg} />
            <span>CEINFAR</span>
          </Link>
        </div>

        <button 
          className={styles.menuButton} 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
          aria-expanded={isOpen}
        >
          <span className={`${styles.hamburger} ${isOpen ? styles.open : ""}`}></span>
        </button>

        <div className={`${styles.navContainer} ${isOpen ? styles.navOpen : ""}`}>
          <nav className={styles.nav}>
            <Link href="/" className={getLinkClass("/")}>Home</Link>
            <Link href="/noticias" className={getLinkClass("/noticias")}>Notícias</Link>
            <Link href="/professores" className={getLinkClass("/professores")}>Professores</Link>
            <Link href="/equipamentos" className={getLinkClass("/equipamentos")}>Equipamentos</Link>
            <Link href="/mestrado-profissional" className={getLinkClass("/mestrado-profissional")}>Mestrado Profissional</Link>
          </nav>
          <div className={styles.adminNav}>
             <Link href="/admin" className={styles.adminBtn}>Acesso Institucional</Link>
          </div>
        </div>
      </div>
    </header>
  );
}
