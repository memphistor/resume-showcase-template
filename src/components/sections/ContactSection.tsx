import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, MapPin, Linkedin, Github, Twitter, Copy, Check } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const email = "imie.nazwisko@email.com";
  const phone = "+48 123 456 789";

  const handleCopy = async (text: string, type: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'email') {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      } else {
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 2000);
      }
      toast({
        title: "Skopiowano!",
        description: type === 'email' ? "Adres email skopiowany do schowka" : "Numer telefonu skopiowany do schowka",
      });
    } catch (err) {
      toast({
        title: "Błąd",
        description: "Nie udało się skopiować do schowka",
        variant: "destructive",
      });
    }
  };

  const contactInfo = [
    { 
      icon: Mail, 
      label: "Email", 
      value: email, 
      href: `mailto:${email}`,
      copyable: true,
      type: 'email' as const,
      copied: copiedEmail,
    },
    { 
      icon: Phone, 
      label: "Telefon", 
      value: phone, 
      href: `tel:${phone.replace(/\s/g, '')}`,
      copyable: true,
      type: 'phone' as const,
      copied: copiedPhone,
    },
    { 
      icon: MapPin, 
      label: "Lokalizacja", 
      value: "Warszawa, Polska", 
      href: "#",
      copyable: false,
      type: null,
      copied: false,
    },
  ];

  const socialLinks = [
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Github, label: "GitHub", href: "#" },
    { icon: Twitter, label: "Twitter", href: "#" },
  ];

  return (
    <section id="contact" className="py-32 px-6">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-block text-accent text-sm font-medium tracking-wider uppercase mb-4"
        >
          Kontakt
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight"
        >
          Porozmawiajmy o Twoim projekcie
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-muted-foreground mb-12 max-w-2xl"
        >
          Jestem otwarty na nowe wyzwania i możliwości współpracy. Skontaktuj się, 
          a odpowiem w ciągu 24 godzin.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            {contactInfo.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="flex items-center gap-4 group">
                  <a
                    href={item.href}
                    className="flex items-center gap-4 flex-1"
                  >
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{item.label}</p>
                      <p className="text-foreground font-medium group-hover:text-accent transition-colors duration-300">
                        {item.value}
                      </p>
                    </div>
                  </a>
                  {item.copyable && item.type && (
                    <button
                      onClick={() => handleCopy(item.value, item.type)}
                      className="w-10 h-10 rounded-lg bg-secondary hover:bg-accent/20 flex items-center justify-center transition-all duration-300 group/btn"
                      aria-label={`Kopiuj ${item.label.toLowerCase()}`}
                    >
                      {item.copied ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <Copy className="w-4 h-4 text-muted-foreground group-hover/btn:text-accent transition-colors" />
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col justify-between"
          >
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Social Media</h3>
              <div className="flex gap-4">
                {socialLinks.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={index}
                      href={item.href}
                      className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                      aria-label={item.label}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 p-6 bg-card border border-border rounded-2xl">
              <p className="text-muted-foreground text-sm">
                💡 <span className="text-foreground font-medium">Pro tip:</span> Preferuję 
                komunikację mailową dla pierwszego kontaktu. Opisz swój projekt, a wrócę 
                z konkretnymi propozycjami.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
