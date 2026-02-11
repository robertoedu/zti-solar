import React, { useEffect, useRef, useState } from "react";
import styles from "./InvestmentPlant.module.css";

const InvestmentPlant = () => {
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
    <section id="investment" className={styles.investment} ref={sectionRef}>
      <div className={`${styles.container} ${isVisible ? styles.visible : ""}`}>
        <h2 className={styles.title}>Usina Solar de Investimento</h2>
        <p className={styles.subtitle}>
          Invista em energia solar e garanta retorno financeiro sustentável
        </p>

        <div className={styles.highlightCard}>
          <div className={styles.cardIcon}>💰</div>
          <h3 className={styles.cardTitle}>Retorno Atrativo</h3>
          <div className={styles.returnHighlight}>
            <span className={styles.returnValue}>até 2%</span>
            <span className={styles.returnPeriod}>ao mês</span>
          </div>
          <p className={styles.cardDescription}>
            Nossos projetos de usina solar oferecem retorno potencial
            competitivo, aliando rentabilidade e sustentabilidade em um único
            investimento.
          </p>
          <ul className={styles.benefits}>
            <li>✓ Energia limpa e renovável</li>
            <li>✓ Retorno consistente</li>
            <li>✓ Valorização do patrimônio</li>
            <li>✓ Impacto ambiental positivo</li>
          </ul>
          <a
            href="https://wa.me/5551989362059?text=Gostaria de saber mais sobre a Usina Solar de Investimento"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.investButton}
          >
            Saiba Mais Sobre Investimento
          </a>
        </div>
      </div>
    </section>
  );
};

export default InvestmentPlant;
