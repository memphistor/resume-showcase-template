export interface ProjectDetail {
  id: string;
  name: string;
  role: string;
  company: string;
  period: string;
  technologies: string[];
  shortResult: string;
  summary: string;
  /** YYYYMM start marker used for sorting */
  startDate: number;
  /** 2-3 key metrics / effects shown on project cards */
  highlights: string[];
  heroImage?: string;
  star: {
    situation: string;
    task: string;
    action: string;
    result: string;
  };
  details: {
    challenge: string;
    approach: string[];
    keyAchievements: string[];
    lessonsLearned: string[];
  };
}

export const projects: ProjectDetail[] = [
  {
    id: "vodeno-it-analysis",
    name: "Analiza procesów i wymagań bankowych",
    role: "Analityk IT",
    company: "Vodeno",
    period: "Październik 2023 – 2024",
    technologies: ["Jira", "Confluence", "Google Workspace", "Document360"],
    shortResult: "Usystematyzowanie zbierania wymagań i raportowania",
    summary: "Uporządkowałem proces zbierania wymagań dla projektów BaaS, tworząc spójną dokumentację w Confluence i usprawniając komunikację między zespołami biznesowymi a developerskimi. Efektem była lepsza widoczność postępów prac i solidna podstawa do awansu na Implementation Engineer.",
    startDate: 202310,
    highlights: [
      "Ustandaryzowany proces zbierania wymagań",
      "Kompletna dokumentacja BaaS w Confluence",
      "Awans na Implementation Engineer",
    ],
    star: {
      situation: "Zespoły projektowe w obszarze BaaS potrzebowały uporządkowanego procesu zbierania wymagań i raportowania postępów prac.",
      task: "Zapewnienie rzetelnych analiz procesów bankowych oraz przejrzystej dokumentacji wymagań dla zespołów i interesariuszy.",
      action: "Zbierałem wymagania od interesariuszy, tworzyłem szczegółowe raporty i analizy, prowadziłem spotkania statusowe oraz dokumentowałem procesy w Confluence. Pracowałem w metodyce zwinnej Scrumban.",
      result: "Usystematyzowanie procesu zbierania wymagań i raportowania, co przełożyło się na lepszą komunikację w zespołach projektowych i awans na stanowisko Implementation Engineer.",
    },
    details: {
      challenge: "Procesy bankowe są złożone i mocno regulowane, a wymagania pochodziły od wielu interesariuszy jednocześnie. Wyzwaniem było uporządkowanie tej wiedzy w spójnej dokumentacji.",
      approach: [
        "Standaryzacja szablonów dokumentacji wymagań w Confluence",
        "Regularne spotkania statusowe z jasną agendą i action items",
        "Ścisła współpraca z zespołami developerskimi i biznesowymi",
        "Praca w metodyce Scrumban z priorytetyzacją zadań analitycznych",
      ],
      keyAchievements: [
        "Uporządkowanie procesu zbierania wymagań dla projektów BaaS",
        "Stworzenie szczegółowych raportów i analiz procesów bankowych",
        "Efektywna komunikacja z zespołem i interesariuszami",
        "Awans na stanowisko Implementation Engineer",
      ],
      lessonsLearned: [
        "Dobra dokumentacja wymagań oszczędza czas całego zespołu",
        "Regularna komunikacja z interesariuszami zapobiega nieporozumieniom",
        "Znajomość procesów bankowych jest fundamentem pracy w fintech",
      ],
    },
  },
  {
    id: "vodeno-baas-clients",
    name: "Wdrożenia dla klientów BaaS",
    role: "Implementation Engineer",
    company: "Vodeno",
    period: "2024 – 2025",
    technologies: ["Google Workspace", "Confluence", "Jira", "Developerhub", "Document360"],
    shortResult: "Zwiększenie zakresu odpowiedzialności do PM Support",
    summary: "Koordynowałem wdrożenia rozwiązań Banking-as-a-Service dla klientów takich jak Aion, Credex i InPost, prowadząc spotkania statusowe, przygotowując materiały dla zarządu i współpracując z audytorami KPMG. Wyróżnienie się w tej roli przełożyło się na awans do PM Support i pracę przy strategicznych inicjatywach.",
    startDate: 202401,
    highlights: [
      "Awans do PM Support w pierwszym roku",
      "Pomyślnie przeprowadzone audyty KPMG",
      "Prezentacje dla komitetu sterującego",
    ],
    star: {
      situation: "Współpraca z klientami chcącymi świadczyć usługi bankowe (Aion, Credex, InPost) oraz zewnętrznymi audytorami (KPMG) wymagała kompleksowego podejścia do wdrożeń w obszarze Banking-as-a-Service.",
      task: "Zapewnienie wsparcia projektowego na najwyższym poziomie, przygotowywanie dokumentacji i raportów dla interesariuszy, skuteczna komunikacja między zespołami.",
      action: "Prowadziłem spotkania statusowe z klientami i zespołami wewnętrznymi. Przygotowywałem prezentacje dla zarządu podczas spotkań komitetu sterującego. Zbierałem wymagania i tworzyłem szczegółowe analizy. Wykorzystywałem narzędzia AI do optymalizacji codziennych zadań i zwiększenia produktywności.",
      result: "Zwiększenie zakresu odpowiedzialności z Account Managera do PM Support. Praca bezpośrednio z Project Management Lead oraz Head of Delivery przy strategicznych projektach w organizacji.",
    },
    details: {
      challenge: "Projekty w obszarze BaaS charakteryzują się wysoką złożonością regulacyjną i techniczną. Współpraca z wieloma interesariuszami (klienci, audytorzy, zespoły wewnętrzne) wymagała precyzyjnej koordynacji i komunikacji. Dodatkowo, projekty obejmowały zarówno aspekty biznesowe jak i regulacyjne (programy naprawcze).",
      approach: [
        "Wdrożenie ustrukturyzowanego podejścia do spotkań statusowych z jasno zdefiniowaną agendą i action items",
        "Stworzenie szablonów dokumentacji projektowej zapewniających spójność przekazu",
        "Wykorzystanie metodyki Scrumban do elastycznego zarządzania zadaniami",
        "Implementacja narzędzi AI do automatyzacji powtarzalnych zadań i generowania raportów",
        "Budowanie relacji z klientami poprzez proaktywną komunikację i transparentność",
      ],
      keyAchievements: [
        "Awans z Account Managera do PM Support w ciągu pierwszego roku",
        "Bezpośrednia współpraca z kierownictwem przy strategicznych inicjatywach",
        "Pomyślna obsługa audytów zewnętrznych (KPMG)",
        "Przygotowanie prezentacji dla komitetu sterującego akceptowanych przez zarząd",
        "Zbudowanie efektywnych procesów dokumentacyjnych dla zespołu",
      ],
      lessonsLearned: [
        "W projektach BaaS kluczowa jest znajomość kontekstu regulacyjnego i biznesowego",
        "Proaktywna komunikacja z interesariuszami zapobiega eskalacji problemów",
        "Automatyzacja rutynowych zadań pozwala skupić się na działaniach o wysokiej wartości",
        "Elastyczność w pełnieniu różnych ról (PM, BA, AM) jest ceniona w dynamicznym środowisku",
      ],
    },
  },
  {
    id: "vodeno-pm-projects",
    name: "Krótkoterminowe projekty PM",
    role: "Project Manager",
    company: "Vodeno",
    period: "2024",
    technologies: ["Jira", "Confluence", "Google Workspace", "Budżetowanie"],
    shortResult: "Poprowadzenie z sukcesem dwóch projektów w roli PM",
    summary: "Samodzielnie poprowadziłem dwa krótkoterminowe projekty od inicjacji do zamknięcia, zarządzając zakresem, harmonogramem i budżetem. Oba projekty zakończyły się terminowo i z pozytywnym feedbackiem interesariuszy.",
    startDate: 202406,
    highlights: [
      "2 projekty dostarczone w terminie",
      "Budżet utrzymany w założonych ramach",
      "Pozytywny feedback interesariuszy",
    ],
    star: {
      situation: "Organizacja potrzebowała wsparcia w zarządzaniu krótkoterminowymi projektami pobocznymi, które wymagały dedykowanego lidera projektu.",
      task: "Przejąć pełną odpowiedzialność za prowadzenie projektów od początku do końca, zapewniając terminową realizację w ramach budżetu.",
      action: "Zarządzałem przestrzeniami dyskowymi projektów, tworzyłem raporty budżetowe, koordynowałem pracę zespołu, prowadziłem spotkania projektowe.",
      result: "Poprowadzenie z sukcesem dwóch krótkoterminowych projektów w roli PM, dostarczając rezultaty zgodnie z oczekiwaniami interesariuszy.",
    },
    details: {
      challenge: "Krótkoterminowe projekty wymagają szybkiego startu i efektywnego wykorzystania ograniczonych zasobów czasowych. Wyzwaniem było równoczesne zarządzanie własnymi zadaniami PM Support i prowadzenie dedykowanych projektów.",
      approach: [
        "Szybka analiza zakresu i określenie kluczowych kamieni milowych",
        "Ustanowienie jasnych kanałów komunikacji z zespołem projektowym",
        "Regularne monitorowanie postępów względem harmonogramu i budżetu",
        "Proaktywne zarządzanie ryzykiem i eskalacja potencjalnych problemów",
      ],
      keyAchievements: [
        "Terminowa realizacja obu projektów",
        "Utrzymanie budżetu w założonych ramach",
        "Pozytywny feedback od interesariuszy",
        "Rozwój kompetencji w samodzielnym zarządzaniu projektami",
      ],
      lessonsLearned: [
        "Jasne określenie zakresu na początku projektu jest kluczowe dla sukcesu",
        "Regularne raportowanie buduje zaufanie interesariuszy",
        "Elastyczność w podejściu pozwala reagować na zmiany",
      ],
    },
  },
  {
    id: "targetpro-zywiec",
    name: "Grupa Żywiec",
    role: "Sales Analyst",
    company: "TargetPro",
    period: "Wrzesień 2022 – Lipiec 2023",
    technologies: ["Excel", "VBA", "Power Query", "Power Automate", "SQL", "Python"],
    shortResult: "Skrócenie czasu przygotowywania raportów o 90%",
    summary: "Zaprojektowałem i wdrożyłem automatyzację raportowania sprzedaży dla Grupy Żywiec wykorzystując VBA, Power Query, Power Automate i SQL. Efektem było 90% skrócenie czasu przygotowywania raportów i eliminacja błędów manualnych.",
    startDate: 202209,
    highlights: [
      "90% krótszy czas przygotowania raportów",
      "Eliminacja błędów manualnych",
      "Raporty ad hoc w kilka minut",
    ],
    star: {
      situation: "Proces przygotowywania raportów sprzedażowych dla Grupy Żywiec był czasochłonny i nieefektywny. Manualne przetwarzanie danych zajmowało znaczną część czasu pracy.",
      task: "Zoptymalizować i zautomatyzować proces raportowania, zmniejszając czas potrzebny na przygotowanie danych i eliminując błędy wynikające z ręcznego przetwarzania.",
      action: "Stworzyłem automatyzacje w VBA i Power Query do przetwarzania danych. Zintegrowałem Power Automate do automatycznego generowania i dystrybucji raportów. Zoptymalizowałem zapytania SQL i wdrożyłem podstawowe skrypty w Pythonie.",
      result: "Skrócenie czasu przygotowywania raportów o 90%. Eliminacja błędów manualnych. Rozwój zawodowy i zdobycie certyfikatów ECBA i PSM.",
    },
    details: {
      challenge: "Codzienne i tygodniowe raporty sprzedażowe wymagały ręcznego pobierania danych z różnych źródeł, przetwarzania w Excelu i dystrybucji do menadżerów. Proces był podatny na błędy i zajmował kilka godzin dziennie, ograniczając czas na analizy o wyższej wartości.",
      approach: [
        "Analiza istniejącego procesu i identyfikacja wąskich gardeł",
        "Projektowanie automatyzacji krok po kroku, zaczynając od najbardziej czasochłonnych zadań",
        "Tworzenie makr VBA do automatycznego przetwarzania i formatowania danych",
        "Implementacja Power Query do pobierania i transformacji danych z różnych źródeł",
        "Wykorzystanie Power Automate do automatycznej dystrybucji raportów",
        "Optymalizacja zapytań SQL dla szybszego pobierania danych z bazy",
      ],
      keyAchievements: [
        "90% redukcja czasu przygotowywania raportów",
        "Eliminacja błędów wynikających z manualnego przetwarzania",
        "Standaryzacja formatu raportów dla wszystkich regionów",
        "Możliwość generowania raportów ad hoc w ciągu minut",
        "Zdobycie certyfikatów ECBA i PSM I podczas zatrudnienia",
        "Opanowanie podstaw SQL i Pythona",
      ],
      lessonsLearned: [
        "Automatyzacja powtarzalnych zadań drastycznie zwiększa produktywność",
        "Inwestycja w naukę narzędzi (VBA, SQL, Python) zwraca się wielokrotnie",
        "Standaryzacja procesów ułatwia automatyzację i skalowanie",
        "Dokumentacja automatyzacji jest kluczowa dla ich utrzymania",
      ],
    },
  },
  {
    id: "targetpro-unilever",
    name: "Grupa Unilever",
    role: "Sales Analyst",
    company: "TargetPro",
    period: "Wrzesień 2022 – Lipiec 2023",
    technologies: ["Excel", "Power Query", "Power Automate", "SQL"],
    shortResult: "Automatyzacja raportowania sprzedaży i wsparcie zespołu handlowego",
    summary: "Zautomatyzowałem cykliczne raportowanie sprzedaży dla Grupy Unilever oraz zapewniłem wsparcie techniczne zespołu handlowego. Dzięki usprawnionym procesom ETL i Power Query raporty były terminowe i spójne.",
    startDate: 202209,
    highlights: [
      "Automatyzacja cyklicznego raportowania",
      "Terminowe dostawy raportów",
      "Spójne dane dzięki procesom ETL",
    ],
    star: {
      situation: "Obsługa raportowania sprzedaży dla Grupy Unilever wymagała regularnego przygotowywania zestawień dla zespołów handlowych oraz raportów ad hoc na życzenie klienta.",
      task: "Zapewnienie terminowych i bezbłędnych raportów sprzedażowych oraz wsparcie techniczne przedstawicieli handlowych obsługujących klienta.",
      action: "Automatyzowałem raporty za pomocą Power Query i Power Automate, administrowałem bazą danych oraz realizowałem zadania ETL. Przygotowywałem raporty ad hoc na podstawie zebranych wymagań.",
      result: "Zautomatyzowane, terminowe raportowanie sprzedaży dla Grupy Unilever oraz sprawne wsparcie techniczne zespołu handlowego.",
    },
    details: {
      challenge: "Raportowanie dla dużego klienta FMCG wymagało pracy z dużymi wolumenami danych z różnych źródeł oraz szybkiego reagowania na zapytania ad hoc.",
      approach: [
        "Automatyzacja cyklicznych raportów w Power Query i Power Automate",
        "Administracja bazą danych i optymalizacja zapytań SQL",
        "Realizacja zadań ETL zapewniających spójność danych",
        "Zbieranie wymagań i szybkie przygotowywanie raportów ad hoc",
      ],
      keyAchievements: [
        "Automatyzacja cyklicznego raportowania sprzedaży",
        "Terminowa dostawa raportów dla Grupy Unilever",
        "Sprawne wsparcie techniczne przedstawicieli handlowych",
        "Spójność danych dzięki usprawnionym procesom ETL",
      ],
      lessonsLearned: [
        "Automatyzacja cyklicznych raportów uwalnia czas na analizę ad hoc",
        "Bliska współpraca z zespołem handlowym poprawia jakość raportów",
        "Dobre procesy ETL to fundament wiarygodnych danych",
      ],
    },
  },
  {
    id: "trading-risk-management",
    name: "Rozwój kompetencji tradingowych",
    role: "Trader / Spekulant",
    company: "Samozatrudnienie",
    period: "Maj 2021 – Wrzesień 2022",
    technologies: ["Analiza techniczna", "TradingView", "De-Fi", "Blockchain", "Zarządzanie ryzykiem"],
    shortResult: "Rozwój zdolności analitycznych i zarządzania ryzykiem",
    summary: "Przez ponad rok aktywnie inwestowałem na rynkach finansowych, w tym kryptowalutowych, rozwijając umiejętności analityczne, zarządzania ryzykiem i podejmowania decyzji pod presją. Doświadczenie to wzmocniło moją odporność emocjonalną i dyscyplinę.",
    startDate: 202105,
    highlights: [
      "Analiza techniczna i fundamentalna",
      "Decyzje pod presją czasu",
      "Świadome zarządzanie ryzykiem",
    ],
    star: {
      situation: "Potrzeba rozwoju umiejętności analitycznych i decyzyjnych w środowisku o wysokim ryzyku finansowym. Dynamiczny rynek kryptowalut wymagał ciągłego uczenia się i adaptacji.",
      task: "Zbudować systematyczne podejście do tradingu i zarządzania kapitałem, rozwijając kompetencje analityczne i emocjonalne.",
      action: "Stosowałem analizę fundamentalną, techniczną (wsparcia i opory, linie trendu, formacje, średnie kroczące), on-chain oraz sentymentu. Zarządzałem ryzykiem i kapitałem. Korzystałem z możliwości środowiska De-Fi.",
      result: "Rozwój w dziedzinie zarządzania ryzykiem, samodyscypliny, zdolności analitycznych, decyzyjności, kontrolowania emocji i stresu.",
    },
    details: {
      challenge: "Rynki finansowe, szczególnie kryptowalutowe, charakteryzują się wysoką zmiennością i nieprzewidywalnością. Sukces wymaga nie tylko wiedzy technicznej, ale również silnej dyscypliny emocjonalnej i zarządzania ryzykiem.",
      approach: [
        "Systematyczne studiowanie analizy technicznej i fundamentalnej",
        "Tworzenie i testowanie strategii tradingowych",
        "Ścisłe stosowanie zasad zarządzania ryzykiem (stop-lossy, position sizing)",
        "Prowadzenie dziennika transakcji i analiza błędów",
        "Eksploracja ekosystemu De-Fi i nowych instrumentów finansowych",
        "Ciągłe monitorowanie rynku i adaptacja do zmieniających się warunków",
      ],
      keyAchievements: [
        "Opanowanie analizy technicznej i fundamentalnej",
        "Rozwój zdolności podejmowania decyzji pod presją",
        "Zbudowanie odporności emocjonalnej w stresujących sytuacjach",
        "Zrozumienie mechanizmów rynków finansowych i De-Fi",
        "Praktyczne zastosowanie wiedzy ekonomicznej",
      ],
      lessonsLearned: [
        "Zarządzanie ryzykiem jest ważniejsze niż maksymalizacja zysków",
        "Emocje są największym wrogiem racjonalnych decyzji finansowych",
        "Samodyscyplina i konsekwencja są kluczowe dla długoterminowego sukcesu",
        "Ciągłe uczenie się i adaptacja są niezbędne w dynamicznym środowisku",
        "Dokumentowanie decyzji i ich analiza pozwala unikać powtarzania błędów",
      ],
    },
  },
  {
    id: "gabi-remote-training",
    name: "Reorganizacja systemu szkoleniowego",
    role: "Quality Assurance Analyst",
    company: "Gabi Personal Insurance Agency",
    period: "2020 – 2021",
    technologies: ["Systemy szkoleniowe", "Dokumentacja", "Audyt", "E-learning"],
    shortResult: "Transformacja szkoleń na model 100% zdalny",
    summary: "W czasie pandemii przeprowadziłem transformację procesów szkoleniowych z modelu stacjonarnego na w pełni zdalny. Opracowałem nowe procedury, dostosowałem materiały do e-learningu i wdrożyłem zdalną certyfikację bez utraty jakości onboardingu.",
    startDate: 202001,
    highlights: [
      "Onboarding bez przerw mimo pandemii",
      "Biblioteka materiałów e-learningowych",
      "Wdrożona certyfikacja zdalna",
    ],
    star: {
      situation: "Pandemia COVID-19 wymagała natychmiastowej transformacji procesów szkoleniowych z modelu stacjonarnego na zdalny. Firma musiała utrzymać jakość onboardingu mimo ograniczeń.",
      task: "Zreorganizować podejście szkoleniowe z modelu stacjonarnego na w pełni zdalny, zachowując lub podnosząc standardy jakości.",
      action: "Opracowałem nowe procedury szkoleniowe dostosowane do formatu online. Dostosowałem materiały do zdalnej nauki. Wdrożyłem narzędzia do zdalnej certyfikacji i monitoringu postępów.",
      result: "Pomyślna reorganizacja podejścia szkoleniowego na 100% zdalnie bez utraty jakości. Utrzymanie efektywności onboardingu.",
    },
    details: {
      challenge: "Nagłe przejście na pracę zdalną wymagało błyskawicznej adaptacji procesów szkoleniowych. Wyzwaniem było zachowanie interaktywności szkoleń, efektywne przekazywanie wiedzy oraz zapewnienie jakości certyfikacji w formacie online.",
      approach: [
        "Szybka analiza możliwości technologicznych do szkoleń zdalnych",
        "Adaptacja materiałów szkoleniowych do formatu e-learningowego",
        "Wdrożenie narzędzi do wideokonferencji i współpracy online",
        "Przeprojektowanie procesu certyfikacji na format zdalny",
        "Ustanowienie regularnych sesji Q&A dla nowych pracowników",
        "Monitorowanie i iteracyjne ulepszanie procesu na podstawie feedbacku",
      ],
      keyAchievements: [
        "Bezprzerwowa kontynuacja onboardingu mimo pandemii",
        "Utrzymanie jakości szkoleń na poziomie stacjonarnym",
        "Stworzenie biblioteki materiałów e-learningowych",
        "Wdrożenie efektywnego systemu certyfikacji zdalnej",
        "Pozytywny feedback od nowych pracowników",
      ],
      lessonsLearned: [
        "Elastyczność i szybka adaptacja są kluczowe w kryzysie",
        "Szkolenia online mogą być równie efektywne jak stacjonarne przy odpowiednim projektowaniu",
        "Regularna komunikacja i wsparcie są szczególnie ważne w środowisku zdalnym",
        "Dokumentacja procesów ułatwia ich skalowanie i przekazywanie",
      ],
    },
  },
  {
    id: "gabi-team-scaling",
    name: "Skalowanie zespołu operacyjnego",
    role: "QA Analyst / Trainer",
    company: "Gabi Personal Insurance Agency",
    period: "2019 – 2020",
    technologies: ["Dokumentacja", "Szkolenia", "Certyfikacja", "Audyt", "Team Management"],
    shortResult: "Rozbudowa zespołu z 20 do 200 pracowników",
    summary: "Wsparłem skalowanie polskiego zespołu operacyjnego startupu insurtech z 20 do 200 pracowników, budując kompleksowy proces szkoleniowy i certyfikacyjny. Przeprowadziłem około 100 szkoleń wdrożeniowych i zapewniłem spójność jakościową.",
    startDate: 201901,
    highlights: [
      "~100 przeprowadzonych szkoleń",
      "Zespół rozbudowany z 20 do 200 osób",
      "Zbudowany zespół trenerów wewnętrznych",
    ],
    star: {
      situation: "Dynamiczny rozwój startupu z Doliny Krzemowej wymagał szybkiego skalowania zespołu operacyjnego w Polsce. Firma rosła wykładniczo, potrzebując efektywnego procesu onboardingu.",
      task: "Zbudować kompleksowy proces szkoleniowy i certyfikacyjny zdolny do obsługi szybko rosnącej liczby nowych pracowników.",
      action: "Stworzyłem wewnętrzny proces certyfikacji, instrukcje, procedury i zasady. Przeprowadziłem około 100 szkoleń wdrożeniowych. Zarządzałem nowymi zespołami podczas on-boardingu. Prowadziłem audyty jakości pracy.",
      result: "Udział w rozwijaniu polskiego zespołu Gabi Polska z 20 do 200 pracowników. Stworzenie skalowalnego systemu szkoleniowego.",
    },
    details: {
      challenge: "Dziesięciokrotny wzrost zespołu w krótkim czasie wymagał procesu szkoleniowego, który mógłby być skalowany bez utraty jakości. Każdy nowy pracownik musiał osiągnąć ten sam poziom kompetencji, niezależnie od tempa zatrudniania.",
      approach: [
        "Projektowanie modułowego programu szkoleniowego łatwego do skalowania",
        "Tworzenie szczegółowej dokumentacji procesów i procedur",
        "Ustanowienie systemu certyfikacji weryfikującego kompetencje",
        "Szkolenie asystentów trenerów dla zwiększenia przepustowości",
        "Implementacja systemu audytów jakości dla ciągłego monitoringu",
        "Zbieranie feedbacku i ciągłe ulepszanie procesu",
      ],
      keyAchievements: [
        "Przeprowadzenie około 100 szkoleń wdrożeniowych",
        "Rozbudowa zespołu z 20 do 200 pracowników",
        "Stworzenie kompletnej dokumentacji szkoleniowej i certyfikacyjnej",
        "Utrzymanie wysokiej jakości pracy mimo szybkiego wzrostu",
        "Zbudowanie zespołu trenerów wewnętrznych",
      ],
      lessonsLearned: [
        "Skalowalność procesu wymaga standaryzacji i dokumentacji",
        "Inwestycja w szkolenie trenerów multiplikuje możliwości",
        "System certyfikacji zapewnia spójność kompetencji",
        "Regularne audyty pozwalają wcześnie wykrywać problemy jakościowe",
      ],
    },
  },
  {
    id: "gabi-poland-launch",
    name: "Uruchomienie oddziału Gabi Polska",
    role: "Analityk biznesowo-systemowy / Team Leader",
    company: "Gabi Personal Insurance Agency",
    period: "2018",
    technologies: ["Dokumentacja", "Systemy ubezpieczeniowe USA", "Szkolenia", "Analiza biznesowa"],
    shortResult: "Przeszkolenie pierwszych 20 pracowników",
    summary: "Jako pierwszy analityk w Polsce przygotowałem i wdrożyłem program szkoleniowy dla pierwszych 20 pracowników, budując od podstaw proces onboardingu w nowym oddziale startupu z Doliny Krzemowej.",
    startDate: 201801,
    highlights: [
      "Uruchomienie oddziału Gabi Polska",
      "20 przeszkolonych pracowników",
      "Efektywna współpraca transatlantycka",
    ],
    star: {
      situation: "Startup technologiczny z Doliny Krzemowej (insurtech) otwierał oddział w Polsce. Potrzebował zbudować zespół od podstaw i przeszkolić pracowników w specyfice amerykańskiego rynku ubezpieczeń.",
      task: "Przygotować i przeprowadzić program szkoleniowy dla pierwszych pracowników polskiego oddziału, pełniąc jednocześnie wiele ról operacyjnych.",
      action: "Dołączyłem do startupu jako jeden z pierwszych pracowników w Polsce. Przygotowałem program szkoleniowy obejmujący specyfikę amerykańskich ubezpieczeń. Przeszkoliłem pierwszych 20 pracowników. Pełniłem hybrydową rolę: analityk biznesowo-systemowy, team leader, product manager, tester, operation specialist.",
      result: "Pomyślne uruchomienie oddziału Gabi Polska z przeszkolonym zespołem 20 pracowników. Położenie fundamentów pod dalszy rozwój operacji.",
    },
    details: {
      challenge: "Uruchomienie operacji w nowym kraju wymagało adaptacji amerykańskiego modelu biznesowego do polskich realiów. Pracownicy musieli zrozumieć specyfikę rynku ubezpieczeń USA, jednocześnie budując procesy operacyjne od zera.",
      approach: [
        "Dogłębne poznanie produktu i procesów z centrali w USA",
        "Projektowanie programu szkoleniowego dostosowanego do polskiego kontekstu",
        "Tłumaczenie i adaptacja materiałów szkoleniowych",
        "Budowanie procesów operacyjnych równolegle ze szkoleniami",
        "Elastyczne pełnienie różnych ról w zależności od potrzeb startupu",
        "Ścisła współpraca z zespołem w USA",
      ],
      keyAchievements: [
        "Pomyślne uruchomienie operacji Gabi Polska",
        "Przeszkolenie i certyfikacja pierwszych 20 pracowników",
        "Stworzenie fundamentów procesu szkoleniowego",
        "Zbudowanie pierwszej wersji dokumentacji operacyjnej",
        "Nawiązanie efektywnej współpracy transatlantyckiej",
      ],
      lessonsLearned: [
        "Startupy wymagają elastyczności i gotowości do pełnienia wielu ról",
        "Budowanie od zera daje unikalną perspektywę na całość operacji",
        "Współpraca międzykulturowa wymaga jasnej komunikacji",
        "Dokumentacja procesów od początku ułatwia skalowanie",
      ],
    },
  },
];

export const getProjectById = (id: string): ProjectDetail | undefined => {
  return projects.find(project => project.id === id);
};

export const getProjectsByCompany = (company: string): ProjectDetail[] => {
  return projects.filter(project => project.company === company);
};
