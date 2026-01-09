import { motion } from "framer-motion";

const FooterSection = () => {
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
            © 2024 Imię Nazwisko. Wszelkie prawa zastrzeżone.
          </p>
          <p className="text-muted-foreground text-sm">
            Zbudowane z pasją i kodem ☕
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default FooterSection;
