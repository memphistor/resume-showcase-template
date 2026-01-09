import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, BookOpen } from "lucide-react";

const education = [
  {
    icon: GraduationCap,
    year: "2010 - 2015",
    title: "Magister Informatyki",
    institution: "Politechnika Warszawska",
    description: "Specjalizacja: Inżynieria Oprogramowania. Praca magisterska wyróżniona przez komisję.",
  },
  {
    icon: Award,
    year: "2023",
    title: "AWS Solutions Architect Professional",
    institution: "Amazon Web Services",
    description: "Certyfikat potwierdzający zaawansowane umiejętności w projektowaniu systemów chmurowych.",
  },
  {
    icon: BookOpen,
    year: "2021",
    title: "Executive Leadership Program",
    institution: "INSEAD Business School",
    description: "Program rozwijający kompetencje liderskie i zarządcze w organizacjach technologicznych.",
  },
];

const EducationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-32 px-6 bg-secondary/30">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-block text-accent text-sm font-medium tracking-wider uppercase mb-4"
        >
          Edukacja
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold text-foreground mb-16 leading-tight"
        >
          Wykształcenie i certyfikaty
        </motion.h2>

        <div className="space-y-8">
          {education.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="flex gap-6 p-6 bg-card border border-border rounded-2xl hover:border-accent/50 transition-all duration-300 group"
              >
                <div className="flex-shrink-0 w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                  <Icon className="w-7 h-7 text-accent" />
                </div>
                <div className="flex-1">
                  <span className="text-sm text-accent font-medium">{item.year}</span>
                  <h3 className="text-xl font-bold text-foreground mt-1">{item.title}</h3>
                  <p className="text-muted-foreground font-medium mt-1">{item.institution}</p>
                  <p className="text-muted-foreground mt-2">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
