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
    name: "Vodeno",
    period: "Październik 2023 – Obecnie",
    totalTime: "1 rok 3 mies.",
    description: "Firma oferująca rozwiązania Banking-as-a-Service dla klientów strategicznych.",
    positions: [
      {
        title: "IT PM Support",
        period: "Październik 2023 – Obecnie",
        responsibilities: [
          "Zaangażowanie w kluczowe projekty, w tym dla klientów strategicznych w obszarze BaaS",
          "Pełnienie hybrydowych ról: PM, PM Support, Business Analyst, Account Manager",
          "Prowadzenie spotkań statusowych i komunikacja z zespołem i interesariuszami",
          "Przygotowywanie prezentacji i raportów dla zarządu podczas spotkań komitetu sterującego",
          "Zbieranie wymagań i tworzenie szczegółowych raportów i analiz",
          "Praca w metodyce zwinnej Scrumban",
        ],
        projects: [
          {
            name: "Projekty dla klientów strategicznych BaaS",
            role: "PM Support / Business Analyst",
            technologies: ["Google Workspace", "Confluence", "Jira", "Developerhub"],
            shortResult: "Zwiększenie zakresu odpowiedzialności do PM Support",
            star: {
              situation: "Współpraca z klientami strategicznymi (Aion, Credex, InPost) oraz zewnętrznymi audytorami (KPMG) wymagała kompleksowego podejścia do zarządzania projektami.",
              task: "Zapewnienie wsparcia projektowego na najwyższym poziomie, przygotowywanie dokumentacji i raportów dla interesariuszy.",
              action: "Prowadziłem spotkania statusowe, przygotowywałem prezentacje dla zarządu, zbierałem wymagania i tworzyłem szczegółowe analizy. Wykorzystywałem narzędzia AI do optymalizacji codziennych zadań.",
              result: "Zwiększenie zakresu odpowiedzialności z Account Managera do PM Support. Praca bezpośrednio z Project Management Lead oraz Head of Delivery przy strategicznych projektach.",
            },
          },
          {
            name: "Krótkoterminowe projekty PM",
            role: "Project Manager",
            technologies: ["Jira", "Confluence", "Google Workspace"],
            shortResult: "Poprowadzenie z sukcesem dwóch projektów w roli PM",
            star: {
              situation: "Organizacja potrzebowała wsparcia w zarządzaniu krótkoterminowymi projektami pobocznymi.",
              task: "Przejąć pełną odpowiedzialność za prowadzenie projektów od początku do końca.",
              action: "Zarządzałem przestrzeniami dyskowymi projektów, tworzyłem raporty budżetowe, koordynowałem pracę zespołu.",
              result: "Poprowadzenie z sukcesem dwóch krótkoterminowych projektów w roli PM.",
            },
          },
        ],
      },
    ],
  },
  {
    name: "TargetPro",
    period: "Wrzesień 2022 – Lipiec 2023",
    totalTime: "11 mies.",
    description: "Firma specjalizująca się w rozwiązaniach sprzedażowych i analityce.",
    positions: [
      {
        title: "Sales Analyst",
        period: "Wrzesień 2022 – Lipiec 2023",
        responsibilities: [
          "Przygotowywanie ogólnopolskich raportów sprzedażowych",
          "Zbieranie wymagań i przygotowywanie raportów ad hoc",
          "Administracja bazą danych i zadania ETL",
          "Tworzenie automatyzacji VBA, Power Query, Power Automate",
          "Wsparcie techniczne dla przedstawicieli handlowych",
        ],
        projects: [
          {
            name: "Optymalizacja raportowania sprzedażowego",
            role: "Sales Analyst",
            technologies: ["Excel", "VBA", "Power Query", "Power Automate", "SQL"],
            shortResult: "Skrócenie czasu przygotowywania raportów o 90%",
            star: {
              situation: "Proces przygotowywania raportów sprzedażowych dla ogólnopolskich menadżerów był czasochłonny i nieefektywny.",
              task: "Zoptymalizować i zautomatyzować proces raportowania, zmniejszając czas potrzebny na przygotowanie danych.",
              action: "Stworzyłem automatyzacje w VBA i Power Query, zintegrowałem Power Automate do automatycznego generowania raportów, zoptymalizowałem zapytania SQL.",
              result: "Skrócenie czasu przygotowywania raportów o 90%. Rozwój zawodowy i zdobycie certyfikatów ECBA i PSM.",
            },
          },
        ],
      },
    ],
  },
  {
    name: "Samozatrudnienie",
    period: "Maj 2021 – Wrzesień 2022",
    totalTime: "1 rok 5 mies.",
    description: "Aktywne inwestowanie i trading na rynkach finansowych.",
    positions: [
      {
        title: "Spekulant / Trader",
        period: "Maj 2021 – Wrzesień 2022",
        responsibilities: [
          "Zawieranie transakcji na rynku spot, futures i CFD",
          "Stosowanie analizy fundamentalnej, technicznej, sentymentu i on-chain",
          "Przygotowywanie scenariuszy rozegrań",
          "Zarządzanie kapitałem i ryzykiem",
          "Korzystanie z możliwości środowiska De-Fi",
        ],
        projects: [
          {
            name: "Rozwój kompetencji tradingowych",
            role: "Trader",
            technologies: ["Analiza techniczna", "TradingView", "De-Fi", "Blockchain"],
            shortResult: "Rozwój zdolności analitycznych i zarządzania ryzykiem",
            star: {
              situation: "Potrzeba rozwoju umiejętności analitycznych i decyzyjnych w środowisku o wysokim ryzyku.",
              task: "Zbudować systematyczne podejście do tradingu i zarządzania kapitałem.",
              action: "Stosowałem analizę fundamentalną, techniczną (wsparcia i opory, linie trendu, formacje, średnie kroczące), zarządzałem ryzykiem i kapitałem.",
              result: "Rozwój w dziedzinie zarządzania ryzykiem, samodyscypliny, zdolności analitycznych, decyzyjności, kontrolowania emocji i stresu.",
            },
          },
        ],
      },
    ],
  },
  {
    name: "Gabi Personal Insurance Agency",
    period: "2018 – 2021",
    totalTime: "4 lata",
    description: "Startup technologiczny z Doliny Krzemowej - insurtech.",
    positions: [
      {
        title: "Quality Assurance Analyst / Team Leader",
        period: "2020 – 2021",
        responsibilities: [
          "Praca nad rozwojem wewnętrznego systemu szkoleniowego i audytowego",
          "Reorganizacja podejścia szkoleniowego na 100% zdalnie",
          "Audyt jakości pracy zespołów operacyjnych",
        ],
        projects: [
          {
            name: "Reorganizacja systemu szkoleniowego",
            role: "Quality Assurance Analyst",
            technologies: ["Systemy szkoleniowe", "Dokumentacja", "Audyt"],
            shortResult: "Transformacja szkoleń na model 100% zdalny",
            star: {
              situation: "Pandemia COVID-19 wymagała natychmiastowej transformacji procesów szkoleniowych.",
              task: "Zreorganizować podejście szkoleniowe z modelu stacjonarnego na w pełni zdalny.",
              action: "Opracowałem nowe procedury szkoleniowe, dostosowałem materiały do formatu online, wdrożyłem narzędzia do zdalnej certyfikacji.",
              result: "Pomyślna reorganizacja podejścia szkoleniowego na 100% zdalnie bez utraty jakości.",
            },
          },
        ],
      },
      {
        title: "QA Analyst / Trainer",
        period: "2019 – 2020",
        responsibilities: [
          "Udział w rozwijaniu polskiego zespołu z 20 do 200 pracowników",
          "Zbudowanie procesu szkoleniowego z certyfikacją wewnętrzną",
          "Przeprowadzenie ok. 100 szkoleń wdrożeniowych",
          "Zarządzanie nowymi zespołami podczas on-boardingu",
        ],
        projects: [
          {
            name: "Skalowanie zespołu operacyjnego",
            role: "QA Analyst / Trainer",
            technologies: ["Dokumentacja", "Szkolenia", "Certyfikacja", "Audyt"],
            shortResult: "Rozbudowa zespołu z 20 do 200 pracowników",
            star: {
              situation: "Dynamiczny rozwój firmy wymagał szybkiego skalowania zespołu operacyjnego w Polsce.",
              task: "Zbudować kompleksowy proces szkoleniowy i certyfikacyjny dla nowych pracowników.",
              action: "Stworzyłem wewnętrzny proces certyfikacji, instrukcje, procedury i zasady. Przeprowadziłem około 100 szkoleń wdrożeniowych i zarządzałem nowymi zespołami podczas on-boardingu.",
              result: "Udział w rozwijaniu polskiego zespołu Gabi Polska z 20 do 200 pracowników.",
            },
          },
        ],
      },
      {
        title: "Business/System Analyst",
        period: "2018",
        responsibilities: [
          "Dołączenie do startupu z Doliny Krzemowej",
          "Przygotowanie i przeprowadzenie programu szkoleniowego dla pierwszych 20 pracowników",
          "Praca na elastycznym stanowisku łączącym różne role",
          "Budowa i rozwój procesu szkoleniowego i operacyjnego",
        ],
        projects: [
          {
            name: "Uruchomienie oddziału Gabi Polska",
            role: "Analityk biznesowo-systemowy / Team Leader",
            technologies: ["Dokumentacja", "Systemy ubezpieczeniowe USA", "Szkolenia"],
            shortResult: "Przeszkolenie pierwszych 20 pracowników",
            star: {
              situation: "Startup z Doliny Krzemowej otwierał oddział w Polsce i potrzebował zbudować zespół od podstaw.",
              task: "Przygotować i przeprowadzić program szkoleniowy dla pierwszych pracowników polskiego oddziału.",
              action: "Dołączyłem do startupu, przygotowałem program szkoleniowy, przeszkoliłem pierwszych 20 pracowników. Pełniłem hybrydową rolę: analityk biznesowo-systemowy, team leader, product manager, tester, operation specialist.",
              result: "Pomyślne uruchomienie oddziału Gabi Polska z przeszkolonym zespołem 20 pracowników.",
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
