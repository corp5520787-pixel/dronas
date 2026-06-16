/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Gallery from "./components/Gallery";
import Specifications from "./components/Specifications";
import Testimonials from "./components/Testimonials";
import FinalCTA from "./components/FinalCTA";
import CustomCursor from "./components/CustomCursor";

export default function App() {
  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white w-full selection:bg-white selection:text-black">
      {/* Dynamic Cinematic Custom Cursor for fine-pointing mouse devices */}
      <CustomCursor />

      {/* Floating Sparkles Ambient Accent Glows */}
      <div className="fixed top-12 left-1/4 w-[350px] h-[350px] bg-white/[0.015] rounded-full blur-[110px] pointer-events-none z-10" />
      <div className="fixed bottom-12 right-1/4 w-[400px] h-[400px] bg-white/[0.015] rounded-full blur-[130px] pointer-events-none z-10" />

      {/* Navigation Header */}
      <Navbar onNavigate={handleNavigate} />

      {/* Landing Page Sections (6 compulsory chapters of elite drone tech) */}
      <main className="w-full relative">
        <Hero onLearnMore={() => handleNavigate("features")} />
        
        <Features />
        
        <Gallery />
        
        <Specifications />
        
        <Testimonials />
        
        <FinalCTA />
      </main>
    </div>
  );
}

