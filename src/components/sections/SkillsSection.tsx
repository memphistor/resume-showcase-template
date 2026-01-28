import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Languages, Users, Brain, Wrench } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  const technicalSkillCategories = [
    {
      title: t("skills.cat.analysis"),
      skills: ["Excel (Advanced)", "Power Query", "VBA", "Power Automate"],
    },
    {
      title: t("skills.cat.databases"),
      skills: ["SQL (Intermediate)", "MySQL", "PostgreSQL", "ETL"],
    },
    {
      title: t("skills.cat.modeling"),
      skills: ["UML (Basic)", "BPMN (Basic)", "Requirements Analysis"],
    },
    {
      title: t("skills.cat.programming"),
      skills: ["Python (Basic)", "Replit", "PyCharm", "MS VBA"],
    },
  ];

  const toolsAndSoftware = [
    {
      title: t("skills.cat.pm"),
      tools: ["Jira", "Confluence", "Trello"],
    },
    {
      title: t("skills.cat.docs"),
      tools: ["Document360", "Developerhub", "Canva"],
    },
    {
      title: t("skills.cat.communication"),
      tools: ["Google Chat", "Teams", "Slack", "Discord"],
    },
    {
      title: t("skills.cat.environment"),
      tools: ["Windows", "MacOS", "MS Office", "Google Workspace"],
    },
  ];

  const otherSkillsCategories = [
    {
      title: t("skills.cat.language"),
      icon: Languages,
      items: [
        { name: "English", level: "B2/C1" },
      ],
    },
    {
      title: t("skills.cat.methodologies"),
      icon: Brain,
      items: [
        { name: "Agile / Scrum", level: "PSM I" },
        { name: "Scrumban", level: "" },
        { name: "Business Analysis", level: "ECBA" },
      ],
    },
    {
      title: t("skills.cat.soft"),
      icon: Users,
      items: [
        { name: t("skills.soft.stakeholders"), level: "" },
        { name: t("skills.soft.meetings"), level: "" },
        { name: t("skills.soft.presentations"), level: "" },
        { name: t("skills.soft.training"), level: "" },
        { name: t("skills.soft.teamManagement"), level: "" },
      ],
    },
  ];

  return (
    <section id="skills" className="py-32 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-block text-accent text-sm font-medium tracking-wider uppercase mb-4"
        >
          {t("skills.label")}
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold text-foreground mb-16 leading-tight"
        >
          {t("skills.title")}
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
            <h3 className="text-2xl font-semibold text-foreground">{t("skills.technical")}</h3>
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
            <h3 className="text-2xl font-semibold text-foreground">{t("skills.tools")}</h3>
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
            <h3 className="text-2xl font-semibold text-foreground">{t("skills.other")}</h3>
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
