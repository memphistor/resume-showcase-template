import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Building2, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface Project {
  name: string;
  role: string;
  technologies: string[];
  shortResult: string;
  star: {
    situation: string;
    task: string;
    action: string;
    result: string;
  };
}

interface Position {
  title: string;
  period: string;
  responsibilities: string[];
  projects: Project[];
}

interface Company {
  name: string;
  logo?: string;
  period: string;
  totalTime: string;
  description: string;
  positions: Position[];
}

const companies: Company[] = [
  {
    name: "Tech Corporation Sp. z o.o.",
    period: "Styczeń 2020 – Obecnie",
    totalTime: "4 lata 6 mies.",
    description: "Lider rozwiązań chmurowych dla sektora enterprise w Polsce.",
    positions: [
      {
        title: "Senior Software Engineer",
        period: "Czerwiec 2022 – Obecnie",
        responsibilities: [
          "Kierowanie zespołem 8 programistów",
          "Architektura systemów mikrousługowych",
          "Wdrażanie najlepszych praktyk DevOps",
        ],
        projects: [
          {
            name: "Nowy system płatności",
            role: "Lead techniczny",
            technologies: ["React", "Node.js", "PostgreSQL", "Stripe"],
            shortResult: "Skrócenie czasu transakcji o 45%",
            star: {
              situation: "Istniejący system płatności był przestarzały, oparty na monolicie, z częstymi awariami i czasem odpowiedzi przekraczającym 3 sekundy.",
              task: "Zaprojektować i wdrożyć nową architekturę płatności, która będzie skalowalna, bezpieczna i szybka.",
              action: "Przeprowadziłem analizę wymagań, zaprojektowałem architekturę opartą na mikrousługach, zaimplementowałem integrację ze Stripe, wdrożyłem testy automatyczne pokrywające 95% kodu.",
              result: "Czas transakcji skrócił się z 3.2s do 1.8s (-45%). Zero awarii przez 12 miesięcy. Wzrost konwersji o 23%.",
            },
          },
          {
            name: "Platforma monitoringu",
            role: "Architekt rozwiązania",
            technologies: ["Grafana", "Prometheus", "Docker", "Kubernetes"],
            shortResult: "Wykrywanie problemów przed ich eskalacją",
            star: {
              situation: "Brak centralnego systemu monitorowania infrastruktury i aplikacji, co prowadziło do opóźnień w wykrywaniu problemów.",
              task: "Stworzyć kompleksowy system monitoringu z alertami w czasie rzeczywistym.",
              action: "Wdrożyłem stack Prometheus + Grafana, skonfigurowałem dashboardy dla każdego zespołu, ustawiłem alerty SMS/Slack.",
              result: "Średni czas wykrycia problemu spadł z 45 minut do 2 minut. Zespół DevOps zaoszczędził 20h tygodniowo.",
            },
          },
        ],
      },
      {
        title: "Full Stack Developer",
        period: "Styczeń 2020 – Maj 2022",
        responsibilities: [
          "Rozwój komponentów frontendowych",
          "Integracje z zewnętrznymi API",
          "Code review i mentoring juniorów",
        ],
        projects: [
          {
            name: "Refaktoryzacja panelu admina",
            role: "Główny developer",
            technologies: ["React", "TypeScript", "Tailwind CSS"],
            shortResult: "Poprawa UX i wydajności o 60%",
            star: {
              situation: "Panel administracyjny był napisany w jQuery, trudny w utrzymaniu i wolny w działaniu.",
              task: "Zmigrować panel do nowoczesnego stacku technologicznego bez przerw w działaniu systemu.",
              action: "Przeprowadziłem migrację modułową, pisząc nowe komponenty w React i stopniowo zastępując stary kod. Wdrożyłem design system.",
              result: "Czas ładowania panelu spadł z 8s do 1.5s. Liczba zgłoszeń błędów zmniejszyła się o 70%.",
            },
          },
        ],
      },
    ],
  },
  {
    name: "Startup Innovation S.A.",
    period: "Marzec 2017 – Grudzień 2019",
    totalTime: "2 lata 10 mies.",
    description: "Innowacyjny startup fintech rozwijający aplikację do zarządzania finansami osobistymi.",
    positions: [
      {
        title: "Frontend Developer",
        period: "Marzec 2017 – Grudzień 2019",
        responsibilities: [
          "Budowa interfejsu użytkownika od zera",
          "Implementacja systemu designowego",
          "Optymalizacja wydajności aplikacji",
        ],
        projects: [
          {
            name: "Aplikacja mobilna PWA",
            role: "Lead Frontend",
            technologies: ["Vue.js", "PWA", "IndexedDB", "Workbox"],
            shortResult: "100k użytkowników w pierwszym roku",
            star: {
              situation: "Startup potrzebował szybko wejść na rynek z aplikacją działającą zarówno na desktop jak i mobile, przy ograniczonym budżecie.",
              task: "Stworzyć aplikację PWA, która działa offline i zapewnia natywne doświadczenie użytkownika.",
              action: "Zaprojektowałem architekturę PWA z wykorzystaniem Vue.js, zaimplementowałem synchronizację offline, push notyfikacje i instalację na ekranie głównym.",
              result: "Aplikacja zdobyła 100k użytkowników w pierwszym roku. Ocena 4.8/5 w opiniach użytkowników.",
            },
          },
        ],
      },
    ],
  },
  {
    name: "Software House Kraków",
    period: "Wrzesień 2015 – Luty 2017",
    totalTime: "1 rok 6 mies.",
    description: "Software house specjalizujący się w rozwiązaniach dla sektora e-commerce i finansowego.",
    positions: [
      {
        title: "Junior Developer",
        period: "Wrzesień 2015 – Luty 2017",
        responsibilities: [
          "Rozwój modułów e-commerce",
          "Naprawa błędów i testy",
          "Dokumentacja techniczna",
        ],
        projects: [
          {
            name: "Moduł koszyka zakupowego",
            role: "Developer",
            technologies: ["JavaScript", "PHP", "MySQL"],
            shortResult: "Wdrożenie u 12 klientów",
            star: {
              situation: "Klienci potrzebowali uniwersalnego modułu koszyka z obsługą różnych metod płatności i dostawy.",
              task: "Stworzyć elastyczny, konfigurowalny moduł koszyka zakupowego.",
              action: "Zaprojektowałem modularną architekturę, zaimplementowałem integracje z 5 bramkami płatniczymi i 8 firmami kurierskimi.",
              result: "Moduł został wdrożony u 12 klientów, generując przychód 200k PLN w pierwszym roku.",
            },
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
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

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
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-7 h-7 text-accent" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-xl font-semibold text-foreground">
                      {company.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mt-1">
                      {company.period} · {company.totalTime}
                    </p>
                    <p className="text-muted-foreground text-sm mt-1 hidden md:block">
                      {company.description}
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
                            {position.title}
                          </h4>
                          <p className="text-accent text-sm font-medium">
                            {position.period}
                          </p>
                        </div>

                        {/* Responsibilities */}
                        <ul className="space-y-1 mb-6">
                          {position.responsibilities.map((resp, respIndex) => (
                            <li
                              key={respIndex}
                              className="text-muted-foreground text-sm flex items-start gap-2"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground mt-1.5 flex-shrink-0" />
                              {resp}
                            </li>
                          ))}
                        </ul>

                        {/* Projects */}
                        <div className="space-y-4">
                          <p className="text-sm font-medium text-foreground uppercase tracking-wider">
                            Projekty
                          </p>
                          {position.projects.map((project, projIndex) => (
                            <div
                              key={projIndex}
                              className="bg-secondary/50 rounded-xl p-4 border border-border/50"
                            >
                              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                                <div className="flex-1">
                                  <h5 className="font-semibold text-foreground">
                                    {project.name}
                                  </h5>
                                  <p className="text-sm text-muted-foreground mt-1">
                                    {project.role}
                                  </p>
                                  <p className="text-sm text-accent mt-2">
                                    → {project.shortResult}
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
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => setSelectedProject(project)}
                                  className="self-start flex items-center gap-2 hover:border-accent hover:text-accent transition-colors"
                                >
                                  Case Study
                                  <ExternalLink className="w-3 h-3" />
                                </Button>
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
      </div>

      {/* Project Detail Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">{selectedProject?.name}</DialogTitle>
            <DialogDescription className="text-accent font-medium">
              {selectedProject?.role}
            </DialogDescription>
          </DialogHeader>

          {selectedProject && (
            <div className="space-y-6 mt-4">
              {/* Technologies */}
              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech, index) => (
                  <Badge key={index} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </div>

              {/* STAR Method */}
              <div className="space-y-6">
                <div className="bg-secondary/50 rounded-xl p-4 border-l-4 border-accent">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs font-bold">
                      S
                    </span>
                    Sytuacja
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {selectedProject.star.situation}
                  </p>
                </div>

                <div className="bg-secondary/50 rounded-xl p-4 border-l-4 border-accent">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs font-bold">
                      T
                    </span>
                    Zadanie
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {selectedProject.star.task}
                  </p>
                </div>

                <div className="bg-secondary/50 rounded-xl p-4 border-l-4 border-accent">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs font-bold">
                      A
                    </span>
                    Działanie
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {selectedProject.star.action}
                  </p>
                </div>

                <div className="bg-secondary/50 rounded-xl p-4 border-l-4 border-accent">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs font-bold">
                      R
                    </span>
                    Rezultat
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {selectedProject.star.result}
                  </p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ExperienceSection;
