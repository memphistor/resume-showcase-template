import { useParams, Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Building2, Calendar, CheckCircle, Home, Lightbulb, Target, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProjectById } from "@/data/projects";
import ThemeToggle from "@/components/ThemeToggle";
import ProjectCTA from "@/components/ProjectCTA";
import Navigation from "@/components/Navigation";
import { Helmet } from "react-helmet-async";

const SITE_URL = "https://resume-showcase-template.lovable.app";


const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const project = id ? getProjectById(id) : undefined;
  const fromPath = (location.state as { from?: string })?.from || "/#experience";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handleBack = () => {
    if (fromPath.startsWith("/#experience")) {
      navigate("/", { replace: true });
      setTimeout(() => {
        const element = document.getElementById('experience');
        if (element) {
          const offset = 80;
          const top = element.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 100);
    } else if (fromPath === "/projekty") {
      navigate("/projekty", { replace: true });
    } else {
      navigate(-1);
    }
  };

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Projekt nie znaleziony</h1>
          <p className="text-muted-foreground mb-8">Przepraszamy, nie znaleźliśmy tego projektu.</p>
          <Button onClick={handleBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Wróć do doświadczenia
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{`${project.name} — case study | Filip Pira`}</title>
        <meta name="description" content={project.summary || project.shortResult} />
        <link rel="canonical" href={`${SITE_URL}/projekty/${project.id}`} />
        <meta property="og:url" content={`${SITE_URL}/projekty/${project.id}`} />
        <meta property="og:title" content={`${project.name} — case study | Filip Pira`} />
        <meta property="og:description" content={project.summary || project.shortResult} />
      </Helmet>
      <Navigation />
      <ThemeToggle />

      {/* Breadcrumb / back */}
      <div className="pt-20 md:pt-24">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Ścieżka nawigacji">
            <ol className="flex items-center gap-2 text-sm text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-accent transition-colors">
                  Strona główna
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/projekty" className="hover:text-accent transition-colors">
                  Projekty
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground">{project.name}</li>
            </ol>
          </nav>
          <Button variant="ghost" size="sm" className="gap-2" onClick={handleBack}>
            <ArrowLeft className="w-4 h-4" />
            Powrót
          </Button>
        </div>
      </div>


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
              <span>{project.company}</span>
              <span className="text-border">•</span>
              <Calendar className="w-5 h-5" />
              <span>{project.period}</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              {project.name}
            </h1>
            
            <p className="text-xl text-accent font-medium mb-6">
              {project.role}
            </p>
            
            <p className="text-2xl text-muted-foreground mb-8">
              → {project.shortResult}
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
              <h2 className="text-2xl font-bold text-foreground">Wyzwanie</h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {project.details.challenge}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Project Description */}
      <section className="py-16 px-6 bg-secondary/30">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold text-foreground mb-8">Opis sytuacji i przebiegu projektu</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold">
                    S
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">Sytuacja</h3>
                </div>
                <p className="text-muted-foreground">{project.star.situation}</p>
              </div>
              
              <div className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold">
                    T
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">Zadanie</h3>
                </div>
                <p className="text-muted-foreground">{project.star.task}</p>
              </div>
              
              <div className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold">
                    A
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">Działanie</h3>
                </div>
                <p className="text-muted-foreground">{project.star.action}</p>
              </div>
              
              <div className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold">
                    R
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">Rezultat</h3>
                </div>
                <p className="text-muted-foreground">{project.star.result}</p>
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
              <h2 className="text-2xl font-bold text-foreground">Podejście</h2>
            </div>
            
            <ul className="space-y-4">
              {project.details.approach.map((item, index) => (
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
              <h2 className="text-2xl font-bold text-foreground">Kluczowe osiągnięcia</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              {project.details.keyAchievements.map((achievement, index) => (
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
              <h2 className="text-2xl font-bold text-foreground">Wnioski i lekcje</h2>
            </div>
            
            <div className="space-y-4">
              {project.details.lessonsLearned.map((lesson, index) => (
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
      <ProjectCTA
        secondaryAction={
          <Button
            size="lg"
            variant="ghost"
            className="w-full sm:w-auto"
            onClick={() => {
              navigate("/projekty");
              window.scrollTo({ top: 0, behavior: "instant" });
            }}
          >
            Zobacz wszystkie projekty
          </Button>
        }
      />


      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Filip Pira. Wszystkie prawa zastrzeżone.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ProjectDetail;
