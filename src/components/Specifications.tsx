import { motion } from "motion/react";
import { Check, Cpu, Battery, Wind, Camera, Navigation2, Compass } from "lucide-react";
import { useState } from "react";

export default function Specifications() {
  const [activeSpecTab, setActiveSpecTab] = useState<"general" | "aerodinamica" | "optics">("general");

  const coreSpecs = [
    {
      id: "spec-1",
      icon: <Battery className="h-6 w-6 text-white/80" />,
      title: "Tiempo de Vuelo",
      value: "45 MIN",
      sub: "Batería Inteligente de 5000 mAh",
    },
    {
      id: "spec-2",
      icon: <Wind className="h-6 w-6 text-white/80" />,
      title: "Resistencia al Viento",
      value: "12 M/S",
      sub: "Vuelo estable nivel 6",
    },
    {
      id: "spec-3",
      icon: <Camera className="h-6 w-6 text-white/80" />,
      title: "Cámara Hasselblad",
      value: "M4/3 CMOS",
      sub: "Óptica Hasselblad de alta fidelidad",
    },
  ];

  const specListGeneral = [
    "Retorno Inteligente a Casa (RTH) por GPS + RTK",
    "Estabilización de cardán (gimbal) mecánica de 3 ejes",
    "Transmisión de vídeo digital en alta definición",
    "Mecanismo de hélices plegables quick-release",
    "Sensores omnidireccionales de proximidad por infrarrojos",
  ];

  const specListAerodinamica = [
    "Velocidad máxima de ascenso: 8 m/s",
    "Velocidad máxima de descenso: 6 m/s",
    "Velocidad máxima de vuelo: 75 km/h (Modo Sport)",
    "Altitud máxima de despegue: 6000 m sobre nivel del mar",
    "Resistencia térmica extrema: -10 °C a 45 °C",
  ];

  const specListOptics = [
    "Lente equivalente a 24mm con apertura ajustable F2.8-F11",
    "Soporta perfiles de color de 10 bits D-Log, HLG",
    "Grabación en Apple ProRes 422 HQ integrada",
    "Zoom digital e híbrido de hasta 28x sin pérdida notable",
    "Tecnología Hasselblad Natural Colour Solution (HNCS)",
  ];

  const currentSpecList = 
    activeSpecTab === "aerodinamica" 
      ? specListAerodinamica 
      : activeSpecTab === "optics" 
      ? specListOptics 
      : specListGeneral;

  return (
    <section id="specs" className="relative w-full py-24 sm:py-32 bg-black overflow-hidden border-t border-white/5">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-white/2 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16 sm:mb-24">
          <span className="font-orbitron font-bold text-[10px] tracking-[0.3em] text-white/40 block mb-3 uppercase">
            FICHA TÉCNICA DE DESEMPEÑO
          </span>
          <h2 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-normal uppercase">
            ESPECIFICACIONES
            <br />
            <span className="text-white">TÉCNICAS</span>
          </h2>
          <div className="h-[1px] w-12 bg-white/30 mx-auto mt-6" />
        </div>

        {/* Layout Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          
          {/* Left Column: Premium Drone Graphic Frame */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative w-full aspect-square max-w-[450px] rounded-2xl overflow-hidden liquid-glass border border-white/10 group shadow-2xl p-4 bg-white/1 flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-black via-transparent to-transparent opacity-80 z-0" />
              
              {/* Drone Image */}
              <img
                src="https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1000&q=80"
                alt="Detalle físico del S7 Explorer"
                className="w-11/12 h-11/12 object-cover rounded-xl transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Decorative Tech Overlay HUD */}
              <div className="absolute inset-6 border border-white/5 pointer-events-none rounded-lg" />
              <div className="absolute top-8 left-8 flex items-center gap-1.5 pointer-events-none opacity-50 font-mono text-[9px] tracking-widest text-white">
                <Compass className="h-3 w-3 animate-spin" style={{ animationDuration: "12s" }} />
                SYS_STABLE_OK
              </div>
              <div className="absolute bottom-8 right-8 pointer-events-none opacity-50 font-mono text-[9px] tracking-widest text-white">
                DRNOS_S7_V4.2
              </div>
            </motion.div>

            {/* Live Core Specs badges below image */}
            <div className="grid grid-cols-3 gap-3 w-full max-w-[450px] mt-6">
              {coreSpecs.map((spec, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * idx }}
                  key={spec.id}
                  className="liquid-glass rounded-xl p-3 text-center border border-white/5 flex flex-col items-center justify-center bg-white/2"
                >
                  <div className="mb-1">{spec.icon}</div>
                  <span className="font-orbitron text-xs sm:text-sm font-black text-white mt-1">
                    {spec.value}
                  </span>
                  <span className="font-sans text-[8px] text-white/50 uppercase tracking-widest leading-none mt-1">
                    {spec.title}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Spec Selector and list with animated checkmarks */}
          <div className="lg:col-span-7">
            
            {/* Custom Tab Selectors */}
            <div className="flex border-b border-white/10 mb-8 overflow-x-auto pb-1 gap-2 sm:gap-6">
              {[
                { id: "general", label: "SISTEMA GENERAL" },
                { id: "aerodinamica", label: "AERODINÁMICA ESCALA" },
                { id: "optics", label: "TECNOLOGÍA ÓPTICA" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveSpecTab(tab.id as any)}
                  className={`font-orbitron text-[10px] sm:text-xs font-bold tracking-[0.2em] py-3 px-4 relative transition-all duration-300 whitespace-nowrap cursor-pointer ${
                    activeSpecTab === tab.id
                      ? "text-white"
                      : "text-white/40 hover:text-white/70"
                  }`}
                >
                  {tab.label}
                  {activeSpecTab === tab.id && (
                    <motion.div
                      layoutId="activeSpecLine"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-white"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* List with animated checkmarks */}
            <div className="space-y-4">
              {currentSpecList.map((item, idx) => (
                <motion.div
                  key={`${activeSpecTab}-${idx}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="liquid-glass flex items-start gap-4 p-4 sm:p-5 rounded-xl border border-white/5 hover:border-white/10 transition-colors duration-300"
                >
                  {/* Animated Checkmark Wrapper */}
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 border border-white/20">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20, delay: idx * 0.1 }}
                    >
                      <Check className="h-3.5 w-3.5 text-white" />
                    </motion.div>
                  </div>

                  <div>
                    <p className="font-sans font-light text-sm text-white/90 leading-relaxed md:text-base">
                      {item}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Spec Footer Brand Slogan */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.6 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-8 font-mono text-[10px] tracking-widest text-white/40 uppercase pl-1"
            >
              // EFICIENCIA MÁXIMA EN CUALQUIER ESCENARIO CLIMÁTICO
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
