import React from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import InvestmentPlant from "./InvestmentPlant";
import Differentials from "./Differentials";
import Team from "./Team";
import Support from "./Support";
import Sustainability from "./Sustainability";
import Contact from "./Contact";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";

/**
 * LandingPage - Componente principal que organiza toda a estrutura da página
 * Importa e renderiza todos os componentes da landing page em ordem
 */
const LandingPage = () => {
  return (
    <>
      {/* Navegação fixa no topo */}
      <Navbar />

      {/* Seção Hero - Banner principal */}
      <Hero />

      {/* Seção Sobre a empresa */}
      <About />

      {/* Seção Usina Solar de Investimento */}
      <InvestmentPlant />

      {/* Seção Diferenciais */}
      <Differentials />

      {/* Seção Equipe Técnica */}
      <Team />

      {/* Seção Suporte */}
      <Support />

      {/* Seção Sustentabilidade */}
      <Sustainability />

      {/* Seção Contato */}
      <Contact />

      {/* Rodapé */}
      <Footer />

      {/* Botão flutuante do WhatsApp */}
      <WhatsAppButton />
    </>
  );
};

export default LandingPage;
