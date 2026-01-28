import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Building2, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import vodenoLogo from "@/assets/logos/vodeno-logo.svg";
import targetproLogo from "@/assets/logos/targetpro-logo.svg";
import gabiLogo from "@/assets/logos/gabi-logo.svg";

interface Project {
  id: string;
  nameKey: string;
  roleKey: string;
  technologies: string[];
  resultKey: string;
}

interface Position {
  titleKey: string;
  periodKey: string;
  responsibilityKeys: string[];
  projects: Project[];
}

interface Company {
  nameKey: string;
  logo?: string;
  periodKey: string;
  totalTimeKey: string;
  descriptionKey: string;
  positions: Position[];
}

const companies: Company[] = [
  {
    nameKey: "exp.vodeno.name",
    logo: vodenoLogo,
    periodKey: "exp.vodeno.period",
    totalTimeKey: "exp.vodeno.totalTime",
    descriptionKey: "exp.vodeno.description",
    positions: [
      {
        titleKey: "exp.vodeno.pos1.title",
        periodKey: "exp.vodeno.pos1.period",
        responsibilityKeys: [
          "exp.vodeno.pos1.resp1",
          "exp.vodeno.pos1.resp2",
          "exp.vodeno.pos1.resp3",
          "exp.vodeno.pos1.resp4",
          "exp.vodeno.pos1.resp5",
          "exp.vodeno.pos1.resp6",
        ],
        projects: [
          {
            id: "vodeno-baas-clients",
            nameKey: "exp.vodeno.proj1.name",
            roleKey: "exp.vodeno.proj1.role",
            technologies: ["Google Workspace", "Confluence", "Jira", "Developerhub"],
            resultKey: "exp.vodeno.proj1.result",
          },
          {
            id: "vodeno-pm-projects",
            nameKey: "exp.vodeno.proj2.name",
            roleKey: "exp.vodeno.proj2.role",
            technologies: ["Jira", "Confluence", "Google Workspace"],
            resultKey: "exp.vodeno.proj2.result",
          },
        ],
      },
    ],
  },
  {
    nameKey: "exp.targetpro.name",
    logo: targetproLogo,
    periodKey: "exp.targetpro.period",
    totalTimeKey: "exp.targetpro.totalTime",
    descriptionKey: "exp.targetpro.description",
    positions: [
      {
        titleKey: "exp.targetpro.pos1.title",
        periodKey: "exp.targetpro.pos1.period",
        responsibilityKeys: [
          "exp.targetpro.pos1.resp1",
          "exp.targetpro.pos1.resp2",
          "exp.targetpro.pos1.resp3",
          "exp.targetpro.pos1.resp4",
          "exp.targetpro.pos1.resp5",
        ],
        projects: [
          {
            id: "targetpro-reporting",
            nameKey: "exp.targetpro.proj1.name",
            roleKey: "exp.targetpro.proj1.role",
            technologies: ["Excel", "VBA", "Power Query", "Power Automate", "SQL"],
            resultKey: "exp.targetpro.proj1.result",
          },
        ],
      },
    ],
  },
  {
    nameKey: "exp.self.name",
    periodKey: "exp.self.period",
    totalTimeKey: "exp.self.totalTime",
    descriptionKey: "exp.self.description",
    positions: [
      {
        titleKey: "exp.self.pos1.title",
        periodKey: "exp.self.pos1.period",
        responsibilityKeys: [
          "exp.self.pos1.resp1",
          "exp.self.pos1.resp2",
          "exp.self.pos1.resp3",
          "exp.self.pos1.resp4",
          "exp.self.pos1.resp5",
        ],
        projects: [
          {
            id: "trading-risk-management",
            nameKey: "exp.self.proj1.name",
            roleKey: "exp.self.proj1.role",
            technologies: ["Technical Analysis", "TradingView", "De-Fi", "Blockchain"],
            resultKey: "exp.self.proj1.result",
          },
        ],
      },
    ],
  },
  {
    nameKey: "exp.gabi.name",
    logo: gabiLogo,
    periodKey: "exp.gabi.period",
    totalTimeKey: "exp.gabi.totalTime",
    descriptionKey: "exp.gabi.description",
    positions: [
      {
        titleKey: "exp.gabi.pos1.title",
        periodKey: "exp.gabi.pos1.period",
        responsibilityKeys: [
          "exp.gabi.pos1.resp1",
          "exp.gabi.pos1.resp2",
          "exp.gabi.pos1.resp3",
        ],
        projects: [
          {
            id: "gabi-remote-training",
            nameKey: "exp.gabi.proj1.name",
            roleKey: "exp.gabi.proj1.role",
            technologies: ["Training Systems", "Documentation", "Audit"],
            resultKey: "exp.gabi.proj1.result",
          },
        ],
      },
      {
        titleKey: "exp.gabi.pos2.title",
        periodKey: "exp.gabi.pos2.period",
        responsibilityKeys: [
          "exp.gabi.pos2.resp1",
          "exp.gabi.pos2.resp2",
          "exp.gabi.pos2.resp3",
          "exp.gabi.pos2.resp4",
        ],
        projects: [
          {
            id: "gabi-team-scaling",
            nameKey: "exp.gabi.proj2.name",
            roleKey: "exp.gabi.proj2.role",
            technologies: ["Documentation", "Training", "Certification", "Audit"],
            resultKey: "exp.gabi.proj2.result",
          },
        ],
      },
      {
        titleKey: "exp.gabi.pos3.title",
        periodKey: "exp.gabi.pos3.period",
        responsibilityKeys: [
          "exp.gabi.pos3.resp1",
          "exp.gabi.pos3.resp2",
          "exp.gabi.pos3.resp3",
          "exp.gabi.pos3.resp4",
        ],
        projects: [
          {
            id: "gabi-poland-launch",
            nameKey: "exp.gabi.proj3.name",
            roleKey: "exp.gabi.proj3.role",
            technologies: ["Documentation", "US Insurance Systems", "Training"],
            resultKey: "exp.gabi.proj3.result",
          },
        ],
      },
    ],
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [expandedCompanies, setExpandedCompanies] = useState<number[]>([0]);
  const { t } = useLanguage();

  const toggleCompany = (index: number) => {
    setExpandedCompanies((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section id="experience" className="py-32 px-6 bg-secondary/30">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-block text-accent text-sm font-medium tracking-wider uppercase mb-4"
        >
          {t("exp.label")}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold text-foreground mb-16 leading-tight"
        >
          {t("exp.title")}
        </motion.h2>

        <div className="space-y-6">
          {companies.map((company, companyIndex) => (
            <motion.div
              key={companyIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + companyIndex * 0.1 }}
              className="bg-card border border-border rounded-2xl overflow-hidden"
            >
              {/* Company Header */}
              <button
                onClick={() => toggleCompany(companyIndex)}
                className="w-full p-6 flex items-center justify-between hover:bg-secondary/50 transition-colors duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {company.logo ? (
                      <img src={company.logo} alt={`${t(company.nameKey)} logo`} className="w-10 h-10 object-contain" />
                    ) : (
                      <Building2 className="w-7 h-7 text-accent" />
                    )}
                  </div>
                  <div className="text-left">
                    <h3 className="text-xl font-semibold text-foreground">
                      {t(company.nameKey)}
                    </h3>
                    <p className="text-muted-foreground text-sm mt-1">
                      {t(company.periodKey)} · {t(company.totalTimeKey)}
                    </p>
                    <p className="text-muted-foreground text-sm mt-1 hidden md:block">
                      {t(company.descriptionKey)}
                    </p>
                  </div>
                </div>
                {expandedCompanies.includes(companyIndex) ? (
                  <ChevronUp className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-muted-foreground" />
                )}
              </button>

              {/* Positions Timeline */}
              {expandedCompanies.includes(companyIndex) && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-t border-border"
                >
                  <div className="p-6 pl-10">
                    {company.positions.map((position, posIndex) => (
                      <div
                        key={posIndex}
                        className="relative pl-8 pb-8 last:pb-0"
                      >
                        {/* Timeline line */}
                        {posIndex < company.positions.length - 1 && (
                          <div className="absolute left-[7px] top-3 bottom-0 w-[2px] bg-border" />
                        )}
                        {/* Timeline dot */}
                        <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-accent border-4 border-card" />

                        <div className="mb-4">
                          <h4 className="text-lg font-semibold text-foreground">
                            {t(position.titleKey)}
                          </h4>
                          <p className="text-accent text-sm font-medium">
                            {t(position.periodKey)}
                          </p>
                        </div>

                        {/* Responsibilities */}
                        <ul className="space-y-1 mb-6">
                          {position.responsibilityKeys.map((respKey, respIndex) => (
                            <li
                              key={respIndex}
                              className="text-muted-foreground text-sm flex items-start gap-2"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground mt-1.5 flex-shrink-0" />
                              {t(respKey)}
                            </li>
                          ))}
                        </ul>

                        {/* Projects */}
                        <div className="space-y-4">
                          <p className="text-sm font-medium text-foreground uppercase tracking-wider">
                            {t("exp.projects")}
                          </p>
                          {position.projects.map((project, projIndex) => (
                            <div
                              key={projIndex}
                              className="bg-secondary/50 rounded-xl p-4 border border-border/50"
                            >
                              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                                <div className="flex-1">
                                  <h5 className="font-semibold text-foreground">
                                    {t(project.nameKey)}
                                  </h5>
                                  <p className="text-sm text-muted-foreground mt-1">
                                    {t(project.roleKey)}
                                  </p>
                                  <p className="text-sm text-accent mt-2">
                                    → {t(project.resultKey)}
                                  </p>
                                  <div className="flex flex-wrap gap-1.5 mt-3">
                                    {project.technologies.map((tech, techIndex) => (
                                      <Badge
                                        key={techIndex}
                                        variant="secondary"
                                        className="text-xs"
                                      >
                                        {tech}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                                <Link to={`/projekty/${project.id}`}>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="self-start flex items-center gap-2 hover:border-accent hover:text-accent transition-colors"
                                  >
                                    {t("exp.caseStudy")}
                                    <ExternalLink className="w-3 h-3" />
                                  </Button>
                                </Link>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* View All Projects Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link to="/projekty">
            <Button variant="outline" size="lg" className="gap-2">
              {t("exp.viewAll")}
              <ExternalLink className="w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
