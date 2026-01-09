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
          Pasjonat technologii z misją tworzenia lepszych produktów cyfrowych
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6 text-lg text-muted-foreground leading-relaxed"
        >
          <p>
            Od ponad dekady pracuję nad projektami, które zmieniają sposób w jaki ludzie 
            korzystają z technologii. Moją specjalnością jest łączenie głębokiej wiedzy 
            technicznej z intuicyjnym podejściem do user experience.
          </p>
          <p>
            Wierzę, że najlepsze rozwiązania powstają na przecięciu innowacji i pragmatyzmu. 
            Każdy projekt traktuję jako okazję do stworzenia czegoś wyjątkowego – produktu, 
            który nie tylko działa, ale też zachwyca.
          </p>
          <p>
            Poza kodowaniem interesuję się architekturą systemów, zarządzaniem zespołami 
            technicznymi i mentorowanie młodszych programistów.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
        >
          {[
            { value: "10+", label: "Lat doświadczenia" },
            { value: "50+", label: "Zrealizowanych projektów" },
            { value: "20+", label: "Zadowolonych klientów" },
            { value: "5", label: "Krajów współpracy" },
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
