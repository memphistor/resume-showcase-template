import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Building2, Calendar, CheckCircle, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { projects } from "@/data/projects";
import ThemeToggle from "@/components/ThemeToggle";
import Navigation from "@/components/Navigation";
import { Helmet } from "react-helmet-async";
import ProjectCTA from "@/components/ProjectCTA";

const ALL = "all";

type SortOption = "newest" | "oldest" | "company" | "name";

const sortLabels: Record<SortOption, string> = {
  newest: "Od najnowszych",
  oldest: "Od najstarszych",
  company: "Firma (A-Z)",
  name: "Nazwa (A-Z)",
};

const Projects = () => {
  const [company, setCompany] = useState<string>(ALL);
  const [role, setRole] = useState<string>(ALL);
  const [tech, setTech] = useState<string>(ALL);
  const [sort, setSort] = useState<SortOption>("newest");

  const companies = useMemo(
    () => Array.from(new Set(projects.map((p) => p.company))).sort(),
    []
  );
  const roles = useMemo(
    () => Array.from(new Set(projects.map((p) => p.role))).sort(),
    []
  );
  const technologies = useMemo(
    () => Array.from(new Set(projects.flatMap((p) => p.technologies))).sort(),
    []
  );

  const filtered = useMemo(() => {
    const result = projects.filter(
      (p) =>
        (company === ALL || p.company === company) &&
        (role === ALL || p.role === role) &&
        (tech === ALL || p.technologies.includes(tech))
    );

    return result.sort((a, b) => {
      switch (sort) {
        case "oldest":
          return a.startDate - b.startDate;
        case "company":
          return a.company.localeCompare(b.company, "pl") || b.startDate - a.startDate;
        case "name":
          return a.name.localeCompare(b.name, "pl");
        default:
          return b.startDate - a.startDate;
      }
    });
  }, [company, role, tech, sort]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    filtered.forEach((p) => {
      const list = map.get(p.company) ?? [];
      list.push(p);
      map.set(p.company, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  const hasFilters = company !== ALL || role !== ALL || tech !== ALL;

  const resetFilters = () => {
    setCompany(ALL);
    setRole(ALL);
    setTech(ALL);
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Projekty i case studies — Filip Pira</title>
        <meta
          name="description"
          content="Case studies projektów IT i analitycznych Filipa Piry — Vodeno, TargetPro, Gabi. Filtruj po firmie, roli i technologii."
        />
        <link rel="canonical" href="https://resume-showcase-template.lovable.app/projekty" />
        <meta property="og:url" content="https://resume-showcase-template.lovable.app/projekty" />
        <meta property="og:title" content="Projekty i case studies — Filip Pira" />
      </Helmet>
      <Navigation />
      <ThemeToggle />

      {/* Breadcrumb */}
      <div className="pt-20 md:pt-24">
        <nav aria-label="Ścieżka nawigacji" className="max-w-6xl mx-auto px-6 py-4">
          <ol className="flex items-center gap-2 text-sm text-muted-foreground">
            <li>
              <Link to="/" className="hover:text-accent transition-colors inline-flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" />
                Strona główna
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-foreground">Projekty</li>
          </ol>
        </nav>
      </div>


      {/* Hero */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-accent text-sm font-medium tracking-wider uppercase mb-4">
              Portfolio
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Moje projekty
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Szczegółowe opisy projektów, w których brałem udział. Filtruj po firmie,
              roli lub technologii, aby szybko znaleźć interesujące Cię case study.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="px-6">
        <div className="max-w-6xl mx-auto bg-card border border-border rounded-2xl p-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
                Firma
              </label>
              <Select value={company} onValueChange={setCompany}>
                <SelectTrigger aria-label="Filtruj po firmie">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL}>Wszystkie firmy</SelectItem>
                  {companies.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
                Rola
              </label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger aria-label="Filtruj po roli">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL}>Wszystkie role</SelectItem>
                  {roles.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
                Technologia / narzędzie
              </label>
              <Select value={tech} onValueChange={setTech}>
                <SelectTrigger aria-label="Filtruj po technologii">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL}>Wszystkie technologie</SelectItem>
                  {technologies.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
                Sortowanie
              </label>
              <Select value={sort} onValueChange={(v) => setSort(v as SortOption)}>
                <SelectTrigger aria-label="Sortuj projekty">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(sortLabels) as SortOption[]).map((key) => (
                    <SelectItem key={key} value={key}>
                      {sortLabels[key]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 mt-4 pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Znaleziono <span className="text-foreground font-medium">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "projekt" : "projektów"}
            </p>
            {hasFilters && (
              <Button variant="ghost" size="sm" className="gap-2" onClick={resetFilters}>
                <X className="w-4 h-4" />
                Wyczyść filtry
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Projects grid */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-16 border border-dashed border-border rounded-2xl">
              <p className="text-muted-foreground mb-4">
                Brak projektów spełniających wybrane kryteria.
              </p>
              <Button variant="outline" onClick={resetFilters}>
                Wyczyść filtry
              </Button>
            </div>
          ) : (
            <div className="space-y-14">
              {grouped.map(([companyName, items]) => (
                <div key={companyName}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-accent" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">{companyName}</h2>
                    <span className="text-sm text-muted-foreground">
                      ({items.length})
                    </span>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
              {items.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
                >
                  <Link to={`/projekty/${project.id}`} state={{ from: "/projekty" }}>
                    <div className="group bg-card border border-border rounded-2xl p-6 hover:border-accent/50 transition-all duration-300 h-full flex flex-col">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground mb-3">
                        <span className="flex items-center gap-2">
                          <Building2 className="w-4 h-4" />
                          {project.company}
                        </span>
                        <span className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {project.period}
                        </span>
                      </div>

                      <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                        {project.name}
                      </h3>

                      <div className="flex flex-wrap gap-1.5 mb-3">
                        <Badge className="bg-accent/15 text-accent hover:bg-accent/20 border-transparent text-xs">
                          {project.role}
                        </Badge>
                        {project.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      <p className="text-muted-foreground text-sm mb-4 flex-grow">
                        {project.summary}
                      </p>

                      <ul className="space-y-2 mb-5">
                        {project.highlights.slice(0, 3).map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2 text-sm text-foreground">
                            <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex items-center gap-2 text-accent font-medium text-sm group-hover:gap-3 transition-all">
                        <span>Zobacz szczegóły</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <ProjectCTA />

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Filip Pira. Wszystkie prawa zastrzeżone.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Projects;
