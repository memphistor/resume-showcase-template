import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const FooterSection = () => {
  const { t } = useLanguage();

  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-muted-foreground text-sm">
            {t("footer.rights")}
          </p>
          <p className="text-muted-foreground text-sm">
            {t("footer.builtWith")}
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default FooterSection;
