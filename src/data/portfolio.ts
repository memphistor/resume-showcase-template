export type PortfolioCategory = "projekt" | "hobby" | "kurs" | "zasób";

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  description: string;
  /** Tagi wyświetlane na karcie */
  tags: string[];
  /** Link zewnętrzny (otwiera się w nowej karcie). Zostaw undefined, jeśli brak. */
  link?: string;
  linkLabel?: string;
  /** Data / okres */
  period?: string;
  status?: "w trakcie" | "ukończone";
}

export const categoryLabels: Record<PortfolioCategory, string> = {
  projekt: "Projekty",
  hobby: "Hobby",
  kurs: "Kursy i szkolenia",
  "zasób": "Zasoby",
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: "prywatna-jira",
    title: "Prywatna Jira — zarządzanie celami osobistymi",
    category: "projekt",
    description:
      "Własny system zarządzania celami i zadaniami w Jira. Stosuję sprinty, backlog i epiki do planowania rozwoju osobistego, hobby oraz projektów pobocznych.",
    tags: ["Jira", "Scrum", "Samorozwój"],
    link: "https://www.atlassian.com/software/jira",
    linkLabel: "Zobacz więcej",
    status: "w trakcie",
  },
  {
    id: "materialy-analityczne",
    title: "Biblioteka materiałów i notatek analitycznych",
    category: "zasób",
    description:
      "Uporządkowany zbiór szablonów dokumentacji, notatek z procesów i własnych materiałów szkoleniowych zgromadzonych podczas pracy zawodowej.",
    tags: ["Google Drive", "Dokumentacja", "Szablony"],
    link: "https://drive.google.com",
    linkLabel: "Otwórz zasoby",
    status: "w trakcie",
  },
  {
    id: "simracing-postep",
    title: "Sim racing — dziennik postępów",
    category: "hobby",
    description:
      "Śledzenie wyników, czasów okrążeń i pracy nad techniką jazdy w symulatorach wyścigowych. Analityczne podejście do doskonalenia setupu i jazdy.",
    tags: ["Sim racing", "Analiza danych", "Motorsport"],
    status: "w trakcie",
  },
  {
    id: "projekt-analiza-danych",
    title: "Indywidualny projekt z analizy danych",
    category: "projekt",
    description:
      "Własny projekt analityczny — eksploracja publicznych zbiorów danych, budowa dashboardów i wyciąganie wniosków z użyciem narzędzi BI.",
    tags: ["Excel", "Power Query", "SQL", "Wizualizacja danych"],
    status: "w trakcie",
  },
  {
    id: "kursy-udemy",
    title: "Kursy Udemy",
    category: "kurs",
    description:
      "Zestaw ukończonych kursów na platformie Udemy z zakresu analizy danych, narzędzi projektowych i rozwoju kompetencji miękkich.",
    tags: ["Udemy", "Samorozwój"],
    link: "https://www.udemy.com",
    linkLabel: "Profil Udemy",
    status: "w trakcie",
  },
];
