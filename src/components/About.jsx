import React from 'react';
import { motion } from 'framer-motion';

const CHIPS = ['Full-Stack Developer', 'Frontend Expert', 'React & Node.js', 'Open to Work'];

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 60, damping: 14 } },
  };

  return (
    <section className="relative w-full bg-darkBg py-28 px-6 md:py-40 md:px-12 overflow-hidden border-t border-white/5">
      {/* Background glows */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-accentPurple/5 blur-[140px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-accentBlue/5 blur-[120px] pointer-events-none translate-x-1/3 translate-y-1/3" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center"
      >
        {/* ── LEFT: Photo with Premium Background ── */}
        <motion.div variants={fadeUp} className="flex justify-center lg:justify-end relative">
          {/* Background design elements */}
          <div className="absolute -inset-20 pointer-events-none">
            {/* Premium gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-accentBlue/15 via-transparent to-accentPurple/15 rounded-full blur-3xl" />
            
            {/* Animated geometric shapes */}
            <div className="absolute top-0 right-20 w-72 h-72 bg-gradient-to-br from-accentBlue/20 to-transparent rounded-full blur-2xl animate-pulse" />
            <div className="absolute -bottom-10 left-10 w-60 h-60 bg-gradient-to-tr from-accentPurple/15 to-transparent rounded-full blur-3xl" />
            
            {/* Grid pattern overlay */}
            <div className="absolute inset-0 opacity-5 bg-[linear-gradient(45deg,transparent_25%,rgba(68,68,68,.2)_25%,rgba(68,68,68,.2)_50%,transparent_50%,transparent_75%,rgba(68,68,68,.2)_75%,rgba(68,68,68,.2))] bg-[length:60px_60px]" />
          </div>

          <div className="relative group">
            {/* Multiple layered glow effects for depth */}
            <div className="absolute inset-0 rounded-full blur-3xl bg-accentBlue/40 scale-125 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="absolute inset-0 rounded-full blur-2xl bg-gradient-to-r from-accentBlue/30 via-accentPurple/20 to-transparent scale-110 pointer-events-none animate-pulse" />
            
            {/* Animated outer border glow */}
            <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-accentBlue via-accentPurple to-accentGreen opacity-60 blur-lg group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{
              animation: 'spin 8s linear infinite'
            }} />
            
            {/* Primary spinning gradient ring */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, #00f0ff 0%, #8a2be2 33%, #39ff14 66%, #00f0ff 100%)',
                padding: '5px',
                borderRadius: '9999px',
                animation: 'spin 12s linear infinite',
              }}
            >
              <div className="w-full h-full rounded-full bg-darkBg" />
            </div>

            {/* Secondary counter-rotating ring */}
            <div
              className="absolute inset-1.5 rounded-full"
              style={{
                background: 'conic-gradient(from 180deg, #39ff14, #8a2be2, #00f0ff)',
                padding: '2px',
                opacity: 0.5,
                animation: 'spin 15s linear infinite reverse',
              }}
            >
              <div className="w-full h-full rounded-full bg-transparent" />
            </div>

            {/* Main photo container with premium styling */}
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-[3px] border-white/30 shadow-2xl shadow-accentBlue/50 group-hover:shadow-accentBlue/70 transition-all duration-500">
              {/* Background gradient layers */}
              <div className="absolute inset-0 bg-gradient-to-br from-accentBlue/30 via-transparent to-accentPurple/30 pointer-events-none z-20" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none z-20" />
              
              {/* Photo with professional filters */}
              <img
                src="/supriya.jpg"
                alt="Supriya — Software Engineer"
                className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700 ease-out brightness-110 contrast-110 saturate-105"
              />
              
              {/* Professional vignette with soft edges */}
              <div className="absolute inset-0 rounded-full ring-inset ring-2 ring-white/15 shadow-inset pointer-events-none" />
              
              {/* Light leak effect top-left */}
              <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 rounded-full bg-white/10 blur-3xl pointer-events-none" />
              
              {/* Subtle highlight shimmer */}
              <div className="absolute top-2 right-2 w-1/4 h-1/4 rounded-full bg-white/15 blur-2xl pointer-events-none animate-pulse" />
            </div>

            {/* Premium animated status badge */}
            <motion.div
              animate={{ y: [0, -10, 0], rotateZ: [-1, 1, -1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-3 px-6 py-2.5 rounded-full bg-gradient-to-r from-darkBg via-darkBg to-accentBlue/20 border-2 border-accentBlue/60 backdrop-blur-xl shadow-2xl shadow-accentBlue/30 whitespace-nowrap hover:border-accentBlue hover:shadow-accentBlue/50 transition-all duration-300 z-30"
            >
              <motion.span 
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="w-3 h-3 rounded-full bg-gradient-to-r from-accentGreen to-accentBlue shadow-lg shadow-accentGreen/50"
              />
              <span className="text-xs font-mono tracking-widest uppercase text-neutral-100 font-semibold">Available for Work</span>
            </motion.div>

            {/* Corner accent decorations */}
            <div className="absolute -top-3 -right-3 w-10 h-10 border-3 border-accentBlue rounded-tr-3xl opacity-40 group-hover:opacity-100 transition-opacity duration-300 shadow-lg shadow-accentBlue/30" />
            <div className="absolute -bottom-3 -left-3 w-10 h-10 border-3 border-accentPurple rounded-bl-3xl opacity-40 group-hover:opacity-100 transition-opacity duration-300 shadow-lg shadow-accentPurple/30" />
            
            {/* Side accent lines */}
            <div className="absolute top-1/4 -right-8 w-16 h-1 bg-gradient-to-r from-transparent via-accentBlue to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-1/4 -left-8 w-16 h-1 bg-gradient-to-r from-transparent via-accentPurple to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </motion.div>

        {/* ── RIGHT: Info ── */}
        <div className="flex flex-col gap-8">
          {/* Label */}
          <motion.span variants={fadeUp} className="text-accentBlue font-mono text-xs uppercase tracking-[0.35em]">
            // About Me
          </motion.span>

          {/* Name */}
          <motion.h2
            variants={fadeUp}
            className="text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-none"
          >
            SUPRIYA
          </motion.h2>

          {/* Chips */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
            {CHIPS.map((chip) => (
              <span
                key={chip}
                className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full border border-white/10 bg-white/5 text-neutral-300"
              >
                {chip}
              </span>
            ))}
          </motion.div>

          {/* Bio */}
          <motion.p
            variants={fadeUp}
            className="text-neutral-400 text-base font-light leading-relaxed max-w-lg"
          >
          I'm a passionate <span className="text-white font-medium">Full-Stack Developer</span> who builds <span className="text-white font-medium">scalable, high-performance web applications</span>. I specialize in React, Node.js, and modern web technologies to create seamless user experiences and robust backend systems that solve real-world problems.
          </motion.p>

          {/* Skills section removed as requested */}

          {/* CTA links */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mt-2">
            <a
              href="/resume.pdf"
              download="Supriya_Resume.pdf"
              className="px-6 py-3 rounded-full border border-accentBlue text-accentBlue text-xs font-bold uppercase tracking-widest hover:bg-accentBlue hover:text-darkBg transition-all duration-300 flex items-center gap-2"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download Resume
            </a>
            <a
              href="mailto:supriya@example.com"
              className="px-6 py-3 rounded-full bg-white text-darkBg text-xs font-bold uppercase tracking-widest hover:bg-accentBlue transition-all duration-300"
            >
              Let's Connect
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Keyframe for the spinning ring */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
