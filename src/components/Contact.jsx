import React, { useEffect, useRef, useState } from "react";
import styles from "./Contact.module.css";

const Contact = () => {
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
    <section id="contact" className={styles.contact} ref={sectionRef}>
      <div className={`${styles.container} ${isVisible ? styles.visible : ""}`}>
        <h2 className={styles.title}>Pronto para migrar para energia solar?</h2>
        <p className={styles.subtitle}>
          Entre em contato e descubra como podemos transformar sua relação com
          energia
        </p>

        <div className={styles.contactInfo}>
          <div className={styles.infoCard}>
            <div className={styles.icon}>📍</div>
            <h3>Endereço</h3>
            <p>Rua 7 de Setembro - 1073 - Sala 2</p>
            <p>Gramado Xavier – RS</p>
          </div>

          <div className={styles.infoCard}>
            <div className={styles.icon}>📱</div>
            <h3>WhatsApp</h3>
            <a
              href="https://wa.me/5551989362059"
              target="_blank"
              rel="noopener noreferrer"
            >
              +55 51 98936-2059
            </a>
          </div>

          <div className={styles.infoCard}>
            <div className={styles.icon}>✉️</div>
            <h3>E-mail</h3>
            <a href="mailto:atendimento@ztisolar.com.br">
              atendimento@ztisolar.com.br
            </a>
          </div>
        </div>

        <div className={styles.ctaButtons}>
          <a
            href="https://wa.me/5551989362059?text=Olá! Gostaria de solicitar um orçamento para energia solar."
            target="_blank"
            rel="noopener noreferrer"
            className={styles.whatsappButton}
          >
            💬 Solicitar Orçamento pelo WhatsApp
          </a>
          <a
            href="mailto:atendimento@ztisolar.com.br?subject=Solicitação de Orçamento"
            className={styles.emailButton}
          >
            ✉️ Enviar E-mail
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
