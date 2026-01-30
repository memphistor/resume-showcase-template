import { motion } from "framer-motion";
import { ArrowDown, User } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-6 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center max-w-4xl mx-auto"
      >
        {/* Profile Photo Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-8 rounded-full bg-accent/10 border-4 border-accent/30 flex items-center justify-center overflow-hidden"
        >
          {/* Replace with actual photo: <img src="/your-photo.jpg" alt="Filip Pira" className="w-full h-full object-cover" /> */}
          <User className="w-16 h-16 md:w-20 md:h-20 text-accent/50" />
        </motion.div>
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-8"
        >
          Dostępny do współpracy
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 tracking-tight"
        >
          Filip Pira
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-xl md:text-2xl text-muted-foreground mb-4"
        >
          IT PM Support | Business Analyst
        </motion.p>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-lg text-muted-foreground/80 max-w-2xl mx-auto mb-12"
        >
          Wsparcie projektów IT z doświadczeniem w analizie biznesowej, zarządzaniu projektami 
          i współpracy z klientami strategicznymi w sektorze BaaS.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <a 
            href="#experience" 
            onClick={(e) => {
              e.preventDefault();
              const element = document.getElementById('experience');
              if (element) {
                const offset = 80;
                const targetPosition = element.getBoundingClientRect().top + window.scrollY - offset;
                const startPosition = window.scrollY;
                const distance = targetPosition - startPosition;
                const duration = 800;
                let startTime: number | null = null;

                const easeInOutCubic = (t: number) => {
                  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
                };

                const animation = (currentTime: number) => {
                  if (startTime === null) startTime = currentTime;
                  const timeElapsed = currentTime - startTime;
                  const progress = Math.min(timeElapsed / duration, 1);
                  const ease = easeInOutCubic(progress);
                  window.scrollTo(0, startPosition + distance * ease);
                  if (timeElapsed < duration) {
                    requestAnimationFrame(animation);
                  }
                };

                requestAnimationFrame(animation);
              }
            }}
            className="px-8 py-4 bg-accent text-accent-foreground font-medium rounded-full hover:bg-accent/90 transition-all duration-300 hover:scale-105"
          >
            Zobacz doświadczenie
          </a>
          <a 
            href="#contact" 
            onClick={(e) => {
              e.preventDefault();
              const element = document.getElementById('contact');
              if (element) {
                const offset = 80;
                const targetPosition = element.getBoundingClientRect().top + window.scrollY - offset;
                const startPosition = window.scrollY;
                const distance = targetPosition - startPosition;
                const duration = 800;
                let startTime: number | null = null;

                const easeInOutCubic = (t: number) => {
                  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
                };

                const animation = (currentTime: number) => {
                  if (startTime === null) startTime = currentTime;
                  const timeElapsed = currentTime - startTime;
                  const progress = Math.min(timeElapsed / duration, 1);
                  const ease = easeInOutCubic(progress);
                  window.scrollTo(0, startPosition + distance * ease);
                  if (timeElapsed < duration) {
                    requestAnimationFrame(animation);
                  }
                };

                requestAnimationFrame(animation);
              }
            }}
            className="px-8 py-4 border border-border text-foreground font-medium rounded-full hover:bg-secondary transition-all duration-300 hover:scale-105"
          >
            Kontakt
          </a>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-6 h-6 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
