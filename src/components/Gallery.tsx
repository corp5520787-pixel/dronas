import { motion } from "motion/react";
import { useState } from "react";
import { Eye, Compass, Navigation, Maximize2 } from "lucide-react";

export default function Gallery() {
  const [activeItem, setActiveItem] = useState<number | null>(null);

  const images = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80",
      alt: "Drone sobrevolando cumbres alpinas",
      title: "Exploración de Cumbres",
      location: "Alpes Suizos, 4,200m",
      telemetry: "ALT: 120m • SENSOR: F1.8 • ISO 100",
      span: "md:col-span-2 md:row-span-2 h-[350px] md:h-[500px]",
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=800&q=80",
      alt: "Soporte de rotor de fibra de carbono",
      title: "Ingeniería Aeroespacial",
      location: "Laboratorio DRONAS",
      telemetry: "FIBRA DE CARBONO TR50",
      span: "md:col-span-1 md:row-span-1 h-[220px] md:h-[238px]",
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=800&q=80",
      alt: "Toma cenital de costa escarpada",
      title: "Perspectivas Infinitas",
      location: "Costa de Portugal",
      telemetry: "ANCHO: 12mm • VELOCIDAD: 45km/h",
      span: "md:col-span-1 md:row-span-2 h-[300px] md:h-[500px]",
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1504893524553-ac55fce698be?auto=format&fit=crop&w=800&q=80",
      alt: "Bosque templado con bancos de niebla",
      title: "Análisis Térmico Forestal",
      location: "Selva Negra, Alemania",
      telemetry: "CÁMARA TÉRMICA FLIR • M200",
      span: "md:col-span-1 md:row-span-1 h-[220px] md:h-[238px]",
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1455156218388-5e61b526818b?auto=format&fit=crop&w=800&q=80",
      alt: "Carretera desértica grabada desde el cielo",
      title: "Seguimiento Inteligente AI",
      location: "Valle de la Muerte, EE.UU.",
      telemetry: "ACTIVE TRACK 5.0 • DISTANCIAMIENTO 15m",
      span: "md:col-span-2 md:row-span-1 h-[220px] md:h-[238px]",
    },
  ];

  return (
    <section id="gallery" className="relative w-full py-24 sm:py-32 bg-black overflow-hidden border-t border-white/5">
      {/* Absolute Ambient Shadows */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-neutral-900/30 via-black to-black pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Title */}
        <div className="text-left mb-16 sm:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-orbitron font-bold text-[10px] tracking-[0.3em] text-white/40 block mb-3 uppercase">
              REPOSITORIO DE CAPTURAS
            </span>
            <h2 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-normal uppercase">
              GALERÍA
              <br />
              <span className="text-white">INMERSIVA</span>
            </h2>
          </div>
          <p className="font-sans font-light text-sm text-white/50 max-w-sm leading-relaxed">
            Fotografías reales capturadas exclusivamente por el sensor Hasselblad de nuestro modelo de exploración aérea <strong className="text-white">S7 Explorer</strong>. Vistas que desafían la imaginación.
          </p>
        </div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-3 gap-6 md:gap-8">
          {images.map((img, idx) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`relative ${img.span} rounded-2xl overflow-hidden group border border-white/10 background-noise cursor-pointer`}
              onMouseEnter={() => setActiveItem(img.id)}
              onMouseLeave={() => setActiveItem(null)}
              data-cursor-text="AMPLIAR"
            >
              {/* Image with Parallax & smooth Zoom */}
              <motion.img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover select-none"
                referrerPolicy="no-referrer"
                animate={{
                  scale: activeItem === img.id ? 1.08 : 1.0,
                  x: activeItem === img.id ? 2 : 0,
                  y: activeItem === img.id ? -2 : 0,
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/20 opacity-70 group-hover:opacity-90 transition-opacity duration-300" />

              {/* Telemetry Indicator - Top Right */}
              <div className="absolute top-4 right-4 pointer-events-none">
                <span className="font-mono text-[9px] tracking-wider text-white/40 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/5">
                  {img.telemetry}
                </span>
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end z-10">
                <span className="font-orbitron text-[9px] font-semibold tracking-widest text-white/40 mb-1 flex items-center gap-1">
                  <Compass className="h-3 w-3 text-white/50" />
                  {img.location}
                </span>
                <h3 className="font-orbitron font-extrabold text-base sm:text-lg text-white tracking-widest group-hover:translate-x-1 transition-transform duration-300 uppercase">
                  {img.title}
                </h3>

                {/* Accent line on hover */}
                <div className="w-0 group-hover:w-16 h-[1.5px] bg-white mt-3 transition-all duration-400" />
              </div>

              {/* High Tech Framing corners */}
              <div className="absolute top-4 left-4 h-2.5 w-2.5 border-t border-l border-white/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 right-4 h-2.5 w-2.5 border-b border-r border-white/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
