import React, { useEffect, useRef, useState } from "react";
import styles from "./About.module.css";

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 },
    );

    const currentSection = sectionRef.current;
    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, []);

  return (
    <section id="about" className={styles.about} ref={sectionRef}>
      <div className={`${styles.container} ${isVisible ? styles.visible : ""}`}>
        <div className={styles.header}>
          <h2 className={styles.title}>Sobre a ZTI Solar</h2>
          <p className={styles.subtitle}>
            Da telecomunicação para a energia solar: trazendo inovação e
            excelência
          </p>
        </div>

        <div className={styles.cardsGrid}>
          {/* Card 1 - Expertise */}
          <div className={styles.card}>
            <div className={styles.cardIcon}>🛠️</div>
            <h3 className={styles.cardTitle}>Expertise Técnica</h3>
            <p className={styles.cardText}>
              Raízes sólidas em telecomunicações aplicadas ao mercado solar.
              Soluções inovadoras para residências, empresas e investidores.
            </p>
          </div>

          {/* Card 2 - Missão */}
          <div className={styles.card}>
            <div className={styles.cardIcon}>☀️</div>
            <h3 className={styles.cardTitle}>Nossa Missão</h3>
            <p className={styles.cardText}>
              Democratizar energia limpa e renovável. Promover sustentabilidade
              e um futuro mais verde e econômico.
            </p>
          </div>

          {/* Card 3 - Compromisso */}
          <div className={styles.card}>
            <div className={styles.cardIcon}>✨</div>
            <h3 className={styles.cardTitle}>Compromisso</h3>
            <p className={styles.cardText}>
              Conhecimento técnico, atendimento personalizado e excelência.
              Projetos que geram valor real e duradouro.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
