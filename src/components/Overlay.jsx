import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Overlay({ containerRef }) {
  // Bind scroll to the parent container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Section 1 Transforms (0% to ~20%)
  const opacityS1 = useTransform(scrollYProgress, [0, 0.15, 0.22], [1, 0.8, 0]);
  const yS1 = useTransform(scrollYProgress, [0, 0.22], [0, -80]);
  const scaleS1 = useTransform(scrollYProgress, [0, 0.22], [1, 0.95]);

  // Section 2 Transforms (22% to ~50%)
  const opacityS2 = useTransform(scrollYProgress, [0.2, 0.28, 0.42, 0.5], [0, 1, 1, 0]);
  const yS2 = useTransform(scrollYProgress, [0.2, 0.28, 0.42, 0.5], [80, 0, 0, -80]);
  const scaleS2 = useTransform(scrollYProgress, [0.2, 0.28], [0.95, 1]);

  // Section 3 Transforms (50% to ~85%)
  const opacityS3 = useTransform(scrollYProgress, [0.48, 0.56, 0.78, 0.85], [0, 1, 1, 0]);
  const yS3 = useTransform(scrollYProgress, [0.48, 0.56, 0.78, 0.85], [80, 0, 0, -80]);
  const scaleS3 = useTransform(scrollYProgress, [0.48, 0.56], [0.95, 1]);

  // Global helper overlays
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const scrollIndicatorY = useTransform(scrollYProgress, [0, 0.1], [0, 20]);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 font-sans">
      {/* Sticky container matching viewport height */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between p-6 md:p-12 overflow-hidden">
        
        {/* Header Tags (Static overlay for branding) */}
        <div className="flex justify-between items-start w-full text-xs uppercase tracking-[0.25em] text-neutral-400 font-mono">
          <div>
            <span className="text-accentBlue font-bold">PORTFOLIO</span> v2.6
          </div>
          <div className="text-right hidden sm:block">
            STORYTELLING / CANVAS GLIDE
          </div>
        </div>

        {/* SECTION 1: Welcome Banner (Centered) */}
        <motion.div 
          style={{ opacity: opacityS1, y: yS1, scale: scaleS1 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
        >
          <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-accentBlue animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">Available for projects</span>
          </div>
          <h2 className="text-5xl sm:text-7xl md:text-9xl font-black uppercase tracking-tighter text-gradient leading-none">
            SUPRIYA
          </h2>
          <p className="text-sm sm:text-lg md:text-xl font-light tracking-[0.4em] uppercase text-neutral-400 mt-4 max-w-lg">
            Software Engineer
          </p>
          <p className="text-xs font-mono text-neutral-600 tracking-[0.2em] mt-8 uppercase">
            Scroll to begin
          </p>
        </motion.div>

        {/* SECTION 2: Core Philosophy (Left Aligned) */}
        <motion.div 
          style={{ opacity: opacityS2, y: yS2, scale: scaleS2 }}
          className="absolute inset-x-6 md:inset-x-24 bottom-1/3 md:bottom-auto md:top-1/3 flex flex-col items-start justify-center max-w-2xl"
        >
          <span className="text-accentBlue font-mono text-xs uppercase tracking-[0.3em] mb-4">
            — Core Capability
          </span>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-tight text-white leading-tight">
            I BUILD SCALABLE SOFTWARE.
          </h2>
          <p className="text-neutral-400 text-sm md:text-lg font-light tracking-wide mt-4 max-w-md">
            Crafting full-stack solutions that solve real-world problems with clean code and modern technologies.
          </p>
        </motion.div>

        {/* SECTION 3: Bridge Statement (Right Aligned) */}
        <motion.div 
          style={{ opacity: opacityS3, y: yS3, scale: scaleS3 }}
          className="absolute inset-x-6 md:inset-x-24 bottom-1/3 md:bottom-auto md:top-1/3 flex flex-col items-end text-right justify-center ml-auto max-w-2xl"
        >
          <span className="text-accentPurple font-mono text-xs uppercase tracking-[0.3em] mb-4">
            03 / Philosophy
          </span>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-tight text-white leading-tight">
            REACT. NODE.JS. IMPACT.
          </h2>
          <p className="text-neutral-400 text-sm md:text-lg font-light tracking-wide mt-4 max-w-md ml-auto">
            From wireframes to production — I transform ideas into responsive, performant applications that users love.
          </p>
        </motion.div>

        {/* Footer info & Scroll Indicator */}
        <div className="flex justify-between items-end w-full">
          <div className="text-left font-mono text-[10px] text-neutral-500">
            LAT: 28.6139° N / LONG: 77.2090° E
          </div>
          
          {/* Scroll Indicator */}
          <motion.div 
            style={{ opacity: scrollIndicatorOpacity, y: scrollIndicatorY }}
            className="flex flex-col items-center gap-2 mx-auto pb-4"
          >
            <div className="w-6 h-10 rounded-full border border-neutral-700 p-1 flex justify-center">
              <motion.div 
                animate={{ 
                  y: [0, 12, 0],
                  opacity: [1, 0.2, 1]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-1.5 h-1.5 rounded-full bg-accentBlue" 
              />
            </div>
            <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-neutral-500">
              Scroll Down
            </span>
          </motion.div>
          
          <div className="text-right font-mono text-[10px] text-neutral-500">
            © {new Date().getFullYear()} — SUPRIYA
          </div>
        </div>

      </div>
    </div>
  );
}
