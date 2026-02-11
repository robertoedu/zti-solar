import React, { useEffect, useRef, useState } from "react";
import styles from "./Differentials.module.css";

const Differentials = () => {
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

  const differentials = [
    {
      icon: "⚡",
      title: "Excelência Técnica",
      description:
        "Equipe especializada com anos de experiência em projetos elétricos e solares",
    },
    {
      icon: "🌿",
      title: "Energia Limpa",
      description:
        "Soluções 100% renováveis que reduzem impacto ambiental e suas contas",
    },
    {
      icon: "💬",
      title: "Atendimento Personalizado",
      description:
        "Cada projeto é único e recebe atenção dedicada do início ao fim",
    },
    {
      icon: "🎯",
      title: "Projetos Sob Medida",
      description:
        "Dimensionamento preciso para máxima eficiência e retorno do investimento",
    },
    {
      icon: "🚀",
      title: "Inovação Tecnológica",
      description:
        "Utilizamos os equipamentos mais modernos e eficientes do mercado",
    },
    {
      icon: "🌍",
      title: "Compromisso Ambiental",
      description:
        "Nossa missão é transformar o Brasil em referência em energia sustentável",
    },
  ];

  return (
    <section
      id="differentials"
      className={styles.differentials}
      ref={sectionRef}
    >
      <div className={`${styles.container} ${isVisible ? styles.visible : ""}`}>
        <h2 className={styles.title}>Nossos Diferenciais</h2>
        <p className={styles.subtitle}>
          O que nos torna a escolha ideal para seu projeto de energia solar
        </p>

        <div className={styles.grid}>
          {differentials.map((item, index) => (
            <div
              key={index}
              className={styles.card}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={styles.icon}>{item.icon}</div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDescription}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Differentials;
