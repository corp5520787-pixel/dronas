import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const testimonials = [
    {
      quote:
        "La nitidez del sensor Hasselblad y su sublime estabilidad frente a ráfagas de viento rudo superaron con creces todas nuestras expectativas cinematográficas en los fiordos de Noruega.",
      author: "Elena Szabo",
      role: "Directora de Fotografía de la Naturaleza",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
      rating: 5,
    },
    {
      quote:
        "El alcance real de la transmisión inalámbrica y la confiabilidad métrica del sistema GPS + RTK han transformado por completo la velocidad operativa de nuestras inspecciones geológicas.",
      author: "Ing. Marcus Vance",
      role: "Director de Cartografía e Infraestructuras",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80",
      rating: 5,
    },
    {
      quote:
        "Un nivel de autonomía sencillamente espectacular. Completamos el monitoreo ecológico en la Selva Negra usando solo dos baterías. Un desempeño impecable en climas helados.",
      author: "Dra. Alida Kross",
      role: "Científica Principal de Conservación",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
      rating: 5,
    },
  ];

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 150 : -150,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 150 : -150,
      opacity: 0,
    }),
  };

  return (
    <section id="testimonials" className="relative w-full py-24 sm:py-32 bg-black overflow-hidden border-t border-white/5">
      {/* Decorative Light Ring */}
      <div className="absolute -bottom-1/3 right-1/4 w-96 h-96 bg-white/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="font-orbitron font-bold text-[10px] tracking-[0.3em] text-white/40 block mb-3 uppercase">
            RECONOCIMIENTO MUNDIAL
          </span>
          <h2 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-normal uppercase">
            EXPERIENCIAS DE
            <br />
            <span className="text-white">PRESTIGIO</span>
          </h2>
          <div className="h-[1px] w-12 bg-white/30 mx-auto mt-6" />
        </div>

        {/* Carousel Outer Wrapper */}
        <div className="relative liquid-glass rounded-3xl p-8 sm:p-14 border border-white/10 overflow-hidden bg-white/2 shadow-2xl min-h-[380px] flex flex-col justify-between">
          <Quote className="absolute top-6 right-8 h-20 w-20 text-white/5 pointer-events-none" />

          {/* Slider Core Container */}
          <div className="relative flex-grow flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                 exit="exit"
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="w-full flex flex-col items-center text-center"
              >
                {/* Score Rating Stars with custom bounce delay animation */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <motion.div
                      initial={{ scale: 0, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: i * 0.08, type: "spring", stiffness: 300 }}
                      key={i}
                    >
                      <Star className="h-4 sm:h-5 w-4 sm:w-5 fill-amber-400 text-amber-400" />
                    </motion.div>
                  ))}
                </div>

                {/* Quote Text */}
                <p className="font-sans font-light text-base sm:text-xl md:text-2xl text-white/90 max-w-3xl leading-relaxed mb-8">
                  "{testimonials[currentIndex].quote}"
                </p>

                {/* Profile User Info Column */}
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  {/* Circle Portrait with Liquid Glass border */}
                  <div className="h-14 w-14 rounded-full border-2 border-white/20 p-0.5 shadow-md overflow-hidden bg-white/5">
                    <img
                      src={testimonials[currentIndex].avatar}
                      alt={testimonials[currentIndex].author}
                      className="h-full w-full object-cover rounded-full"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-center sm:text-left">
                    <h4 className="font-orbitron font-bold text-sm tracking-widest text-white uppercase">
                      {testimonials[currentIndex].author}
                    </h4>
                    <p className="font-sans font-light text-[11px] text-white/50 tracking-wider">
                      {testimonials[currentIndex].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center mt-12 sm:mt-6">
            {/* Nav Indicators dots */}
            <div className="flex gap-2.5">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > currentIndex ? 1 : -1);
                    setCurrentIndex(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx ? "w-6 bg-white" : "w-1.5 bg-white/30 hover:bg-white/50"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Left/Right Action Arrows with Hover triggers */}
            <div className="flex gap-3">
              <button
                onClick={handlePrev}
                className="liquid-glass h-10 w-10 sm:h-12 sm:w-12 rounded-full border border-white/10 bg-white/3 flex items-center justify-center text-white/60 hover:text-white hover:scale-105 active:scale-95 transition-all duration-300 shadow shadow-black cursor-pointer"
                aria-label="Previous Testimonial"
                data-cursor-text="PREV"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={handleNext}
                className="liquid-glass h-10 w-10 sm:h-12 sm:w-12 rounded-full border border-white/10 bg-white/3 flex items-center justify-center text-white/60 hover:text-white hover:scale-105 active:scale-95 transition-all duration-300 shadow shadow-black cursor-pointer"
                aria-label="Next Testimonial"
                data-cursor-text="NEXT"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
