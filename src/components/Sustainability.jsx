import React, { useEffect, useRef, useState } from "react";
import styles from "./Sustainability.module.css";

const Sustainability = () => {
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
    <section
      id="sustainability"
      className={styles.sustainability}
      ref={sectionRef}
    >
      <div className={`${styles.container} ${isVisible ? styles.visible : ""}`}>
        <h2 className={styles.title}>Compromisso com a Sustentabilidade</h2>
        <div className={styles.content}>
          <div className={styles.iconGrid}>
            <div className={styles.iconItem}>
              <span className={styles.icon}>🌍</span>
              <p>Planeta Sustentável</p>
            </div>
            <div className={styles.iconItem}>
              <span className={styles.icon}>♻️</span>
              <p>Energia Renovável</p>
            </div>
            <div className={styles.iconItem}>
              <span className={styles.icon}>🌱</span>
              <p>Futuro Verde</p>
            </div>
          </div>
          <p className={styles.description}>
            Acreditamos que a energia solar é o caminho para um futuro mais
            limpo e sustentável. Cada projeto que realizamos contribui para a
            redução de emissões de carbono e para a preservação do meio
            ambiente.
          </p>
          <p className={styles.description}>
            Ao escolher a ZTI Solar, você investe não apenas em economia, mas em
            um planeta melhor para as próximas gerações.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Sustainability;
