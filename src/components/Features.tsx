import { Signal, Video, Cpu, Shield, Navigation, Wind } from "lucide-react";
import { motion } from "motion/react";

export default function Features() {
  const cards = [
    {
      id: "feat-1",
      icon: <Signal className="h-6 w-6 text-white" />,
      tag: "CONECTIVIDAD",
      title: "Alcance Extremo",
      desc: "Transmisión en tiempo real O3 Enterprise hasta 15km de distancia con latencia de 28ms.",
      highlight: "15 KM",
      extra: "Señal Encriptada AES-256",
    },
    {
      id: "feat-2",
      icon: <Video className="h-6 w-6 text-white" />,
      tag: "OPTICS",
      title: "4K Cinematic",
      desc: "Sensor CMOS de 1 pulgada y óptica premium para capturar vídeo a 4K 120 FPS con rango dinámico extremo.",
      highlight: "4K HDR",
      extra: "Formatos ProRes / RAW",
    },
    {
      id: "feat-3",
      icon: <Cpu className="h-6 w-6 text-white" />,
      tag: "INTELECTO",
      title: "Vuelo Inteligente",
      desc: "Evitación de obstáculos en 360 grados asistido por un procesador de redes neuronales integrado.",
      highlight: "IA ACTIVA",
      extra: "Piloto Automático v4.2",
    },
  ];

  const secondaryFeatures = [
    {
      icon: <Shield className="h-5 w-5 text-white/60" />,
      title: "Protección Redundante",
      desc: "Batería dual y regreso automático seguro.",
    },
    {
      icon: <Navigation className="h-5 w-5 text-white/60" />,
      title: "Sistema RTK",
      desc: "Posicionamiento satelital de precisión centimétrica.",
    },
    {
      icon: <Wind className="h-5 w-5 text-white/60" />,
      title: "Cuerpo Aerodinámico",
      desc: "Estructura de fibra de carbono aeroespacial.",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section id="features" className="relative w-full py-24 sm:py-32 bg-black overflow-hidden border-t border-white/5">
      {/* Absolute Dark Decorative Grids */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900/40 via-black to-black pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="text-center mb-16 sm:mb-24">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-orbitron font-bold text-[10px] tracking-[0.3em] text-white/40 uppercase mb-3"
          >
            INGENIERÍA SIN CONCESIONES
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-orbitron font-black text-3xl sm:text-5xl tracking-normal text-white uppercase"
          >
            TECNOLOGÍA QUE
            <br />
            <span className="text-white">DESAFÍA LOS LÍMITES</span>
          </motion.h2>
          <div className="h-[1px] w-12 bg-white/30 mx-auto mt-6" />
        </div>

        {/* 3-Column Liquid Glass Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16 sm:mb-24"
        >
          {cards.map((card) => (
            <motion.div
              key={card.id}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="liquid-glass group relative rounded-2xl p-8 flex flex-col justify-between overflow-hidden transition-all duration-300 md:min-h-[380px]"
              style={{
                backdropFilter: "blur(20px)",
                background: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
              }}
              data-cursor-text="SENSAR"
            >
              {/* Card Corner Subtle Accent */}
              <div className="absolute top-0 right-0 h-10 w-10 bg-gradient-to-bl from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div>
                {/* Icon Container with glowing ring */}
                <div className="relative h-12 w-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:border-white/30 transition-colors duration-300">
                  <div className="absolute inset-0 rounded-lg bg-white/2 blur group-hover:bg-white/5 transition-colors" />
                  {card.icon}
                </div>

                <span className="font-orbitron text-[10px] font-bold tracking-[0.25em] text-white/40 block mb-2">
                  {card.tag}
                </span>

                <h3 className="font-orbitron font-bold text-xl sm:text-2xl text-white mb-4 tracking-wide group-hover:text-white transition-colors">
                  {card.title}
                </h3>

                <p className="font-sans font-light text-sm text-white/60 leading-relaxed mb-6">
                  {card.desc}
                </p>
              </div>

              {/* Technical Specifications Highlights */}
              <div className="border-t border-white/5 pt-5 mt-auto flex items-center justify-between">
                <div>
                  <span className="font-orbitron text-[10px] font-bold tracking-widest text-white/30 block">
                    {card.extra}
                  </span>
                </div>
                <div className="liquid-glass px-3 py-1 rounded border border-white/10 bg-white/5">
                  <span className="font-orbitron text-xs font-black tracking-widest text-white/90">
                    {card.highlight}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Extended Specs / Quick Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-white/5">
          {secondaryFeatures.map((sec, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * idx }}
              key={idx}
              className="flex gap-4 items-start"
            >
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 mt-1">
                {sec.icon}
              </div>
              <div>
                <h4 className="font-orbitron text-xs font-bold tracking-widest text-white uppercase mb-1">
                  {sec.title}
                </h4>
                <p className="font-sans font-light text-xs text-white/50 leading-relaxed">
                  {sec.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
