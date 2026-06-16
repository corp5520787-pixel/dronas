import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "INICIO", target: "hero" },
    { name: "TECNOLOGÍA", target: "features" },
    { name: "GALERÍA", target: "gallery" },
    { name: "ESPECIFICACIONES", target: "specs" },
    { name: "PRESTIGIO", target: "testimonials" },
  ];

  const handleLinkClick = (target: string) => {
    setIsOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 py-4 px-6 md:px-12 ${
          isScrolled
            ? "bg-black/40 backdrop-blur-xl border-b border-white/10"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo DRONAS inside a subtle container with premium Orbitron style */}
          <div
            onClick={() => handleLinkClick("hero")}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="relative h-7 w-7 flex items-center justify-center rounded bg-white/10 border border-white/20 transition-all duration-300 group-hover:border-white/50 group-hover:bg-white/15">
              {/* Drone aesthetic geometric icon */}
              <span className="block h-1 w-3.5 bg-white rounded-full absolute -rotate-45" />
              <span className="block h-1 w-3.5 bg-white rounded-full absolute rotate-45" />
              <span className="block h-1.5 w-1.5 bg-white rounded-full absolute" />
            </div>
            <span className="font-orbitron font-black text-xl tracking-[0.25em] text-white">
              DRONAS
            </span>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.target}
                onClick={() => handleLinkClick(link.target)}
                className="font-orbitron text-[11px] font-bold tracking-widest text-white/60 hover:text-white transition-colors cursor-pointer relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* CTA Link */}
          <div className="hidden md:block">
            <button
              onClick={() => handleLinkClick("contact")}
              className="liquid-glass font-orbitron text-[10px] font-bold tracking-widest text-white px-5 py-2.5 rounded-full flex items-center gap-1.5 hover:scale-105 hover:bg-white/10 transition-all duration-300 shadow-lg shadow-black/80"
              style={{
                backdropFilter: "blur(20px)",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.1)"
              }}
            >
              RESERVAR AHORA
              <ArrowUpRight className="h-3 w-3 text-white/70" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white/80 hover:text-white transition-colors p-1 z-50 relative"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-30 bg-black/95 backdrop-blur-2xl flex flex-col justify-center px-10 py-24 md:hidden"
          >
            {/* Background elements */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/2 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col gap-6 text-left my-auto">
              <span className="text-[10px] font-bold font-orbitron tracking-widest text-white/40 border-b border-white/5 pb-2">
                MENÚ DE EXPLORACIÓN
              </span>
              {navLinks.map((link, idx) => (
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  key={link.target}
                  onClick={() => handleLinkClick(link.target)}
                  className="font-orbitron text-2xl font-black tracking-widest text-white/70 hover:text-white transition-colors duration-300 text-left py-2 flex items-center justify-between group"
                >
                  {link.name}
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm">
                    {`0${idx + 1}`}
                  </span>
                </motion.button>
              ))}

              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.08 }}
                onClick={() => handleLinkClick("contact")}
                className="mt-6 w-full liquid-glass text-center font-orbitron text-[11px] font-bold tracking-widest py-4 rounded-lg text-white"
              >
                RESERVAR SISTEMA
              </motion.button>
            </div>

            <div className="text-[10px] font-mono text-white/30 text-center mt-auto">
              © {new Date().getFullYear()} DRONAS INSTRUMENTS. ALL RIGHTS RESERVED.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
