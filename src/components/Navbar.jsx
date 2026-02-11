import React, { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Detectar scroll para adicionar sombra na navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll suave para seções
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>☀️</span>
          <span className={styles.logoText}>ZTI Solar</span>
        </div>

        {/* Menu hamburguer mobile */}
        <button
          className={styles.menuToggle}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Links de navegação */}
        <ul className={`${styles.navLinks} ${menuOpen ? styles.open : ""}`}>
          <li>
            <a onClick={() => scrollToSection("hero")}>Início</a>
          </li>
          <li>
            <a onClick={() => scrollToSection("about")}>Sobre</a>
          </li>
          <li>
            <a onClick={() => scrollToSection("investment")}>Investimento</a>
          </li>
          <li>
            <a onClick={() => scrollToSection("differentials")}>Diferenciais</a>
          </li>
          <li>
            <a onClick={() => scrollToSection("contact")}>Contato</a>
          </li>
        </ul>

        <a
          href="https://wa.me/5551989362059"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.ctaButton}
        >
          Fale Conosco
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
