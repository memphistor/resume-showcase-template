import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Building2, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { useLanguage } from "@/contexts/LanguageContext";

const Projects = () => {
  const { t, language } = useLanguage();

  // Group projects by company
  const projectsByCompany = projects.reduce((acc, project) => {
    const companyName = language === "en" && project.companyEn ? project.companyEn : project.company;
    if (!acc[companyName]) {
      acc[companyName] = [];
    }
    acc[companyName].push(project);
    return acc;
  }, {} as Record<string, typeof projects>);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              {t("projects.back")}
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-accent text-sm font-medium tracking-wider uppercase mb-4">
              {t("projects.label")}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              {t("projects.title")}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              {t("projects.description")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects by Company */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto space-y-16">
          {Object.entries(projectsByCompany).map(([company, companyProjects], companyIndex) => (
            <motion.div
              key={company}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: companyIndex * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-accent" />
                </div>
                <h2 className="text-2xl font-bold text-foreground">{company}</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {companyProjects.map((project, projectIndex) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: companyIndex * 0.1 + projectIndex * 0.1 }}
                  >
                    <Link to={`/projekty/${project.id}`}>
                      <div className="group bg-card border border-border rounded-2xl p-6 hover:border-accent/50 transition-all duration-300 h-full flex flex-col">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                          <Calendar className="w-4 h-4" />
                          <span>{language === "en" && project.periodEn ? project.periodEn : project.period}</span>
                        </div>
                        
                        <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                          {language === "en" && project.nameEn ? project.nameEn : project.name}
                        </h3>
                        
                        <p className="text-accent font-medium text-sm mb-3">
                          {language === "en" && project.roleEn ? project.roleEn : project.role}
                        </p>
                        
                        <p className="text-muted-foreground text-sm mb-4 flex-grow">
                          → {language === "en" && project.shortResultEn ? project.shortResultEn : project.shortResult}
                        </p>
                        
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {project.technologies.slice(0, 4).map((tech, techIndex) => (
                            <Badge key={techIndex} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                          {project.technologies.length > 4 && (
                            <Badge variant="secondary" className="text-xs">
                              +{project.technologies.length - 4}
                            </Badge>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-2 text-accent font-medium text-sm group-hover:gap-3 transition-all">
                          <span>{t("projects.viewDetails")}</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-secondary/30">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="text-2xl font-bold text-foreground mb-4">
              {t("projects.wantMore")}
            </h2>
            <p className="text-muted-foreground mb-8">
              {t("projects.wantMoreDesc")}
            </p>
            <Button 
              size="lg" 
              className="bg-accent text-accent-foreground hover:bg-accent/90"
              onClick={() => {
                window.location.href = "/#contact";
                setTimeout(() => {
                  const element = document.getElementById('contact');
                  if (element) {
                    const offset = 80;
                    const top = element.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({ top, behavior: 'smooth' });
                  }
                }, 100);
              }}
            >
              {t("projects.contact")}
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Filip Pira. {t("projects.allRights")}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Projects;
