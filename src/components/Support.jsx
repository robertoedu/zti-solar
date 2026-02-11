import React, { useEffect, useRef, useState } from "react";
import styles from "./Support.module.css";

const Support = () => {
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
    <section id="support" className={styles.support} ref={sectionRef}>
      <div className={`${styles.container} ${isVisible ? styles.visible : ""}`}>
        <h2 className={styles.title}>Suporte Completo</h2>
        <div className={styles.content}>
          <div className={styles.icon}>🛠️</div>
          <p className={styles.description}>
            Na ZTI Solar, nosso compromisso vai além da instalação. Oferecemos
            suporte técnico completo, acompanhamento pós-venda e manutenção
            preventiva para garantir o máximo desempenho do seu sistema solar.
          </p>
          <p className={styles.description}>
            Nossa equipe está sempre disponível para esclarecer dúvidas,
            realizar monitoramento remoto e intervir rapidamente em caso de
            necessidade, assegurando tranquilidade e eficiência contínua.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Support;
