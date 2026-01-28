import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Building2, Calendar, CheckCircle, Lightbulb, Target, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProjectById } from "@/data/projects";
import { useLanguage } from "@/contexts/LanguageContext";

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const project = id ? getProjectById(id) : undefined;
  const { t, language } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">{t("projectDetail.notFound")}</h1>
          <p className="text-muted-foreground mb-8">{t("projectDetail.notFoundDesc")}</p>
          <Link to="/#experience">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t("projectDetail.backToExp")}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // Helper to get localized content
  const getName = () => language === "en" && project.nameEn ? project.nameEn : project.name;
  const getRole = () => language === "en" && project.roleEn ? project.roleEn : project.role;
  const getCompany = () => language === "en" && project.companyEn ? project.companyEn : project.company;
  const getPeriod = () => language === "en" && project.periodEn ? project.periodEn : project.period;
  const getShortResult = () => language === "en" && project.shortResultEn ? project.shortResultEn : project.shortResult;
  const getStar = () => language === "en" && project.starEn ? project.starEn : project.star;
  const getDetails = () => language === "en" && project.detailsEn ? project.detailsEn : project.details;

  const star = getStar();
  const details = getDetails();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/#experience">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              {t("projectDetail.back")}
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 px-6 bg-secondary/30">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 text-muted-foreground mb-6">
              <Building2 className="w-5 h-5" />
              <span>{getCompany()}</span>
              <span className="text-border">•</span>
              <Calendar className="w-5 h-5" />
              <span>{getPeriod()}</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              {getName()}
            </h1>
            
            <p className="text-xl text-accent font-medium mb-6">
              {getRole()}
            </p>
            
            <p className="text-2xl text-muted-foreground mb-8">
              → {getShortResult()}
            </p>
            
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, index) => (
                <Badge key={index} variant="secondary" className="text-sm">
                  {tech}
                </Badge>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Challenge */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <Target className="w-6 h-6 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">{t("projectDetail.challenge")}</h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {details.challenge}
            </p>
          </motion.div>
        </div>
      </section>

      {/* STAR Method */}
      <section className="py-16 px-6 bg-secondary/30">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold text-foreground mb-8">{t("projectDetail.starMethod")}</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold">
                    S
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">{t("projectDetail.situation")}</h3>
                </div>
                <p className="text-muted-foreground">{star.situation}</p>
              </div>
              
              <div className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold">
                    T
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">{t("projectDetail.task")}</h3>
                </div>
                <p className="text-muted-foreground">{star.task}</p>
              </div>
              
              <div className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold">
                    A
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">{t("projectDetail.action")}</h3>
                </div>
                <p className="text-muted-foreground">{star.action}</p>
              </div>
              
              <div className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold">
                    R
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">{t("projectDetail.result")}</h3>
                </div>
                <p className="text-muted-foreground">{star.result}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">{t("projectDetail.approach")}</h2>
            </div>
            
            <ul className="space-y-4">
              {details.approach.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-card border border-border rounded-xl"
                >
                  <span className="w-8 h-8 rounded-full bg-accent/10 text-accent flex items-center justify-center font-medium flex-shrink-0">
                    {index + 1}
                  </span>
                  <p className="text-foreground">{item}</p>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Key Achievements */}
      <section className="py-16 px-6 bg-secondary/30">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">{t("projectDetail.keyAchievements")}</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              {details.keyAchievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-3 p-4 bg-card border border-border rounded-xl"
                >
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <p className="text-foreground">{achievement}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Lessons Learned */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <Lightbulb className="w-6 h-6 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">{t("projectDetail.lessonsLearned")}</h2>
            </div>
            
            <div className="space-y-4">
              {details.lessonsLearned.map((lesson, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-card border border-border rounded-xl border-l-4 border-l-accent"
                >
                  <Lightbulb className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <p className="text-foreground">{lesson}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-secondary/30">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-foreground mb-4">
              {t("projectDetail.interested")}
            </h2>
            <p className="text-muted-foreground mb-8">
              {t("projectDetail.interestedDesc")}
            </p>
            <div className="flex gap-4 justify-center">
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
              <Link to="/projekty">
                <Button size="lg" variant="outline">
                  {t("projectDetail.viewAll")}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Filip Pira. {t("projects.allRights")}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ProjectDetail;
