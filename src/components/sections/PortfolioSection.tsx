import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, FolderKanban, Heart, GraduationCap, FolderOpen, LayoutGrid } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { portfolioItems, categoryLabels, PortfolioCategory } from "@/data/portfolio";

const categoryIcons: Record<PortfolioCategory, typeof FolderKanban> = {
  projekt: FolderKanban,
  hobby: Heart,
  kurs: GraduationCap,
  "zasób": FolderOpen,
};

const PortfolioSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="portfolio" className="py-32 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-block text-accent text-sm font-medium tracking-wider uppercase mb-4"
        >
          Portfolio indywidualne
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight"
        >
          Projekty własne i rozwój
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-muted-foreground mb-12 max-w-2xl"
        >
          Indywidualne projekty, zasoby i postępy w hobby — wszystko, co rozwijam
          poza ścieżką zawodową.
        </motion.p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, index) => {
            const Icon = categoryIcons[item.category];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.25 + index * 0.08 }}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-accent/50 hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                {item.cover ? (
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={item.cover.src}
                      alt={item.cover.alt}
                      loading="lazy"
                      width={1024}
                      height={576}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {item.status && (
                      <Badge variant="secondary" className="text-xs absolute top-3 right-3">
                        {item.status}
                      </Badge>
                    )}
                  </div>
                ) : (
                  <div className="flex items-start justify-between px-6 pt-6">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    {item.status && (
                      <Badge variant="secondary" className="text-xs">
                        {item.status}
                      </Badge>
                    )}
                  </div>
                )}

                <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-muted-foreground mb-4 flex-grow">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  <Badge className="bg-accent/15 text-accent hover:bg-accent/20 border-transparent text-xs">
                    {categoryLabels[item.category]}
                  </Badge>
                  {item.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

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
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-10 text-center"
        >
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-accent font-medium hover:gap-3 transition-all"
          >
            <LayoutGrid className="w-5 h-5" />
            Zobacz całe portfolio
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;
