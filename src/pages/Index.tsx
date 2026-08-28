import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Navigation from "@/components/Navigation";
import ThemeToggle from "@/components/ThemeToggle";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SkillsSection from "@/components/sections/SkillsSection";
import EducationSection from "@/components/sections/EducationSection";
import InterestsSection from "@/components/sections/InterestsSection";
import ContactSection from "@/components/sections/ContactSection";
import FooterSection from "@/components/sections/FooterSection";

const SITE_URL = "https://resume-showcase-template.lovable.app";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
    return () => clearTimeout(timer);
  }, [location]);

  return (
    <main className="min-h-screen bg-background">
      <Helmet>
        <title>Filip Pira — IT PM Support | Business Analyst</title>
        <meta
          name="description"
          content="CV online Filipa Piry — IT PM Support i Business Analyst. Doświadczenie, projekty, umiejętności i kontakt."
        />
        <link rel="canonical" href={`${SITE_URL}/`} />
        <meta property="og:url" content={`${SITE_URL}/`} />
      </Helmet>
      <Navigation />
      <ThemeToggle />

      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <InterestsSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
};

export default Index;
