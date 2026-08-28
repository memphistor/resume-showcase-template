import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-block text-accent text-sm font-medium tracking-wider uppercase mb-4"
        >
          O mnie
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold text-foreground mb-8 leading-tight"
        >
          Specjalista IT z pasją do zarządzania projektami i analizy biznesowej
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6 text-lg text-muted-foreground leading-relaxed"
        >
          <p>
            Jestem zaangażowany w kluczowe projekty w organizacjach, w tym projekty dla klientów 
            chcących świadczyć usługi bankowe w modelu BaaS, programy regulacyjne oraz naprawcze. 
            Współpracuję z klientami takimi jak Aion, Credex, InPost oraz z zewnętrznymi audytorami, w tym KPMG.
          </p>
          <p>
            Pełnię hybrydowe role zgodnie z zapotrzebowaniem projektu: Project Manager, PM Support, 
            Business Analyst, Account Manager. Prowadzę spotkania statusowe oraz skutecznie 
            komunikuję się z zespołem projektowym i interesariuszami.
          </p>
          <p>
            Interesuję się inwestycjami, ekonomią, kryptowalutami, zarządzaniem i analizą danych. 
            W wolnym czasie śledzę Formułę 1, futbol amerykański, gram w bilard i jeżdżę na rowerze górskim.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
        >
          {[
            { value: "3+", label: "Lata doświadczenia" },
            { value: "100+", label: "Przeszkolonych pracowników" },
            { value: "4", label: "Role w projektach" },
            { value: "2", label: "Certyfikaty zawodowe" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
