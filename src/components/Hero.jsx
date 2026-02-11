import React, { useEffect, useState } from "react";
import styles from "./Hero.module.css";

const Hero = () => {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    // Animação de entrada com pequeno delay
    const timer = setTimeout(() => setFadeIn(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero" className={styles.hero}>
      <div className={`${styles.container} ${fadeIn ? styles.fadeIn : ""}`}>
        {/* Conteúdo do texto - Esquerda */}
        <div className={styles.content}>
          <h1 className={styles.title}>
            Iluminando seu futuro com energia solar sustentável
          </h1>
          <p className={styles.subtitle}>
            Soluções inteligentes em energia solar para residências, empresas e
            investidores.
          </p>
          <div className={styles.buttons}>
            <a
              href="#contact"
              className={styles.primaryButton}
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Solicitar Orçamento
            </a>
            <a
              href="https://wa.me/5551989362059"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryButton}
            >
              <span className={styles.whatsappIcon}>💬</span>
              Falar no WhatsApp
            </a>
          </div>
        </div>

        {/* Imagem ilustrativa - Direita */}
        <div className={styles.imageContainer}>
          <div className={styles.imagePlaceholder}>
            <div className={styles.solarPanel}>
              <div className={styles.sunIcon}>☀️</div>
              <div className={styles.energyWaves}>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
