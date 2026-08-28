# Audyt strony CV — co jeszcze poprawić

Przetestowałem stronę w przeglądarce (desktop 1280 i mobile 390), przejrzałem konsolę, kod sekcji, podstrony projektów oraz metadane SEO. Strona działa poprawnie, wszystkie linki case study prowadzą do istniejących podstron, filtry i sortowanie działają. Poniżej realne braki, uszeregowane wg wpływu na rekrutera.

## 1. Brak zdjęcia profilowego (największy wpływ)

W sekcji Hero nadal jest szara ikona zastępcza zamiast Twojego zdjęcia. Dla rekrutera to pierwszy element strony. Potrzebuję pliku zdjęcia — wgraj go, a podepnę (okrągły kadr, wersja zoptymalizowana, alt „Filip Pira”).

## 2. Podstrony bez górnego menu

Strona „Moje projekty” i wszystkie podstrony case study nie mają paska nawigacji — jest tylko przełącznik motywu i przycisk powrotu. Rekruter, który wejdzie z Google prosto na case study, nie ma jak przejść do CV.
Poprawka: ten sam komponent nawigacji na wszystkich podstronach (linki wracają na stronę główną do właściwej sekcji), plus okruszki (Strona główna / Projekty / nazwa projektu).

## 3. SEO — adresy w metadanych są nieaktualne

Canonical, `og:url` i JSON-LD wskazują na `filip-pira.lovable.app`, co nie jest adresem tej strony. Obrazek podglądu (`og:image`) to domyślna grafika Lovable, więc link wysłany na LinkedIn/WhatsApp wygląda generycznie. Brakuje też `sitemap.xml`, a wszystkie podstrony dziedziczą jeden tytuł i opis.
Poprawka: ustawienie prawidłowego adresu (docelowo `www.filippira.pl`), dynamiczne tytuły i opisy dla `/projekty` i każdego case study, `sitemap.xml` z listą wszystkich podstron, JSON-LD dla projektów.

## 4. Ostrzeżenia w konsoli

Konsola zgłasza powtarzające się błędy React: „Function components cannot be given refs” (ContactSection, FooterSection). Nic się nie psuje wizualnie, ale animacje wejścia w tych sekcjach mogą nie odpalać poprawnie i zaśmieca to konsolę.
Poprawka: przeniesienie `ref` na element DOM wewnątrz komponentów.

## 5. Spójność treści i CTA

- Przycisk „Formularz kontaktowy” na podstronach projektu prowadzi do sekcji kontakt, w której nie ma formularza — są dane kontaktowe. Nazwę zmienić na „Przejdź do sekcji kontakt” albo dodać prosty formularz.
- W Hero opis nadal mówi o „klientach strategicznych w sektorze BaaS” — wcześniej prosiłeś o rezygnację z tego sformułowania w innej sekcji, warto ujednolicić.
- Sekcja Hero na dużych ekranach ma sporo pustej przestrzeni pod treścią — po dodaniu zdjęcia to się naturalnie zbalansuje.

## 6. Drobne UX

- Nawigacja nie podświetla aktywnej sekcji podczas przewijania (scroll spy) — łatwa poprawka, dużo daje przy długiej stronie.
- Brak pliku `sitemap.xml` i linku do niego w `robots.txt`.
- Karty firm w sekcji Doświadczenie są domyślnie zwinięte poza pierwszą — warto rozważyć rozwinięcie także TargetPro (aktualna, druga najważniejsza pozycja).

## Kolejność wdrożenia

1. Nawigacja na podstronach + okruszki
2. Poprawka ostrzeżeń React
3. SEO: canonical/og/sitemap/tytuły podstron
4. Scroll spy w menu + poprawki CTA i tekstów
5. Zdjęcie profilowe (po przesłaniu pliku)

## Szczegóły techniczne

- `Navigation` wyodrębniona tak, by działała poza `Index` (linki `#hash` → `navigate("/#sekcja")` gdy nie jesteśmy na stronie głównej).
- Meta tagi per-route przez `react-helmet-async` lub bezpośrednie ustawianie `document.title` / meta w `useEffect`.
- `public/sitemap.xml` generowany statycznie z listy w `src/data/projects.ts`.
- Refy: `useInView(ref)` podpięty pod `<section ref={ref}>` zamiast pod komponent.