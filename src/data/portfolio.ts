import coverJira from "@/assets/portfolio/cover-jira.jpg";
import coverMaterialy from "@/assets/portfolio/cover-materialy.jpg";
import coverSimracing from "@/assets/portfolio/cover-simracing.jpg";
import coverDane from "@/assets/portfolio/cover-dane.jpg";
import coverKursy from "@/assets/portfolio/cover-kursy.jpg";

export type PortfolioCategory = "projekt" | "hobby" | "kurs" | "zasób";

export interface PortfolioLink {
  label: string;
  url: string;
}

export interface PortfolioGalleryItem {
  /** Ścieżka do obrazu (np. /portfolio/jira-board.jpg) lub zaimportowany asset */
  src: string;
  alt: string;
  caption?: string;
}

export interface PortfolioCover {
  /** Zaimportowany asset lub ścieżka w public/ — np. import cover from "@/assets/portfolio/moja.jpg" */
  src: string;
  alt: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  description: string;
  /** Miniatura / okładka karty (i nagłówka podstrony) */
  cover?: PortfolioCover;
  /** Rozszerzony opis na podstronie (akapity) */
  longDescription?: string[];
  /** Kluczowe efekty / wnioski */
  highlights?: string[];
  /** Tagi wyświetlane na karcie */
  tags: string[];
  /** Główny link zewnętrzny (otwiera się w nowej karcie). Zostaw undefined, jeśli brak. */
  link?: string;
  linkLabel?: string;
  /** Dodatkowe linki zewnętrzne na podstronie */
  links?: PortfolioLink[];
  /** Galeria zrzutów ekranu / zdjęć */
  gallery?: PortfolioGalleryItem[];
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
    cover: { src: coverJira, alt: "Tablica kanban prywatnej Jiry" },
    longDescription: [
      "Prowadzę własną instancję Jira, w której traktuję rozwój osobisty jak portfel projektów. Cele długoterminowe zapisuję jako epiki, a konkretne działania jako zadania w dwutygodniowych sprintach.",
      "Dzięki temu na bieżąco widzę obciążenie, priorytety i realne tempo realizacji — zamiast listy postanowień mam mierzalny backlog z historią zmian.",
      "To także moje środowisko testowe: sprawdzam w nim konfiguracje workflow, pola niestandardowe, automatyzacje i raporty, zanim zaproponuję podobne rozwiązania w pracy.",
    ],
    highlights: [
      "Backlog, epiki i sprinty dla celów prywatnych oraz projektów pobocznych",
      "Automatyzacje i własne workflow testowane przed wdrożeniem w pracy",
      "Raporty burndown i velocity jako miara realnego tempa realizacji",
    ],
    tags: ["Jira", "Scrum", "Samorozwój"],
    period: "od 2023",
    status: "w trakcie",
  },
  {
    id: "materialy-analityczne",
    title: "Biblioteka materiałów i notatek analitycznych",
    category: "zasób",
    description:
      "Uporządkowany zbiór szablonów dokumentacji, notatek z procesów i własnych materiałów szkoleniowych zgromadzonych podczas pracy zawodowej.",
    cover: { src: coverMaterialy, alt: "Biblioteka szablonów i materiałów analitycznych" },
    longDescription: [
      "Od lat buduję własną bazę wiedzy: szablony dokumentacji wymagań, checklisty wdrożeniowe, notatki z analiz procesów i materiały szkoleniowe przygotowane dla zespołów.",
      "Baza jest uporządkowana według obszarów (analiza biznesowa, wdrożenia, QA, zarządzanie projektem), co pozwala szybko sięgnąć po gotowy punkt startowy w nowym projekcie.",
    ],
    highlights: [
      "Szablony dokumentacji wymagań i checklisty wdrożeniowe",
      "Notatki z mapowania procesów i analiz",
      "Materiały szkoleniowe przygotowane dla zespołów",
    ],
    tags: ["Google Drive", "Dokumentacja", "Szablony"],
    // TODO: podmień na prawdziwy link do folderu na Dysku
    link: "https://drive.google.com/drive/folders/przykladowy-folder",
    linkLabel: "Otwórz folder na Dysku (link przykładowy)",
    status: "w trakcie",
  },
  {
    id: "simracing-postep",
    title: "Sim racing — dziennik postępów",
    category: "hobby",
    description:
      "Śledzenie wyników, czasów okrążeń i pracy nad techniką jazdy w symulatorach wyścigowych. Analityczne podejście do doskonalenia setupu i jazdy.",
    cover: { src: coverSimracing, alt: "Kokpit symulatora wyścigowego podczas nocnej jazdy" },
    longDescription: [
      "Sim racing traktuję jak projekt analityczny: zbieram czasy okrążeń, porównuję sektory, analizuję telemetrię i testuję zmiany w setupie samochodu.",
      "Każda sesja kończy się krótkim podsumowaniem — co poprawiłem, co jeszcze kosztuje mnie czas i jaki jest cel na następny trening.",
    ],
    highlights: [
      "Systematyczna analiza czasów okrążeń i sektorów",
      "Testy setupów oparte na danych, nie na wrażeniach",
      "Regularne podsumowania sesji i cele na kolejny trening",
    ],
    tags: ["Sim racing", "Analiza danych", "Motorsport"],
    // TODO: podmień na prawdziwy profil / arkusz z wynikami
    link: "https://members.iracing.com/membersite/member/CareerStats.do",
    linkLabel: "Wyniki sim racing (link przykładowy)",
    status: "w trakcie",
  },
  {
    id: "projekt-analiza-danych",
    title: "Indywidualny projekt z analizy danych",
    category: "projekt",
    description:
      "Własny projekt analityczny — eksploracja publicznych zbiorów danych, budowa dashboardów i wyciąganie wniosków z użyciem narzędzi BI.",
    cover: { src: coverDane, alt: "Dashboard analityczny z wykresami i wskaźnikami KPI" },
    longDescription: [
      "Projekt obejmuje pełny cykl pracy z danymi: pozyskanie publicznego zbioru, czyszczenie i transformację w Power Query, modelowanie oraz wizualizację wyników.",
      "Celem jest nie tylko wykres, ale konkretna odpowiedź na pytanie biznesowe — z opisem założeń, ograniczeń danych i wniosków.",
    ],
    highlights: [
      "Pełny cykl: pozyskanie, czyszczenie, modelowanie, wizualizacja",
      "Dashboardy odpowiadające na konkretne pytania biznesowe",
      "Dokumentacja założeń i ograniczeń danych",
    ],
    tags: ["Excel", "Power Query", "SQL", "Wizualizacja danych"],
    status: "w trakcie",
  },
  {
    id: "kursy-udemy",
    title: "Kursy Udemy",
    category: "kurs",
    description:
      "Zestaw ukończonych kursów na platformie Udemy z zakresu analizy danych, narzędzi projektowych i rozwoju kompetencji miękkich.",
    cover: { src: coverKursy, alt: "Laptop z kursem online na biurku" },
    longDescription: [
      "Systematycznie uzupełniam kompetencje kursami online — głównie z analizy danych, narzędzi projektowych (Jira, Confluence) oraz komunikacji i pracy z interesariuszami.",
      "Wiedzę z kursów od razu przenoszę na praktykę: do prywatnej Jiry, projektów analitycznych i codziennej pracy z zespołem.",
    ],
    highlights: [
      "Kursy z analizy danych i narzędzi projektowych",
      "Rozwój kompetencji miękkich i pracy z interesariuszami",
      "Natychmiastowe wdrażanie wiedzy w projektach własnych",
    ],
    tags: ["Udemy", "Samorozwój"],
    // TODO: podmień na prawdziwy profil Udemy
    link: "https://www.udemy.com/user/filip-pira/",
    linkLabel: "Profil Udemy (link przykładowy)",
    status: "w trakcie",
  },
];

export const getPortfolioItemById = (id: string): PortfolioItem | undefined =>
  portfolioItems.find((item) => item.id === id);
