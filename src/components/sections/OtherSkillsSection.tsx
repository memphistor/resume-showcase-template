import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Languages, Users, Brain, Award } from "lucide-react";

const otherSkillsCategories = [
  {
    title: "Języki obce",
    icon: Languages,
    items: [
      { name: "Angielski", level: "C1 - Zaawansowany" },
      { name: "Niemiecki", level: "B1 - Średniozaawansowany" },
    ],
  },
  {
    title: "Umiejętności miękkie",
    icon: Users,
    items: [
      { name: "Komunikacja", level: "Doskonała" },
      { name: "Praca zespołowa", level: "Doskonała" },
      { name: "Rozwiązywanie problemów", level: "Zaawansowana" },
      { name: "Zarządzanie czasem", level: "Zaawansowana" },
    ],
  },
  {
    title: "Kompetencje",
    icon: Brain,
    items: [
      { name: "Metodyki Agile/Scrum", level: "" },
      { name: "Code Review", level: "" },
      { name: "Mentoring", level: "" },
      { name: "Prezentacje techniczne", level: "" },
    ],
  },
  {
    title: "Certyfikaty",
    icon: Award,
    items: [
      { name: "AWS Certified Developer", level: "2023" },
      { name: "Google Cloud Professional", level: "2022" },
    ],
  },
];

const OtherSkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="other-skills" className="py-32 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-block text-accent text-sm font-medium tracking-wider uppercase mb-4"
        >
          Inne umiejętności
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold text-foreground mb-16 leading-tight"
        >
          Więcej niż tylko kod
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {otherSkillsCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + categoryIndex * 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 hover:border-accent/50 transition-colors duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <category.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{category.title}</h3>
              </div>
              
              <div className="space-y-3">
                {category.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="flex items-center justify-between py-2 border-b border-border/50 last:border-0"
                  >
                    <span className="text-foreground">{item.name}</span>
                    {item.level && (
                      <span className="text-muted-foreground text-sm">{item.level}</span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OtherSkillsSection;
