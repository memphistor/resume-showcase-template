import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, BookOpen } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const EducationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  const education = [
    {
      icon: BookOpen,
      yearKey: "edu.university.year",
      titleKey: "edu.university.title",
      institutionKey: "edu.university.institution",
      descriptionKey: "edu.university.description",
    },
    {
      icon: Award,
      yearKey: "edu.ecba.year",
      titleKey: "edu.ecba.title",
      institutionKey: "edu.ecba.institution",
      descriptionKey: "edu.ecba.description",
    },
    {
      icon: Award,
      yearKey: "edu.psm.year",
      titleKey: "edu.psm.title",
      institutionKey: "edu.psm.institution",
      descriptionKey: "edu.psm.description",
    },
    {
      icon: BookOpen,
      yearKey: "edu.ba.year",
      titleKey: "edu.ba.title",
      institutionKey: "edu.ba.institution",
      descriptionKey: "edu.ba.description",
    },
    {
      icon: BookOpen,
      yearKey: "edu.uml.year",
      titleKey: "edu.uml.title",
      institutionKey: "edu.uml.institution",
      descriptionKey: "edu.uml.description",
    },
  ];

  return (
    <section id="education" className="py-32 px-6 bg-secondary/30">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-block text-accent text-sm font-medium tracking-wider uppercase mb-4"
        >
          {t("edu.label")}
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold text-foreground mb-16 leading-tight"
        >
          {t("edu.title")}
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
                  <span className="text-sm text-accent font-medium">{t(item.yearKey)}</span>
                  <h3 className="text-xl font-bold text-foreground mt-1">{t(item.titleKey)}</h3>
                  <p className="text-muted-foreground font-medium mt-1">{t(item.institutionKey)}</p>
                  <p className="text-muted-foreground mt-2">{t(item.descriptionKey)}</p>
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
