import { createContext, useContext, useState, ReactNode, useEffect } from "react";

type Language = "pl" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Polish translations
const pl: Record<string, string> = {
  // Navigation
  "nav.about": "O mnie",
  "nav.experience": "Doświadczenie",
  "nav.skills": "Umiejętności",
  "nav.education": "Edukacja",
  "nav.interests": "Zainteresowania",
  "nav.contact": "Kontakt",
  "nav.downloadCV": "Pobierz CV",
  "nav.openMenu": "Otwórz menu",
  "nav.closeMenu": "Zamknij menu",

  // Hero Section
  "hero.available": "Dostępny do współpracy",
  "hero.title": "Filip Pira",
  "hero.subtitle": "IT PM Support | Business Analyst",
  "hero.description": "Wsparcie projektów IT z doświadczeniem w analizie biznesowej, zarządzaniu projektami i współpracy z klientami strategicznymi w sektorze BaaS.",
  "hero.viewExperience": "Zobacz doświadczenie",
  "hero.contact": "Kontakt",

  // About Section
  "about.label": "O mnie",
  "about.title": "Specjalista IT z pasją do zarządzania projektami i analizy biznesowej",
  "about.p1": "Jestem zaangażowany w kluczowe projekty w organizacjach, w tym projekty dla klientów strategicznych w obszarze BaaS, programy regulacyjne oraz naprawcze. Współpracuję z klientami takimi jak Aion, Credex, InPost oraz z zewnętrznymi audytorami, w tym KPMG.",
  "about.p2": "Pełnię hybrydowe role zgodnie z zapotrzebowaniem projektu: Project Manager, PM Support, Business Analyst, Account Manager. Prowadzę spotkania statusowe oraz skutecznie komunikuję się z zespołem projektowym i interesariuszami.",
  "about.p3": "Interesuję się inwestycjami, ekonomią, kryptowalutami, zarządzaniem i analizą danych. W wolnym czasie śledzę Formułę 1, futbol amerykański, gram w bilard i jeżdżę na rowerze górskim.",
  "about.stat.years": "Lat doświadczenia",
  "about.stat.trained": "Przeszkolonych pracowników",
  "about.stat.roles": "Role w projektach",
  "about.stat.certs": "Certyfikaty zawodowe",

  // Experience Section
  "exp.label": "Doświadczenie",
  "exp.title": "Moja ścieżka kariery",
  "exp.projects": "Projekty",
  "exp.viewAll": "Zobacz wszystkie projekty",
  "exp.caseStudy": "Case Study",
  // Vodeno
  "exp.vodeno.name": "Vodeno",
  "exp.vodeno.period": "Październik 2023 – Obecnie",
  "exp.vodeno.totalTime": "1 rok 3 mies.",
  "exp.vodeno.description": "Firma oferująca rozwiązania Banking-as-a-Service dla klientów strategicznych.",
  "exp.vodeno.pos1.title": "IT PM Support",
  "exp.vodeno.pos1.period": "Październik 2023 – Obecnie",
  "exp.vodeno.pos1.resp1": "Zaangażowanie w kluczowe projekty, w tym dla klientów strategicznych w obszarze BaaS",
  "exp.vodeno.pos1.resp2": "Pełnienie hybrydowych ról: PM, PM Support, Business Analyst, Account Manager",
  "exp.vodeno.pos1.resp3": "Prowadzenie spotkań statusowych i komunikacja z zespołem i interesariuszami",
  "exp.vodeno.pos1.resp4": "Przygotowywanie prezentacji i raportów dla zarządu podczas spotkań komitetu sterującego",
  "exp.vodeno.pos1.resp5": "Zbieranie wymagań i tworzenie szczegółowych raportów i analiz",
  "exp.vodeno.pos1.resp6": "Praca w metodyce zwinnej Scrumban",
  "exp.vodeno.proj1.name": "Projekty dla klientów strategicznych BaaS",
  "exp.vodeno.proj1.role": "PM Support / Business Analyst",
  "exp.vodeno.proj1.result": "Zwiększenie zakresu odpowiedzialności do PM Support",
  "exp.vodeno.proj2.name": "Krótkoterminowe projekty PM",
  "exp.vodeno.proj2.role": "Project Manager",
  "exp.vodeno.proj2.result": "Poprowadzenie z sukcesem dwóch projektów w roli PM",
  // TargetPro
  "exp.targetpro.name": "TargetPro",
  "exp.targetpro.period": "Wrzesień 2022 – Lipiec 2023",
  "exp.targetpro.totalTime": "11 mies.",
  "exp.targetpro.description": "Firma specjalizująca się w rozwiązaniach sprzedażowych i analityce.",
  "exp.targetpro.pos1.title": "Sales Analyst",
  "exp.targetpro.pos1.period": "Wrzesień 2022 – Lipiec 2023",
  "exp.targetpro.pos1.resp1": "Przygotowywanie ogólnopolskich raportów sprzedażowych",
  "exp.targetpro.pos1.resp2": "Zbieranie wymagań i przygotowywanie raportów ad hoc",
  "exp.targetpro.pos1.resp3": "Administracja bazą danych i zadania ETL",
  "exp.targetpro.pos1.resp4": "Tworzenie automatyzacji VBA, Power Query, Power Automate",
  "exp.targetpro.pos1.resp5": "Wsparcie techniczne dla przedstawicieli handlowych",
  "exp.targetpro.proj1.name": "Optymalizacja raportowania sprzedażowego",
  "exp.targetpro.proj1.role": "Sales Analyst",
  "exp.targetpro.proj1.result": "Skrócenie czasu przygotowywania raportów o 90%",
  // Self-employed
  "exp.self.name": "Samozatrudnienie",
  "exp.self.period": "Maj 2021 – Wrzesień 2022",
  "exp.self.totalTime": "1 rok 5 mies.",
  "exp.self.description": "Aktywne inwestowanie i trading na rynkach finansowych.",
  "exp.self.pos1.title": "Spekulant / Trader",
  "exp.self.pos1.period": "Maj 2021 – Wrzesień 2022",
  "exp.self.pos1.resp1": "Zawieranie transakcji na rynku spot, futures i CFD",
  "exp.self.pos1.resp2": "Stosowanie analizy fundamentalnej, technicznej, sentymentu i on-chain",
  "exp.self.pos1.resp3": "Przygotowywanie scenariuszy rozegrań",
  "exp.self.pos1.resp4": "Zarządzanie kapitałem i ryzykiem",
  "exp.self.pos1.resp5": "Korzystanie z możliwości środowiska De-Fi",
  "exp.self.proj1.name": "Rozwój kompetencji tradingowych",
  "exp.self.proj1.role": "Trader",
  "exp.self.proj1.result": "Rozwój zdolności analitycznych i zarządzania ryzykiem",
  // Gabi
  "exp.gabi.name": "Gabi Personal Insurance Agency",
  "exp.gabi.period": "2018 – 2021",
  "exp.gabi.totalTime": "4 lata",
  "exp.gabi.description": "Startup technologiczny z Doliny Krzemowej - insurtech.",
  "exp.gabi.pos1.title": "Quality Assurance Analyst / Team Leader",
  "exp.gabi.pos1.period": "2020 – 2021",
  "exp.gabi.pos1.resp1": "Praca nad rozwojem wewnętrznego systemu szkoleniowego i audytowego",
  "exp.gabi.pos1.resp2": "Reorganizacja podejścia szkoleniowego na 100% zdalnie",
  "exp.gabi.pos1.resp3": "Audyt jakości pracy zespołów operacyjnych",
  "exp.gabi.proj1.name": "Reorganizacja systemu szkoleniowego",
  "exp.gabi.proj1.role": "Quality Assurance Analyst",
  "exp.gabi.proj1.result": "Transformacja szkoleń na model 100% zdalny",
  "exp.gabi.pos2.title": "QA Analyst / Trainer",
  "exp.gabi.pos2.period": "2019 – 2020",
  "exp.gabi.pos2.resp1": "Udział w rozwijaniu polskiego zespołu z 20 do 200 pracowników",
  "exp.gabi.pos2.resp2": "Zbudowanie procesu szkoleniowego z certyfikacją wewnętrzną",
  "exp.gabi.pos2.resp3": "Przeprowadzenie ok. 100 szkoleń wdrożeniowych",
  "exp.gabi.pos2.resp4": "Zarządzanie nowymi zespołami podczas on-boardingu",
  "exp.gabi.proj2.name": "Skalowanie zespołu operacyjnego",
  "exp.gabi.proj2.role": "QA Analyst / Trainer",
  "exp.gabi.proj2.result": "Rozbudowa zespołu z 20 do 200 pracowników",
  "exp.gabi.pos3.title": "Business/System Analyst",
  "exp.gabi.pos3.period": "2018",
  "exp.gabi.pos3.resp1": "Dołączenie do startupu z Doliny Krzemowej",
  "exp.gabi.pos3.resp2": "Przygotowanie i przeprowadzenie programu szkoleniowego dla pierwszych 20 pracowników",
  "exp.gabi.pos3.resp3": "Praca na elastycznym stanowisku łączącym różne role",
  "exp.gabi.pos3.resp4": "Budowa i rozwój procesu szkoleniowego i operacyjnego",
  "exp.gabi.proj3.name": "Uruchomienie oddziału Gabi Polska",
  "exp.gabi.proj3.role": "Analityk biznesowo-systemowy / Team Leader",
  "exp.gabi.proj3.result": "Przeszkolenie pierwszych 20 pracowników",

  // Skills Section
  "skills.label": "Umiejętności",
  "skills.title": "Mój arsenał kompetencji",
  "skills.technical": "Techniczne",
  "skills.tools": "Narzędzia i programy",
  "skills.other": "Inne kompetencje",
  "skills.cat.analysis": "Analiza i raportowanie",
  "skills.cat.databases": "Bazy danych",
  "skills.cat.modeling": "Modelowanie",
  "skills.cat.programming": "Programowanie",
  "skills.cat.pm": "Zarządzanie projektami",
  "skills.cat.docs": "Dokumentacja",
  "skills.cat.communication": "Komunikacja",
  "skills.cat.environment": "Środowisko pracy",
  "skills.cat.language": "Język obcy",
  "skills.cat.methodologies": "Metodyki",
  "skills.cat.soft": "Umiejętności miękkie",
  "skills.soft.stakeholders": "Komunikacja z interesariuszami",
  "skills.soft.meetings": "Prowadzenie spotkań",
  "skills.soft.presentations": "Prezentacje dla zarządu",
  "skills.soft.training": "Szkolenia i mentoring",
  "skills.soft.teamManagement": "Zarządzanie zespołem",

  // Education Section
  "edu.label": "Edukacja",
  "edu.title": "Certyfikaty i kursy",
  "edu.university.year": "2015-2019",
  "edu.university.title": "Inżynier Budownictwa Lądowego",
  "edu.university.institution": "Politechnika Łódzka",
  "edu.university.description": "Wydział Budownictwa, Architektury i Inżynierii Środowiska. Kierunek: Budownictwo.",
  "edu.ecba.year": "Sierpień 2023",
  "edu.ecba.title": "Entry Certificate in Business Analysis (ECBA)",
  "edu.ecba.institution": "IIBA - International Institute of Business Analysis",
  "edu.ecba.description": "Certyfikat nr 79324317 potwierdzający podstawowe kompetencje w analizie biznesowej.",
  "edu.psm.year": "Luty 2023",
  "edu.psm.title": "Professional Scrum Master I (PSM I)",
  "edu.psm.institution": "Scrum.org",
  "edu.psm.description": "Certyfikat potwierdzający fundamentalną wiedzę z zakresu Scrum i umiejętność stosowania terminologii zgodnej ze Scrum Guide.",
  "edu.ba.year": "2022-2023",
  "edu.ba.title": "Kurs analizy biznesowej",
  "edu.ba.institution": "Analizait.pl",
  "edu.ba.description": "Kompleksowy kurs z zakresu analizy biznesowej i systemowej.",
  "edu.uml.year": "2022",
  "edu.uml.title": "UML i BPMN",
  "edu.uml.institution": "Udemy",
  "edu.uml.description": "Kurs modelowania procesów biznesowych i systemowych z wykorzystaniem UML i BPMN.",

  // Interests Section
  "interests.label": "Zainteresowania",
  "interests.title": "Poza pracą",
  "interests.description": "Moje pasje i zainteresowania, które rozwijam w wolnym czasie i które wpływają na mój sposób myślenia analitycznego.",
  "interests.investments": "Inwestycje",
  "interests.investments.desc": "Aktywne zarządzanie portfelem inwestycyjnym i analiza rynków finansowych",
  "interests.crypto": "Kryptowaluty",
  "interests.crypto.desc": "Śledzenie trendów blockchain, DeFi i analiza on-chain",
  "interests.economics": "Ekonomia i dane",
  "interests.economics.desc": "Analiza makroekonomiczna i wizualizacja danych",
  "interests.f1": "Formuła 1",
  "interests.f1.desc": "Pasjonat motorsportu, strategii wyścigowych i technologii",
  "interests.nfl": "Futbol amerykański",
  "interests.nfl.desc": "Kibic NFL, analiza taktyk i strategii gry",
  "interests.billiards": "Bilard",
  "interests.billiards.desc": "Rekreacyjna gra w bilard i doskonalenie techniki",
  "interests.mtb": "Kolarstwo górskie",
  "interests.mtb.desc": "Aktywność na świeżym powietrzu i eksploracja tras MTB",

  // Contact Section
  "contact.label": "Kontakt",
  "contact.title": "Porozmawiajmy o współpracy",
  "contact.description": "Jestem otwarty na nowe wyzwania i możliwości współpracy. Skontaktuj się, a odpowiem w ciągu 24 godzin.",
  "contact.email": "Email",
  "contact.phone": "Telefon",
  "contact.social": "Social Media",
  "contact.tip": "Pro tip:",
  "contact.tipText": "Preferuję komunikację mailową dla pierwszego kontaktu. Opisz swój projekt, a wrócę z konkretnymi propozycjami.",
  "contact.copied": "Skopiowano!",
  "contact.emailCopied": "Adres email skopiowany do schowka",
  "contact.phoneCopied": "Numer telefonu skopiowany do schowka",
  "contact.copyError": "Błąd",
  "contact.copyErrorDesc": "Nie udało się skopiować do schowka",

  // Footer
  "footer.rights": "© 2024 Filip Pira. Wszelkie prawa zastrzeżone.",
  "footer.builtWith": "Zbudowane z pasją i kodem ☕",

  // Projects page
  "projects.label": "Portfolio",
  "projects.title": "Moje projekty",
  "projects.description": "Szczegółowe opisy projektów, w których brałem udział. Każdy projekt zawiera metodę STAR, podejście i kluczowe wnioski.",
  "projects.contact": "Skontaktuj się",
  "projects.back": "Strona główna",
  "projects.viewDetails": "Zobacz szczegóły",
  "projects.wantMore": "Chcesz dowiedzieć się więcej?",
  "projects.wantMoreDesc": "Skontaktuj się ze mną, aby omówić możliwości współpracy.",
  "projects.allRights": "Wszystkie prawa zastrzeżone.",

  // Project Detail page
  "projectDetail.notFound": "Projekt nie znaleziony",
  "projectDetail.notFoundDesc": "Przepraszamy, nie znaleźliśmy tego projektu.",
  "projectDetail.backToExp": "Wróć do doświadczenia",
  "projectDetail.back": "Powrót",
  "projectDetail.challenge": "Wyzwanie",
  "projectDetail.starMethod": "Metoda STAR",
  "projectDetail.situation": "Sytuacja",
  "projectDetail.task": "Zadanie",
  "projectDetail.action": "Działanie",
  "projectDetail.result": "Rezultat",
  "projectDetail.approach": "Podejście",
  "projectDetail.keyAchievements": "Kluczowe osiągnięcia",
  "projectDetail.lessonsLearned": "Wnioski i lekcje",
  "projectDetail.interested": "Zainteresowany współpracą?",
  "projectDetail.interestedDesc": "Chętnie opowiem więcej o moich doświadczeniach i projektach.",
  "projectDetail.viewAll": "Zobacz wszystkie projekty",
};

// English translations
const en: Record<string, string> = {
  // Navigation
  "nav.about": "About",
  "nav.experience": "Experience",
  "nav.skills": "Skills",
  "nav.education": "Education",
  "nav.interests": "Interests",
  "nav.contact": "Contact",
  "nav.downloadCV": "Download CV",
  "nav.openMenu": "Open menu",
  "nav.closeMenu": "Close menu",

  // Hero Section
  "hero.available": "Available for work",
  "hero.title": "Filip Pira",
  "hero.subtitle": "IT PM Support | Business Analyst",
  "hero.description": "IT project support with experience in business analysis, project management and collaboration with strategic clients in the BaaS sector.",
  "hero.viewExperience": "View experience",
  "hero.contact": "Contact",

  // About Section
  "about.label": "About me",
  "about.title": "IT specialist with a passion for project management and business analysis",
  "about.p1": "I have extensive experience in Project Management and PMO, with strong analytical and organizational skills. I am involved in key projects within organizations, including projects for strategic clients in the BaaS area, regulatory programs, and emergency projects.",
  "about.p2": "I perform hybrid roles as needed: Project Manager, PM Support, Business Analyst, Account Manager. I conduct status meetings and effectively communicate with the project team and stakeholders.",
  "about.p3": "I am interested in investments, economics, cryptocurrencies, management and data analysis. In my free time, I follow Formula 1, American football, play billiards and mountain bike.",
  "about.stat.years": "Years of experience",
  "about.stat.trained": "Employees trained",
  "about.stat.roles": "Project roles",
  "about.stat.certs": "Professional certificates",

  // Experience Section
  "exp.label": "Experience",
  "exp.title": "My career path",
  "exp.projects": "Projects",
  "exp.viewAll": "View all projects",
  "exp.caseStudy": "Case Study",
  // Vodeno
  "exp.vodeno.name": "Vodeno",
  "exp.vodeno.period": "October 2023 – Present",
  "exp.vodeno.totalTime": "1 year 3 mos.",
  "exp.vodeno.description": "Company offering Banking-as-a-Service solutions for strategic clients.",
  "exp.vodeno.pos1.title": "IT PM Support",
  "exp.vodeno.pos1.period": "October 2023 – Present",
  "exp.vodeno.pos1.resp1": "Involved in key projects, including for strategic clients in the BaaS area",
  "exp.vodeno.pos1.resp2": "Performing hybrid roles: PM, PM Support, Business Analyst, Account Manager",
  "exp.vodeno.pos1.resp3": "Conducting status meetings and communicating with team and stakeholders",
  "exp.vodeno.pos1.resp4": "Preparing presentations and reports for board members during steering committee meetings",
  "exp.vodeno.pos1.resp5": "Requirements elicitation and creating detailed reports and analyses",
  "exp.vodeno.pos1.resp6": "Working in agile Scrumban methodology",
  "exp.vodeno.proj1.name": "Strategic BaaS client projects",
  "exp.vodeno.proj1.role": "PM Support / Business Analyst",
  "exp.vodeno.proj1.result": "Increased scope of responsibility to PM Support",
  "exp.vodeno.proj2.name": "Short-term PM projects",
  "exp.vodeno.proj2.role": "Project Manager",
  "exp.vodeno.proj2.result": "Successfully led two projects as PM",
  // TargetPro
  "exp.targetpro.name": "TargetPro",
  "exp.targetpro.period": "September 2022 – July 2023",
  "exp.targetpro.totalTime": "11 mos.",
  "exp.targetpro.description": "Company specializing in sales solutions and analytics.",
  "exp.targetpro.pos1.title": "Sales Analyst",
  "exp.targetpro.pos1.period": "September 2022 – July 2023",
  "exp.targetpro.pos1.resp1": "Preparing national sales reports",
  "exp.targetpro.pos1.resp2": "Requirements elicitation and preparing ad hoc reports",
  "exp.targetpro.pos1.resp3": "Database administration and ETL tasks",
  "exp.targetpro.pos1.resp4": "Creating automation using VBA, Power Query, Power Automate",
  "exp.targetpro.pos1.resp5": "Technical support for sales representatives",
  "exp.targetpro.proj1.name": "Sales reporting optimization",
  "exp.targetpro.proj1.role": "Sales Analyst",
  "exp.targetpro.proj1.result": "Reduced report preparation time by 90%",
  // Self-employed
  "exp.self.name": "Self-employed",
  "exp.self.period": "May 2021 – September 2022",
  "exp.self.totalTime": "1 year 5 mos.",
  "exp.self.description": "Active investing and trading on financial markets.",
  "exp.self.pos1.title": "Speculator / Trader",
  "exp.self.pos1.period": "May 2021 – September 2022",
  "exp.self.pos1.resp1": "Executing transactions on spot, futures and CFD markets",
  "exp.self.pos1.resp2": "Applying fundamental, technical, sentiment and on-chain analysis",
  "exp.self.pos1.resp3": "Preparing trading scenarios",
  "exp.self.pos1.resp4": "Capital and risk management",
  "exp.self.pos1.resp5": "Utilizing De-Fi environment opportunities",
  "exp.self.proj1.name": "Trading competency development",
  "exp.self.proj1.role": "Trader",
  "exp.self.proj1.result": "Development of analytical and risk management skills",
  // Gabi
  "exp.gabi.name": "Gabi Personal Insurance Agency",
  "exp.gabi.period": "2018 – 2021",
  "exp.gabi.totalTime": "4 years",
  "exp.gabi.description": "Silicon Valley tech startup - insurtech.",
  "exp.gabi.pos1.title": "Quality Assurance Analyst / Team Leader",
  "exp.gabi.pos1.period": "2020 – 2021",
  "exp.gabi.pos1.resp1": "Working on developing internal training and audit system",
  "exp.gabi.pos1.resp2": "Reorganizing training approach to 100% remote",
  "exp.gabi.pos1.resp3": "Auditing quality of operational teams",
  "exp.gabi.proj1.name": "Training system reorganization",
  "exp.gabi.proj1.role": "Quality Assurance Analyst",
  "exp.gabi.proj1.result": "Transformation of training to 100% remote model",
  "exp.gabi.pos2.title": "QA Analyst / Trainer",
  "exp.gabi.pos2.period": "2019 – 2020",
  "exp.gabi.pos2.resp1": "Participating in growing Polish team from 20 to 200 employees",
  "exp.gabi.pos2.resp2": "Building training process with internal certification",
  "exp.gabi.pos2.resp3": "Conducting approx. 100 onboarding trainings",
  "exp.gabi.pos2.resp4": "Managing new teams during onboarding",
  "exp.gabi.proj2.name": "Operational team scaling",
  "exp.gabi.proj2.role": "QA Analyst / Trainer",
  "exp.gabi.proj2.result": "Team growth from 20 to 200 employees",
  "exp.gabi.pos3.title": "Business/System Analyst",
  "exp.gabi.pos3.period": "2018",
  "exp.gabi.pos3.resp1": "Joining a Silicon Valley startup",
  "exp.gabi.pos3.resp2": "Preparing and conducting training program for first 20 employees",
  "exp.gabi.pos3.resp3": "Working in a flexible role combining various functions",
  "exp.gabi.pos3.resp4": "Building and developing training and operational process",
  "exp.gabi.proj3.name": "Gabi Poland branch launch",
  "exp.gabi.proj3.role": "Business-System Analyst / Team Leader",
  "exp.gabi.proj3.result": "Training the first 20 employees",

  // Skills Section
  "skills.label": "Skills",
  "skills.title": "My competency arsenal",
  "skills.technical": "Technical",
  "skills.tools": "Tools & Software",
  "skills.other": "Other competencies",
  "skills.cat.analysis": "Analysis & Reporting",
  "skills.cat.databases": "Databases",
  "skills.cat.modeling": "Modeling",
  "skills.cat.programming": "Programming",
  "skills.cat.pm": "Project Management",
  "skills.cat.docs": "Documentation",
  "skills.cat.communication": "Communication",
  "skills.cat.environment": "Work Environment",
  "skills.cat.language": "Foreign Language",
  "skills.cat.methodologies": "Methodologies",
  "skills.cat.soft": "Soft Skills",
  "skills.soft.stakeholders": "Stakeholder communication",
  "skills.soft.meetings": "Meeting facilitation",
  "skills.soft.presentations": "Board presentations",
  "skills.soft.training": "Training & mentoring",
  "skills.soft.teamManagement": "Team management",

  // Education Section
  "edu.label": "Education",
  "edu.title": "Certificates & Courses",
  "edu.university.year": "2015-2019",
  "edu.university.title": "Civil Engineering (BSc)",
  "edu.university.institution": "Lodz University of Technology",
  "edu.university.description": "Faculty of Civil Engineering, Architecture and Environmental Engineering. Major: Civil Engineering.",
  "edu.ecba.year": "August 2023",
  "edu.ecba.title": "Entry Certificate in Business Analysis (ECBA)",
  "edu.ecba.institution": "IIBA - International Institute of Business Analysis",
  "edu.ecba.description": "Certificate No. 79324317 confirming fundamental competencies in business analysis.",
  "edu.psm.year": "February 2023",
  "edu.psm.title": "Professional Scrum Master I (PSM I)",
  "edu.psm.institution": "Scrum.org",
  "edu.psm.description": "Certificate confirming fundamental knowledge of Scrum and ability to apply terminology consistent with Scrum Guide.",
  "edu.ba.year": "2022-2023",
  "edu.ba.title": "Business Analysis Course",
  "edu.ba.institution": "Analizait.pl",
  "edu.ba.description": "Comprehensive course in business and system analysis.",
  "edu.uml.year": "2022",
  "edu.uml.title": "UML and BPMN",
  "edu.uml.institution": "Udemy",
  "edu.uml.description": "Business and system process modeling course using UML and BPMN.",

  // Interests Section
  "interests.label": "Interests",
  "interests.title": "Outside of work",
  "interests.description": "My passions and interests that I develop in my free time and that influence my analytical thinking.",
  "interests.investments": "Investments",
  "interests.investments.desc": "Active portfolio management and financial market analysis",
  "interests.crypto": "Cryptocurrencies",
  "interests.crypto.desc": "Following blockchain trends, DeFi and on-chain analysis",
  "interests.economics": "Economics & Data",
  "interests.economics.desc": "Macroeconomic analysis and data visualization",
  "interests.f1": "Formula 1",
  "interests.f1.desc": "Motorsport enthusiast, racing strategies and technology",
  "interests.nfl": "American Football",
  "interests.nfl.desc": "NFL fan, tactics and game strategy analysis",
  "interests.billiards": "Billiards",
  "interests.billiards.desc": "Recreational billiards and technique improvement",
  "interests.mtb": "Mountain Biking",
  "interests.mtb.desc": "Outdoor activity and MTB trail exploration",

  // Contact Section
  "contact.label": "Contact",
  "contact.title": "Let's talk about collaboration",
  "contact.description": "I am open to new challenges and collaboration opportunities. Get in touch and I'll respond within 24 hours.",
  "contact.email": "Email",
  "contact.phone": "Phone",
  "contact.social": "Social Media",
  "contact.tip": "Pro tip:",
  "contact.tipText": "I prefer email communication for first contact. Describe your project and I'll come back with specific proposals.",
  "contact.copied": "Copied!",
  "contact.emailCopied": "Email address copied to clipboard",
  "contact.phoneCopied": "Phone number copied to clipboard",
  "contact.copyError": "Error",
  "contact.copyErrorDesc": "Failed to copy to clipboard",

  // Footer
  "footer.rights": "© 2024 Filip Pira. All rights reserved.",
  "footer.builtWith": "Built with passion and code ☕",

  // Projects page
  "projects.label": "Portfolio",
  "projects.title": "My projects",
  "projects.description": "Detailed descriptions of projects I participated in. Each project includes STAR method, approach and key takeaways.",
  "projects.contact": "Contact me",
  "projects.back": "Home",
  "projects.viewDetails": "View details",
  "projects.wantMore": "Want to learn more?",
  "projects.wantMoreDesc": "Get in touch to discuss collaboration opportunities.",
  "projects.allRights": "All rights reserved.",

  // Project Detail page
  "projectDetail.notFound": "Project not found",
  "projectDetail.notFoundDesc": "Sorry, we couldn't find this project.",
  "projectDetail.backToExp": "Back to experience",
  "projectDetail.back": "Back",
  "projectDetail.challenge": "Challenge",
  "projectDetail.starMethod": "STAR Method",
  "projectDetail.situation": "Situation",
  "projectDetail.task": "Task",
  "projectDetail.action": "Action",
  "projectDetail.result": "Result",
  "projectDetail.approach": "Approach",
  "projectDetail.keyAchievements": "Key Achievements",
  "projectDetail.lessonsLearned": "Lessons Learned",
  "projectDetail.interested": "Interested in collaboration?",
  "projectDetail.interestedDesc": "I'd love to tell you more about my experiences and projects.",
  "projectDetail.viewAll": "View all projects",
};

const translations: Record<Language, Record<string, string>> = { pl, en };

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("language");
      if (saved === "pl" || saved === "en") return saved;
    }
    return "pl";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};
