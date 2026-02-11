import React from "react";
import styles from "./Footer.module.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>☀️</span>
          <span className={styles.logoText}>ZTI Solar</span>
        </div>
        <p className={styles.tagline}>
          Energia limpa para um futuro sustentável
        </p>
        <p className={styles.copyright}>
          © {currentYear} ZTI Solar. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
