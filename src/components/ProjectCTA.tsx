import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Mail, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const CONTACT_EMAIL = "pira.filip93@gmail.com";

interface ProjectCTAProps {
  /** Optional secondary action rendered next to the contact buttons */
  secondaryAction?: React.ReactNode;
}

const ProjectCTA = ({ secondaryAction }: ProjectCTAProps) => {
  const navigate = useNavigate();

  return (
    <section className="py-16 px-6 bg-secondary/30">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Porozmawiajmy o współpracy
          </h2>
          <p className="text-muted-foreground mb-8">
            Jeśli rozważasz moją kandydaturę w procesie rekrutacji lub chcesz omówić
            konkretny projekt — napisz bezpośrednio na maila albo skorzystaj z formularza
            kontaktowego. Odpowiadam zwykle w ciągu 24 godzin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2 w-full sm:w-auto"
              asChild
            >
              <a href={`mailto:${CONTACT_EMAIL}?subject=Kontakt%20rekrutacyjny%20-%20Filip%20Pira`}>
                <Mail className="w-4 h-4" />
                Napisz maila
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="gap-2 w-full sm:w-auto"
              onClick={() => navigate("/#contact")}
            >
              <MessageSquare className="w-4 h-4" />
              Formularz kontaktowy
            </Button>
            {secondaryAction}
          </div>
          <p className="text-sm text-muted-foreground mt-6">{CONTACT_EMAIL}</p>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectCTA;
