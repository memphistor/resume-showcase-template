import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  TrendingUp, 
  Bitcoin, 
  Gamepad2, 
  Car, 
  Trophy, 
  Bike,
  Target
} from "lucide-react";

const interests = [
  {
    icon: TrendingUp,
    title: "Inwestycje",
    description: "Aktywne zarządzanie portfelem inwestycyjnym i analiza rynków finansowych",
  },
  {
    icon: Bitcoin,
    title: "Kryptowaluty",
    description: "Śledzenie trendów blockchain, DeFi i analiza on-chain",
  },
  {
    icon: Car,
    title: "Formuła 1",
    description: "Pasjonat motorsportu, strategii wyścigowych i technologii",
  },
  {
    icon: Gamepad2,
    title: "Sim racing",
    description: "Wirtualne wyścigi, praca nad techniką jazdy i setupem auta",
  },
  {
    icon: Trophy,
    title: "Futbol amerykański",
    description: "Kibic NFL, analiza taktyk i strategii gry",
  },
  {
    icon: Target,
    title: "Bilard",
    description: "Rekreacyjna gra w bilard i doskonalenie techniki",
  },
  {
    icon: Bike,
    title: "Kolarstwo górskie",
    description: "Aktywność na świeżym powietrzu i eksploracja tras MTB",
  },
];

const InterestsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="interests" className="py-32 px-6 bg-secondary/30">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-block text-accent text-sm font-medium tracking-wider uppercase mb-4"
        >
          Zainteresowania
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight"
        >
          Poza pracą
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-muted-foreground mb-12 max-w-2xl"
        >
          Moje pasje i zainteresowania, które rozwijam w wolnym czasie i które wpływają 
          na mój sposób myślenia analitycznego.
        </motion.p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {interests.map((interest, index) => {
            const Icon = interest.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="group bg-card border border-border rounded-2xl p-6 hover:border-accent/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {interest.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {interest.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default InterestsSection;
