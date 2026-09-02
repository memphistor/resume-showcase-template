import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink, FolderKanban, Heart, GraduationCap, FolderOpen, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { portfolioItems, categoryLabels, PortfolioCategory } from "@/data/portfolio";
import Navigation from "@/components/Navigation";
import { Helmet } from "react-helmet-async";
import ProjectCTA from "@/components/ProjectCTA";

const ALL = "all";

const categoryIcons: Record<PortfolioCategory, typeof FolderKanban> = {
  projekt: FolderKanban,
  hobby: Heart,
  kurs: GraduationCap,
  "zasób": FolderOpen,
};

const Portfolio = () => {
  const [category, setCategory] = useState<string>(ALL);
  const [tag, setTag] = useState<string>(ALL);

  const tags = useMemo(
    () => Array.from(new Set(portfolioItems.flatMap((i) => i.tags))).sort(),
    []
  );

  const filtered = useMemo(
    () =>
      portfolioItems.filter(
        (i) =>
          (category === ALL || i.category === category) &&
          (tag === ALL || i.tags.includes(tag))
      ),
    [category, tag]
  );

  const grouped = useMemo(() => {
    const map = new Map<PortfolioCategory, typeof filtered>();
    filtered.forEach((item) => {
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  const hasFilters = category !== ALL || tag !== ALL;

  const resetFilters = () => {
    setCategory(ALL);
    setTag(ALL);
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Portfolio indywidualne — Filip Pira</title>
        <meta
          name="description"
          content="Indywidualne projekty, zasoby i hobby Filipa Piry — własna Jira, analiza danych, sim racing i ukończone kursy."
        />
        <link rel="canonical" href="https://resume-showcase-template.lovable.app/portfolio" />
        <meta property="og:url" content="https://resume-showcase-template.lovable.app/portfolio" />
        <meta property="og:title" content="Portfolio indywidualne — Filip Pira" />
      </Helmet>
      <Navigation />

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
            <li className="text-foreground">Portfolio</li>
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
              Portfolio indywidualne
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Projekty własne i rozwój
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Indywidualne projekty, zasoby, postępy w hobby i ukończone kursy.
              Filtruj po kategorii lub tagu.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="px-6">
        <div className="max-w-6xl mx-auto bg-card border border-border rounded-2xl p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
                Kategoria
              </label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger aria-label="Filtruj po kategorii">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL}>Wszystkie kategorie</SelectItem>
                  {(Object.keys(categoryLabels) as PortfolioCategory[]).map((c) => (
                    <SelectItem key={c} value={c}>
                      {categoryLabels[c]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
                Tag
              </label>
              <Select value={tag} onValueChange={setTag}>
                <SelectTrigger aria-label="Filtruj po tagu">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL}>Wszystkie tagi</SelectItem>
                  {tags.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 mt-4 pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Znaleziono <span className="text-foreground font-medium">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "pozycję" : "pozycji"}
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

      {/* Items grid */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-16 border border-dashed border-border rounded-2xl">
              <p className="text-muted-foreground mb-4">
                Brak pozycji spełniających wybrane kryteria.
              </p>
              <Button variant="outline" onClick={resetFilters}>
                Wyczyść filtry
              </Button>
            </div>
          ) : (
            <div className="space-y-14">
              {grouped.map(([cat, items]) => {
                const Icon = categoryIcons[cat];
                return (
                  <div key={cat}>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-accent" />
                      </div>
                      <h2 className="text-2xl font-bold text-foreground">{categoryLabels[cat]}</h2>
                      <span className="text-sm text-muted-foreground">({items.length})</span>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      {items.map((item, index) => (
                        <motion.div
                          key={item.id}
                          layout
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
                          className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-accent/50 transition-all duration-300 h-full flex flex-col"
                        >
                          {item.cover && (
                            <div className="relative h-44 overflow-hidden">
                              <img
                                src={item.cover.src}
                                alt={item.cover.alt}
                                loading="lazy"
                                width={1024}
                                height={576}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                            </div>
                          )}
                          <div className="p-6 flex flex-col flex-grow">
                          <div className="flex items-start justify-between mb-3">
                            <h3 className="text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
                              {item.title}
                            </h3>
                            {item.status && (
                              <Badge variant="secondary" className="text-xs flex-shrink-0 ml-3">
                                {item.status}
                              </Badge>
                            )}
                          </div>

                          <div className="flex flex-wrap gap-1.5 mb-3">
                            <Badge className="bg-accent/15 text-accent hover:bg-accent/20 border-transparent text-xs">
                              {categoryLabels[item.category]}
                            </Badge>
                            {item.tags.map((t) => (
                              <Badge key={t} variant="secondary" className="text-xs">
                                {t}
                              </Badge>
                            ))}
                          </div>

                          <p className="text-muted-foreground text-sm mb-5 flex-grow">
                            {item.description}
                          </p>

                          <div className="flex flex-wrap items-center gap-4">
                            <Link
                              to={`/portfolio/${item.id}`}
                              className="inline-flex items-center gap-2 text-accent font-medium text-sm hover:gap-3 transition-all"
                            >
                              <span>Szczegóły</span>
                              <ArrowRight className="w-4 h-4" />
                            </Link>
                            {item.link && (
                              <a
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-muted-foreground font-medium text-sm hover:text-accent transition-colors"
                              >
                                <span>{item.linkLabel ?? "Link zewnętrzny"}</span>
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                );
              })}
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

export default Portfolio;
