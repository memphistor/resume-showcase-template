import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ExternalLink,
  FolderKanban,
  Heart,
  GraduationCap,
  FolderOpen,
  CheckCircle,
  Calendar,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import ProjectCTA from "@/components/ProjectCTA";
import { Helmet } from "react-helmet-async";
import {
  getPortfolioItemById,
  categoryLabels,
  PortfolioCategory,
} from "@/data/portfolio";

const SITE_URL = "https://resume-showcase-template.lovable.app";

const categoryIcons: Record<PortfolioCategory, typeof FolderKanban> = {
  projekt: FolderKanban,
  hobby: Heart,
  kurs: GraduationCap,
  "zasób": FolderOpen,
};

const PortfolioDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const item = id ? getPortfolioItemById(id) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!item) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Nie znaleziono pozycji</h1>
          <p className="text-muted-foreground mb-8">
            Ta pozycja portfolio nie istnieje lub została przeniesiona.
          </p>
          <Button onClick={() => navigate("/portfolio")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Wróć do portfolio
          </Button>
        </div>
      </div>
    );
  }

  const Icon = categoryIcons[item.category];
  const allLinks = [
    ...(item.link ? [{ label: item.linkLabel ?? "Zobacz więcej", url: item.link }] : []),
    ...(item.links ?? []),
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{`${item.title} | Portfolio — Filip Pira`}</title>
        <meta name="description" content={item.description.slice(0, 155)} />
        <link rel="canonical" href={`${SITE_URL}/portfolio/${item.id}`} />
        <meta property="og:url" content={`${SITE_URL}/portfolio/${item.id}`} />
        <meta property="og:title" content={`${item.title} | Portfolio — Filip Pira`} />
        <meta property="og:description" content={item.description.slice(0, 155)} />
      </Helmet>
      <Navigation />

      <div className="pt-20 md:pt-24">
        <nav aria-label="Ścieżka nawigacji" className="max-w-5xl mx-auto px-6 py-4">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <li>
              <Link to="/" className="hover:text-accent transition-colors inline-flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" />
                Strona główna
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/portfolio" className="hover:text-accent transition-colors">
                Portfolio
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-foreground">{item.title}</li>
          </ol>
        </nav>
      </div>

      <article className="px-6 pb-16">
        <div className="max-w-5xl mx-auto">
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <Icon className="w-6 h-6 text-accent" />
              </div>
              <Badge className="bg-accent/15 text-accent hover:bg-accent/20 border-transparent">
                {categoryLabels[item.category]}
              </Badge>
              {item.status && <Badge variant="secondary">{item.status}</Badge>}
            </div>

            <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
              {item.title}
            </h1>

            {item.period && (
              <p className="inline-flex items-center gap-2 text-muted-foreground text-sm mb-4">
                <Calendar className="w-4 h-4" />
                {item.period}
              </p>
            )}

            <p className="text-lg text-muted-foreground max-w-3xl">{item.description}</p>

            <div className="flex flex-wrap gap-1.5 mt-5">
              {item.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </motion.header>

          {item.cover && (
            <motion.figure
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-12 rounded-2xl overflow-hidden border border-border"
            >
              <img
                src={item.cover.src}
                alt={item.cover.alt}
                width={1024}
                height={576}
                className="w-full h-64 md:h-96 object-cover"
              />
            </motion.figure>
          )}

          {item.longDescription && item.longDescription.length > 0 && (
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Opis</h2>
              <div className="space-y-4">
                {item.longDescription.map((paragraph, i) => (
                  <p key={i} className="text-muted-foreground leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          )}

          {item.highlights && item.highlights.length > 0 && (
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Kluczowe elementy</h2>
              <ul className="space-y-3">
                {item.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{h}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Galeria</h2>
            {item.gallery && item.gallery.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-5">
                {item.gallery.map((img) => (
                  <figure
                    key={img.src}
                    className="bg-card border border-border rounded-2xl overflow-hidden"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="w-full h-56 object-cover"
                    />
                    {img.caption && (
                      <figcaption className="p-4 text-sm text-muted-foreground">
                        {img.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            ) : (
              <div className="border border-dashed border-border rounded-2xl p-8 text-center">
                <p className="text-muted-foreground text-sm">
                  Galeria w przygotowaniu — zrzuty ekranu i zdjęcia zostaną dodane wkrótce.
                </p>
              </div>
            )}
          </section>

          {allLinks.length > 0 && (
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Linki zewnętrzne</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {allLinks.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 bg-card border border-border rounded-xl px-5 py-4 hover:border-accent/50 transition-colors"
                  >
                    <span className="text-foreground font-medium">{l.label}</span>
                    <ExternalLink className="w-4 h-4 text-accent flex-shrink-0" />
                  </a>
                ))}
              </div>
            </section>
          )}

          <Button variant="outline" onClick={() => navigate("/portfolio")} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Wróć do portfolio
          </Button>
        </div>
      </article>

      <ProjectCTA />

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

export default PortfolioDetail;
