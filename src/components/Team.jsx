import React, { useEffect, useRef, useState } from "react";
import styles from "./Team.module.css";

const Team = () => {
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
    <section id="team" className={styles.team} ref={sectionRef}>
      <div className={`${styles.container} ${isVisible ? styles.visible : ""}`}>
        <h2 className={styles.title}>Equipe Técnica Especializada</h2>
        <div className={styles.content}>
          <div className={styles.icon}>👥</div>
          <p className={styles.description}>
            Profissionais especializados garantem excelência e inovação em cada
            projeto.
          </p>
          <p className={styles.description}>
            Nossa equipe é formada por engenheiros, técnicos e especialistas com
            vasta experiência no setor de energia solar e elétrica,
            comprometidos em entregar soluções de alta qualidade e performance.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Team;
