import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: 0.6 }}
      className="fixed top-6 right-20 z-50"
    >
      <button
        onClick={() => setLanguage(language === "pl" ? "en" : "pl")}
        className="w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm border border-border hover:border-accent hover:bg-card transition-all duration-300 flex items-center justify-center text-sm font-semibold text-accent"
        aria-label={language === "pl" ? "Switch to English" : "Przełącz na polski"}
      >
        {language === "pl" ? "EN" : "PL"}
      </button>
    </motion.div>
  );
};

export default LanguageToggle;
