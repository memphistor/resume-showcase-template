import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  TrendingUp, 
  Bitcoin, 
  BarChart3, 
  Car, 
  Trophy, 
  Bike,
  Target
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const InterestsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  const interests = [
    {
      icon: TrendingUp,
      titleKey: "interests.investments",
      descriptionKey: "interests.investments.desc",
    },
    {
      icon: Bitcoin,
      titleKey: "interests.crypto",
      descriptionKey: "interests.crypto.desc",
    },
    {
      icon: BarChart3,
      titleKey: "interests.economics",
      descriptionKey: "interests.economics.desc",
    },
    {
      icon: Car,
      titleKey: "interests.f1",
      descriptionKey: "interests.f1.desc",
    },
    {
      icon: Trophy,
      titleKey: "interests.nfl",
      descriptionKey: "interests.nfl.desc",
    },
    {
      icon: Target,
      titleKey: "interests.billiards",
      descriptionKey: "interests.billiards.desc",
    },
    {
      icon: Bike,
      titleKey: "interests.mtb",
      descriptionKey: "interests.mtb.desc",
    },
  ];

  return (
    <section id="interests" className="py-32 px-6 bg-secondary/30">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-block text-accent text-sm font-medium tracking-wider uppercase mb-4"
        >
          {t("interests.label")}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight"
        >
          {t("interests.title")}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-muted-foreground mb-12 max-w-2xl"
        >
          {t("interests.description")}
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
                  {t(interest.titleKey)}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t(interest.descriptionKey)}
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
