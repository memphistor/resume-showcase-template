import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Languages, Users, Brain, Wrench, Briefcase } from "lucide-react";

const technicalSkillCategories = [
  {
    title: "Analiza i raportowanie",
    skills: ["Excel (zaawansowany)", "Power Query", "VBA", "Power Automate"],
  },
  {
    title: "Bazy danych",
    skills: ["SQL (średniozaawansowany)", "MySQL", "PostgreSQL", "ETL"],
  },
  {
    title: "Modelowanie",
    skills: ["UML (podstawowy)", "BPMN (podstawowy)", "Analiza wymagań"],
  },
  {
    title: "Programowanie",
    skills: ["Python (podstawowy)", "Replit", "PyCharm", "MS VBA"],
  },
];

const toolsAndSoftware = [
  {
    title: "Zarządzanie projektami",
    tools: ["Jira", "Confluence", "Trello"],
  },
  {
    title: "Dokumentacja",
    tools: ["Document360", "Developerhub", "Canva"],
  },
  {
    title: "Komunikacja",
    tools: ["Google Chat", "Teams", "Slack", "Discord"],
  },
  {
    title: "Środowisko pracy",
    tools: ["Windows", "MacOS", "MS Office", "Google Workspace"],
  },
];

const managementSkillCategories = [
  {
    title: "Metodyki i frameworki",
    skills: ["Analiza biznesowa", "Agile", "Scrum", "Scrumban", "Kanban", "Waterfall"],
  },
  {
    title: "Zarządzanie projektem",
    skills: [
      "Planowanie i harmonogramowanie",
      "Zarządzanie zakresem",
      "Zarządzanie ryzykiem",
      "Zarządzanie budżetem",
      "Roadmapy produktowe",
    ],
  },
  {
    title: "Zarządzanie zespołem",
    skills: [
      "Budowanie zespołu",
      "Delegowanie zadań",
      "Motywowanie",
      "Rozwiązywanie konfliktów",
      "Mentoring",
    ],
  },
  {
    title: "Interesariusze i komunikacja",
    skills: [
      "Zbieranie wymagań",
      "Zarządzanie oczekiwaniami",
      "Raportowanie statusu",
      "Prezentacje dla zarządu",
      "Negocjacje",
    ],
  },
];

const otherSkillsCategories = [
  {
    title: "Języki",
    icon: Languages,
    items: [
      { name: "Polski (ojczysty)", level: "" },
      { name: "Angielski", level: "B2/C1" },
    ],
  },
  {
    title: "Metodyki",
    icon: Brain,
    items: [
      { name: "Analiza biznesowa", level: "ECBA" },
      { name: "Agile", level: "" },
      { name: "Scrum", level: "PSM I" },
      { name: "Scrumban", level: "" },
    ],
  },
  {
    title: "Umiejętności miękkie",
    icon: Users,
    items: [
      { name: "Komunikacja z interesariuszami", level: "" },
      { name: "Prowadzenie spotkań", level: "" },
      { name: "Prezentacje dla zarządu", level: "" },
      { name: "Szkolenia i mentoring", level: "" },
      { name: "Zarządzanie zespołem", level: "" },
    ],
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-block text-accent text-sm font-medium tracking-wider uppercase mb-4"
        >
          Umiejętności
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold text-foreground mb-16 leading-tight"
        >
          Mój arsenał kompetencji
        </motion.h2>

        {/* Technical Skills Subsection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <Code2 className="w-5 h-5 text-accent" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground">Techniczne</h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {technicalSkillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + categoryIndex * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6"
              >
                <h4 className="text-lg font-semibold text-foreground mb-4">{category.title}</h4>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1.5 bg-secondary text-secondary-foreground text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tools & Software Subsection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <Wrench className="w-5 h-5 text-accent" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground">Narzędzia i programy</h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {toolsAndSoftware.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.45 + categoryIndex * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6"
              >
                <h4 className="text-lg font-semibold text-foreground mb-4">{category.title}</h4>
                <div className="flex flex-wrap gap-2">
                  {category.tools.map((tool, toolIndex) => (
                    <span
                      key={toolIndex}
                      className="px-3 py-1.5 bg-secondary text-secondary-foreground text-sm rounded-full"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Management Skills Subsection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-accent" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground">Zarządzanie</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {managementSkillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + categoryIndex * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6"
              >
                <h4 className="text-lg font-semibold text-foreground mb-4">{category.title}</h4>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1.5 bg-secondary text-secondary-foreground text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Other Skills Subsection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-accent" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground">Inne kompetencje</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {otherSkillsCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.65 + categoryIndex * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                    <category.icon className="w-5 h-5 text-foreground" />
                  </div>
                  <h4 className="text-lg font-semibold text-foreground">{category.title}</h4>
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
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
