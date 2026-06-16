import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Instagram, Twitter, Youtube, Check, Loader2, Link2, MessageSquare, ShieldCheck } from "lucide-react";

export default function FinalCTA() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setStatus("submitting");

    // Simulate safe API subscription
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1500);
  };

  const handleSocialClick = (platform: string) => {
    // Elegant toast or simple log
    console.log(`Conectando con ${platform}`);
  };

  return (
    <section 
      id="contact" 
      className="relative w-full py-24 sm:py-32 bg-black overflow-hidden border-t border-white/5"
      style={{
        background: "radial-gradient(circle at center, rgba(255,255,255,0.06) 0%, #000000 70%)"
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Core CTA Box */}
        <div className="max-w-3xl mx-auto text-center mb-24 sm:mb-32">
          {/* Subtle Tagline */}
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.5 }}
            viewport={{ once: true }}
            className="font-orbitron text-xs font-semibold tracking-[0.35em] text-white/60 mb-5 block uppercase"
          >
            DISPONIBILIDAD INMEDIATA S7
          </motion.span>

          {/* Heading 6-word direct Apple style */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-orbitron font-black text-4xl sm:text-6xl md:text-7xl text-white tracking-normal uppercase mb-8"
          >
            ¿LISTO PARA
            <br />
            <span className="text-white">DESPEGAR?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.7 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans font-light text-base sm:text-lg text-white/50 max-w-lg mx-auto leading-relaxed mb-10"
          >
            Únete a la nueva era de la exploración visual aérea. Regístrate para recibir actualizaciones técnicas exclusivas y ofertas de lanzamiento.
          </motion.p>

          {/* Liquid Glass Subscription Form */}
          <motion.form
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            onSubmit={handleSubmit}
            className="w-full max-w-md mx-auto relative flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-grow">
              <input
                type="email"
                required
                placeholder="TU CORREO ELECTRÓNICO"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status !== "idle"}
                className="w-full liquid-glass rounded-full px-6 py-4 text-xs font-orbitron tracking-widest text-white placeholder-white/30 focus:outline-none focus:border-white/50 focus:bg-white/5 transition-all duration-300 disabled:opacity-40"
                style={{
                  backdropFilter: "blur(20px)",
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                }}
              />
            </div>

            <button
              type="submit"
              disabled={status !== "idle"}
              className={`liquid-glass font-orbitron text-xs font-bold tracking-widest rounded-full py-4 px-8 flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 ${
                status === "success" 
                  ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" 
                  : "bg-white/5 text-white hover:bg-white/10 active:scale-95"
              }`}
              style={{
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
              }}
              data-cursor-text={status === "idle" ? "UNIRSE" : ""}
            >
              <AnimatePresence mode="wait">
                {status === "idle" && (
                  <motion.span
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    SUSCRIBIRSE
                    <ArrowRight className="h-4 w-4" />
                  </motion.span>
                )}
                {status === "submitting" && (
                  <motion.span
                    key="submitting"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <Loader2 className="h-4 w-4 animate-spin text-white/80" />
                    CONECTANDO...
                  </motion.span>
                )}
                {status === "success" && (
                  <motion.span
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1.5 text-emerald-300"
                  >
                    <Check className="h-4 w-4" />
                    ENVIADO
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </motion.form>
          
          <div className="flex items-center justify-center gap-1.5 font-mono text-[9px] text-white/30 tracking-widest mt-4 uppercase">
            <ShieldCheck className="h-3.5 w-3.5 text-white/20" />
            Privacidad encriptada. Cero spam. Unirte es gratis.
          </div>
        </div>

        {/* Global Footer Grid Section */}
        <div className="border-t border-white/10 pt-16 grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 text-left">
          
          {/* Logo & Slogan Column */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-6 w-6 flex items-center justify-center rounded bg-white/10 border border-white/20">
                <span className="block h-1 w-3 bg-white rounded-full absolute -rotate-45" />
                <span className="block h-1 w-3 bg-white rounded-full absolute rotate-45" />
                <span className="block h-1 w-1 bg-white rounded-full absolute" />
              </div>
              <span className="font-orbitron font-black text-lg tracking-[0.25em] text-white">
                DRONAS
              </span>
            </div>
            <p className="font-sans font-light text-xs text-white/40 leading-relaxed max-w-xs">
              Instrumentos de cartografía, reconocimiento científico y cine aéreo de ultra-precisión. Vuela más alto. Captura lo imposible.
            </p>
          </div>

          {/* Links Column 1: Explorer S7 */}
          <div className="flex flex-col gap-3">
            <span className="font-orbitron text-[10px] font-black tracking-widest text-white/60 mb-2 uppercase">
              S7 EXPLORER
            </span>
            <a href="#features" className="font-sans text-xs text-white/40 hover:text-white transition-colors">
              Sensores de Vuelo
            </a>
            <a href="#gallery" className="font-sans text-xs text-white/40 hover:text-white transition-colors">
              Ópticas Hasselblad
            </a>
            <a href="#specs" className="font-sans text-xs text-white/40 hover:text-white transition-colors">
              Especificaciones
            </a>
            <a href="#testimonials" className="font-sans text-xs text-white/40 hover:text-white transition-colors">
              Soporte Industrial
            </a>
          </div>

          {/* Links Column 2: Compañía */}
          <div className="flex flex-col gap-3">
            <span className="font-orbitron text-[10px] font-black tracking-widest text-white/60 mb-2 uppercase">
              COMPAÑÍA
            </span>
            <a href="#" className="font-sans text-xs text-white/40 hover:text-white transition-colors">
              Sobre DRONAS
            </a>
            <a href="#" className="font-sans text-xs text-white/40 hover:text-white transition-colors">
              Ingeniería de Sistemas
            </a>
            <a href="#" className="font-sans text-xs text-white/40 hover:text-white transition-colors">
              Centro de Prensa
            </a>
            <a href="#" className="font-sans text-xs text-white/40 hover:text-white transition-colors">
              Certificaciones FAA
            </a>
          </div>

          {/* Links Column 3: Redes Sociales */}
          <div>
            <span className="font-orbitron text-[10px] font-black tracking-widest text-white/60 mb-4 block uppercase font-bold">
              CONEXIONES GLOBALES
            </span>
            <div className="flex gap-4">
              {[
                { icon: <Instagram className="h-4.5 w-4.5" />, label: "Instagram" },
                { icon: <Twitter className="h-4.5 w-4.5" />, label: "Twitter / X" },
                { icon: <Youtube className="h-4.5 w-4.5" />, label: "YouTube Channel" }
              ].map((social, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSocialClick(social.label)}
                  className="liquid-glass h-9 w-9 rounded-full border border-white/10 bg-white/3 flex items-center justify-center text-white/50 hover:text-white hover:scale-110 active:scale-90 transition-all duration-300 cursor-pointer"
                  aria-label={social.label}
                  data-cursor-text="LINK"
                >
                  {social.icon}
                </button>
              ))}
            </div>
            <div className="mt-6 border border-white/5 px-4 py-2.5 rounded-lg bg-white/1 flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-ping" />
              <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest">
                SERVICIOS ONLINE CLOUD LIVE
              </span>
            </div>
          </div>

        </div>

        {/* Lower Legal Footer copyright bar */}
        <div className="border-t border-white/5 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-mono text-[9px] tracking-widest text-white/30 uppercase">
            © {new Date().getFullYear()} DRONAS INSTRUMENTS INC. DISEÑO PREMIUM DE VANGUARDIA.
          </span>
          <div className="flex gap-6">
            <a href="#" className="font-mono text-[9px] tracking-widest text-white/30 hover:text-white transition-colors uppercase">
              Términos de Operación
            </a>
            <a href="#" className="font-mono text-[9px] tracking-widest text-white/30 hover:text-white transition-colors uppercase">
              Políticas de Privacidad
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
