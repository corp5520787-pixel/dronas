import { ArrowDown } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onLearnMore: () => void;
}

export default function Hero({ onLearnMore }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative w-full h-[60vh] md:h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background Cinematic Video */}
      <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="https://andreswebm.com/webs-ejemplo/drone/droneh1.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        {/* Transparent to Black linear-gradient at the bottom for high contrast & legibility */}
        <div 
          className="absolute inset-0 z-10"
          style={{
            background: "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.1) 60%, rgba(0,0,0,0.85) 100%)",
          }}
        />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 text-center flex flex-col items-center justify-center h-full">
        {/* Apple style direct tag */}
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-orbitron font-semibold text-[10px] sm:text-xs tracking-[0.4em] text-white/50 mb-3 sm:mb-5 uppercase"
        >
          DRONAS INSTRUMENTS • S7 EXPLORER
        </motion.span>

        {/* Cinematic Header H1 */}
        <div className="overflow-visible mb-4 sm:mb-6">
          <motion.h1
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="font-orbitron font-extrabold text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-[0.12em] text-white select-none drop-shadow-2xl whitespace-nowrap text-center"
          >
            NUEVO DRONAS H578
          </motion.h1>
         </div>

        {/* Liquid Glass Dynamic Button CTA with extra margin to push down closer to the explorer text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.7 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="mt-[200px] md:mt-[280px]"
        >
          <button
            onClick={onLearnMore}
            className="liquid-glass group relative font-orbitron text-[11px] sm:text-xs font-bold tracking-[0.2em] text-white px-8 sm:px-10 py-4 sm:py-5 rounded-full cursor-pointer transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] active:scale-95"
            style={{
              backdropFilter: "blur(20px)",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.1)"
            }}
            data-cursor-text="DESCUBRIR"
          >
            DESCUBRIR MÁS
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur" />
          </button>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator - Only on desktop for structural clean aspect */}
      <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none select-none">
        <motion.span
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-[9px] font-orbitron tracking-[0.25em] text-white/40 uppercase"
        >
          EXPLORAR
        </motion.span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-9 w-5 rounded-full border border-white/20 flex justify-center p-1.5 backdrop-blur-sm"
        >
          <div className="h-1.5 w-1 rounded-full bg-white/70" />
        </motion.div>
      </div>
    </section>
  );
}
