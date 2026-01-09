import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Timeline, TimelineItem } from "@/components/ui/timeline";

const experiences = [
  {
    date: "2022 - Obecnie",
    title: "Senior Software Engineer",
    company: "Tech Corporation Sp. z o.o.",
    description: "Kierowanie zespołem 8 programistów, architektura systemów mikrousługowych, wdrażanie najlepszych praktyk DevOps. Redukcja czasu deploymentu o 60%.",
  },
  {
    date: "2019 - 2022",
    title: "Full Stack Developer",
    company: "Startup Innovation S.A.",
    description: "Budowa platformy SaaS od zera, integracje z zewnętrznymi API, optymalizacja wydajności aplikacji. Wzrost bazy użytkowników z 0 do 100k.",
  },
  {
    date: "2017 - 2019",
    title: "Frontend Developer",
    company: "Digital Agency",
    description: "Tworzenie responsywnych interfejsów użytkownika, implementacja systemów designowych, współpraca z zespołem UX/UI.",
  },
  {
    date: "2015 - 2017",
    title: "Junior Developer",
    company: "Software House Kraków",
    description: "Nauka podstaw programowania w środowisku produkcyjnym, udział w projektach dla klientów z sektora finansowego i e-commerce.",
  },
  {
    date: "2014 - 2015",
    title: "Praktykant / Stażysta",
    company: "IT Solutions",
    description: "Pierwsze kroki w branży IT, wsparcie zespołu deweloperskiego, nauka metodologii Agile i podstaw pracy z kodem produkcyjnym.",
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-32 px-6 bg-secondary/30">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-block text-accent text-sm font-medium tracking-wider uppercase mb-4"
        >
          Doświadczenie
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold text-foreground mb-16 leading-tight"
        >
          Moja ścieżka kariery
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Timeline>
            {experiences.map((exp, index) => (
              <TimelineItem
                key={index}
                date={exp.date}
                title={exp.title}
                company={exp.company}
                description={exp.description}
                isLast={index === experiences.length - 1}
              />
            ))}
          </Timeline>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
