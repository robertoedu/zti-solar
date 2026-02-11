import React, { useState, useEffect } from "react";
import styles from "./WhatsAppButton.module.css";

const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Mostrar o botão após um pequeno scroll
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <a
      href="https://wa.me/5551989362059?text=Olá! Gostaria de saber mais sobre energia solar."
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.whatsappButton} ${isVisible ? styles.visible : ""}`}
      aria-label="Falar no WhatsApp"
    >
      <span className={styles.icon}>💬</span>
    </a>
  );
};

export default WhatsAppButton;
