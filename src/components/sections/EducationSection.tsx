import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, BookOpen, ExternalLink, GraduationCap } from "lucide-react";

const education = [
  {
    icon: GraduationCap,
    year: "2015-2019",
    title: "Inżynier Budownictwa Lądowego",
    institution: "Politechnika Łódzka",
    description: "Wydział Budownictwa, Architektury i Inżynierii Środowiska. Kierunek: Budownictwo.",
  },
];

const certifications = [
  {
    icon: Award,
    year: "Sierpień 2023",
    title: "Entry Certificate in Business Analysis (ECBA)",
    institution: "IIBA - International Institute of Business Analysis",
    description: "Certyfikat nr 79324317 potwierdzający podstawowe kompetencje w analizie biznesowej.",
    url: "https://www.credly.com/users/filip-pira",
  },
  {
    icon: Award,
    year: "Luty 2023",
    title: "Professional Scrum Master I (PSM I)",
    institution: "Scrum.org",
    description: "Certyfikat potwierdzający fundamentalną wiedzę z zakresu Scrum i umiejętność stosowania terminologii zgodnej ze Scrum Guide.",
    url: "https://www.scrum.org/certificates",
  },
  {
    icon: BookOpen,
    year: "2022-2023",
    title: "Kurs analizy biznesowej",
    institution: "Analizait.pl",
    description: "Kompleksowy kurs z zakresu analizy biznesowej i systemowej.",
    url: "https://analizait.pl/",
  },
  {
    icon: BookOpen,
    year: "2022",
    title: "UML i BPMN",
    institution: "Udemy",
    description: "Kurs modelowania procesów biznesowych i systemowych z wykorzystaniem UML i BPMN.",
    url: "https://www.udemy.com/",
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
          Certyfikaty i kursy
        </motion.h2>

        {/* Certifications and Courses */}
        <div className="space-y-8 mb-16">
          {certifications.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={index}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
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
                  <h3 className="text-xl font-bold text-foreground mt-1 flex items-center gap-2">
                    {item.title}
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                  </h3>
                  <p className="text-muted-foreground font-medium mt-1">{item.institution}</p>
                  <p className="text-muted-foreground mt-2">{item.description}</p>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Education Section */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-2xl font-bold text-foreground mb-8"
        >
          Wykształcenie
        </motion.h3>

        <div className="space-y-8">
          {education.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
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
