import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Building2, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface Project {
  id: string;
  name: string;
  role: string;
  technologies: string[];
  shortResult: string;
  summary: string;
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

const formatDuration = (startDate: Date): string => {
  const now = new Date();
  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth();
  if (months < 0) {
    years--;
    months += 12;
  }

  const formatYears = (n: number): string => {
    if (n === 0) return "";
    if (n === 1) return "1 rok";
    if (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) return `${n} lata`;
    return `${n} lat`;
  };

  const formatMonths = (n: number): string => {
    if (n === 0) return "";
    return `${n} mies.`;
  };

  const yearPart = formatYears(years);
  const monthPart = formatMonths(months);

  if (yearPart && monthPart) return `${yearPart} ${monthPart}`;
  return yearPart || monthPart || "0 mies.";
};

const companies: Company[] = [
  {
    name: "Vodeno",
    period: "Październik 2023 – Obecnie",
    totalTime: formatDuration(new Date(2023, 9, 1)),
    description: "Firma oferująca rozwiązania Banking-as-a-Service dla klientów chcących świadczyć usługi bankowe.",
    positions: [
      {
        title: "Project Manager",
        period: "2025 – Obecnie",
        responsibilities: [
          "Samodzielne prowadzenie projektów od inicjacji do zamknięcia",
          "Zarządzanie harmonogramem, zakresem, budżetem i ryzykami projektu",
          "Przygotowywanie prezentacji i raportów dla zarządu podczas spotkań komitetu sterującego",
          "Koordynacja pracy zespołów projektowych i komunikacja z interesariuszami",
        ],
        projects: [
          {
            id: "vodeno-pm-projects",
            name: "Krótkoterminowe projekty PM",
            role: "Project Manager",
            technologies: ["Jira", "Confluence", "Google Workspace"],
            shortResult: "Poprowadzenie z sukcesem dwóch projektów w roli PM",
            summary: "Samodzielnie poprowadziłem dwa krótkoterminowe projekty od inicjacji do zamknięcia, zarządzając zakresem, harmonogramem i budżetem. Oba projekty zakończyły się terminowo i z pozytywnym feedbackiem interesariuszy.",
          },
        ],
      },
      {
        title: "Implementation Engineer",
        period: "2024 – 2025",
        responsibilities: [
          "Wdrażanie rozwiązań BaaS dla klientów chcących świadczyć usługi bankowe",
          "Konfiguracja produktów bankowych i wsparcie techniczne przy integracjach",
          "Współpraca z zespołami developerskimi i klientami podczas wdrożeń",
          "Dokumentowanie procesów wdrożeniowych w Confluence i Developerhub",
        ],
        projects: [
          {
            id: "vodeno-baas-clients",
            name: "Wdrożenia dla klientów BaaS",
            role: "Implementation Engineer",
            technologies: ["Google Workspace", "Confluence", "Jira", "Developerhub"],
            shortResult: "Udana implementacja rozwiązań bankowych u klientów",
            summary: "Koordynowałem wdrożenia rozwiązań Banking-as-a-Service dla klientów takich jak Aion, Credex i InPost, prowadząc spotkania statusowe, przygotowując materiały dla zarządu i współpracując z audytorami KPMG. Wyróżnienie się w tej roli przełożyło się na awans do PM Support i pracę przy strategicznych inicjatywach.",
          },
        ],
      },
      {
        title: "Analityk IT",
        period: "Październik 2023 – 2024",
        responsibilities: [
          "Zbieranie wymagań i tworzenie szczegółowych raportów i analiz",
          "Wsparcie zespołów projektowych w analizie procesów bankowych",
          "Prowadzenie spotkań statusowych i komunikacja z zespołem i interesariuszami",
          "Praca w metodyce zwinnej Scrumban",
        ],
        projects: [
          {
            id: "vodeno-it-analysis",
            name: "Analiza procesów i wymagań bankowych",
            role: "Analityk IT",
            technologies: ["Jira", "Confluence", "Google Workspace"],
            shortResult: "Usystematyzowanie zbierania wymagań i raportowania",
            summary: "Uporządkowałem proces zbierania wymagań dla projektów BaaS, tworząc spójną dokumentację w Confluence i usprawniając komunikację między zespołami biznesowymi a developerskimi. Efektem była lepsza widoczność postępów prac i solidna podstawa do awansu na Implementation Engineer.",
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
            id: "targetpro-zywiec",
            name: "Grupa Żywiec",
            role: "Sales Analyst",
            technologies: ["Excel", "VBA", "Power Query", "SQL"],
            shortResult: "Skrócenie czasu przygotowywania raportów o 90%",
            summary: "Zaprojektowałem i wdrożyłem automatyzację raportowania sprzedaży dla Grupy Żywiec wykorzystując VBA, Power Query, Power Automate i SQL. Efektem było 90% skrócenie czasu przygotowywania raportów i eliminacja błędów manualnych.",
          },
          {
            id: "targetpro-unilever",
            name: "Grupa Unilever",
            role: "Sales Analyst",
            technologies: ["Excel", "Power Query", "Power Automate", "SQL"],
            shortResult: "Automatyzacja raportowania sprzedaży i wsparcie zespołu handlowego",
            summary: "Zautomatyzowałem cykliczne raportowanie sprzedaży dla Grupy Unilever oraz zapewniłem wsparcie techniczne zespołu handlowego. Dzięki usprawnionym procesom ETL i Power Query raporty były terminowe i spójne.",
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
            id: "trading-risk-management",
            name: "Rozwój kompetencji tradingowych",
            role: "Trader",
            technologies: ["Analiza techniczna", "TradingView", "De-Fi", "Blockchain"],
            shortResult: "Rozwój zdolności analitycznych i zarządzania ryzykiem",
            summary: "Przez ponad rok aktywnie inwestowałem na rynkach finansowych, w tym kryptowalutowych, rozwijając umiejętności analityczne, zarządzania ryzykiem i podejmowania decyzji pod presją. Doświadczenie to wzmocniło moją odporność emocjonalną i dyscyplinę.",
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
        title: "Senior Quality Assurance Analyst / Team Leader",
        period: "2020 – 2021",
        responsibilities: [
          "Praca nad rozwojem wewnętrznego systemu szkoleniowego i audytowego",
          "Reorganizacja podejścia szkoleniowego na 100% zdalnie",
          "Audyt jakości pracy zespołów operacyjnych",
          "Zarządzanie zespołem i nadzór nad jakością procesów",
        ],
        projects: [
          {
            id: "gabi-remote-training",
            name: "Reorganizacja systemu szkoleniowego",
            role: "Senior Quality Assurance Analyst / Team Leader",
            technologies: ["Systemy szkoleniowe", "Dokumentacja", "Audyt"],
            shortResult: "Transformacja szkoleń na model 100% zdalny",
            summary: "W czasie pandemii przeprowadziłem transformację procesów szkoleniowych z modelu stacjonarnego na w pełni zdalny. Opracowałem nowe procedury, dostosowałem materiały do e-learningu i wdrożyłem zdalną certyfikację bez utraty jakości onboardingu.",
          },
        ],
      },
      {
        title: "Quality Assurance Analyst / Trainer",
        period: "2019 – 2020",
        responsibilities: [
          "Udział w rozwijaniu polskiego zespołu z 20 do 200 pracowników",
          "Zbudowanie procesu szkoleniowego z certyfikacją wewnętrzną",
          "Przeprowadzenie ok. 100 szkoleń wdrożeniowych",
          "Zarządzanie nowymi zespołami podczas on-boardingu",
        ],
        projects: [
          {
            id: "gabi-team-scaling",
            name: "Skalowanie zespołu operacyjnego",
            role: "QA Analyst / Trainer",
            technologies: ["Dokumentacja", "Szkolenia", "Certyfikacja", "Audyt"],
            shortResult: "Rozbudowa zespołu z 20 do 200 pracowników",
            summary: "Wsparłem skalowanie polskiego zespołu operacyjnego startupu insurtech z 20 do 200 pracowników, budując kompleksowy proces szkoleniowy i certyfikacyjny. Przeprowadziłem około 100 szkoleń wdrożeniowych i zapewniłem spójność jakościową.",
          },
        ],
      },
      {
        title: "Junior Analyst",
        period: "2018 – 2019",
        responsibilities: [
          "Dołączenie do startupu z Doliny Krzemowej jako pierwszy analityk w Polsce",
          "Przygotowanie i przeprowadzenie programu szkoleniowego dla pierwszych 20 pracowników",
          "Praca na elastycznym stanowisku łączącym różne role",
          "Budowa i rozwój procesu szkoleniowego i operacyjnego",
        ],
        projects: [
          {
            id: "gabi-poland-launch",
            name: "Uruchomienie oddziału Gabi Polska",
            role: "Junior Analyst",
            technologies: ["Dokumentacja", "Systemy ubezpieczeniowe USA", "Szkolenia"],
            shortResult: "Przeszkolenie pierwszych 20 pracowników",
            summary: "Jako pierwszy analityk w Polsce przygotowałem i wdrożyłem program szkoleniowy dla pierwszych 20 pracowników, budując od podstaw proces onboardingu w nowym oddziale startupu z Doliny Krzemowej.",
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
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {company.logo ? (
                      <img src={company.logo} alt={`${company.name} logo`} className="w-10 h-10 object-contain" />
                    ) : (
                      <Building2 className="w-7 h-7 text-accent" />
                    )}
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
                                  <p className="text-sm text-foreground font-medium mt-2">
                                    → {project.shortResult}
                                  </p>
                                  <p className="text-sm text-muted-foreground mt-2">
                                    {project.summary}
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
                                <Link to={`/projekty/${project.id}`} state={{ from: `/#experience-${companyIndex}` }}>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="self-start flex items-center gap-2 hover:border-accent hover:bg-accent hover:text-accent-foreground transition-colors"
                                  >
                                    Case Study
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
          <Link 
            to="/projekty" 
            onClick={() => {
              setTimeout(() => window.scrollTo({ top: 0, behavior: 'instant' }), 0);
            }}
          >
            <Button variant="outline" size="lg" className="gap-2">
              Zobacz wszystkie projekty
              <ExternalLink className="w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
