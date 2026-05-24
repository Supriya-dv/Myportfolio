import React from 'react';
import { motion } from 'framer-motion';

const CERTIFICATIONS = [
  {
    id: 1,
    title: 'Web Development Internship Certificate',
    issuer: 'BITS Tensor',
    date: '2023',
    icon: '🌐',
    accentColor: '#8a2be2',
    credentialUrl: '#',
  },
  {
    id: 2,
    title: 'Data Analytics with Python',
    issuer: 'Coursera',
    date: '2024',
    icon: '🐍',
    accentColor: '#39ff14',
    credentialUrl: '#',
  },
  {
    id: 3,
    title: 'Oracle Data Science Foundations',
    issuer: 'Oracle',
    date: '2025',
    icon: '🔷',
    accentColor: '#00f0ff',
    credentialUrl: '#',
  },
  {
    id: 4,
    title: 'Oracle Cloud Infrastructure AI Foundations',
    issuer: 'Oracle',
    date: '2025',
    icon: '☁️',
    accentColor: '#FF9900',
    credentialUrl: '#',
  },
];

const ACHIEVEMENTS = [
  {
    title: 'Smart India Hackathon (SIH)',
    desc: 'Qualified Internal Rounds in 2024 and 2025',
    icon: '🏆',
    color: '#FFD700',
  },
  {
    title: 'National Level Tech Fest 2025',
    desc: 'Dashboard Presentation at National Level Competition',
    icon: '🎯',
    color: '#00f0ff',
  },
  {
    title: 'B.Tech CGPA 8.7',
    desc: 'Consistent academic excellence in Computer Science',
    icon: '🎓',
    color: '#39ff14',
  },
];

const CheckIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const LinkIcon = () => (
  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

export default function Certifications() {
  return (
    <section className="relative w-full bg-darkBg py-28 px-6 md:py-40 md:px-12 overflow-hidden border-t border-white/5">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-accentBlue/4 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-24"
        >
          <span className="text-accentBlue font-mono text-xs uppercase tracking-[0.35em] block mb-4">// Credentials</span>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight text-white leading-none">
            CERTIFICATIONS<br />&amp; ACHIEVEMENTS
          </h2>
          <div className="mt-8 h-[1px] w-full bg-gradient-to-r from-accentGreen/40 via-accentBlue/20 to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* ── Certifications Grid ── */}
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-neutral-500 mb-6">Certifications</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CERTIFICATIONS.map((cert, i) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-card rounded-2xl p-5 flex flex-col gap-3 group"
                >
                  {/* Top row */}
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-2xl">{cert.icon}</span>
                    <a
                      href={cert.credentialUrl}
                      className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-neutral-500 hover:text-white transition-colors duration-200 mt-0.5"
                    >
                      View <LinkIcon />
                    </a>
                  </div>

                  {/* Title */}
                  <h4 className="text-sm font-bold text-white leading-snug group-hover:text-accentBlue transition-colors duration-300">
                    {cert.title}
                  </h4>

                  {/* Footer */}
                  <div className="flex items-center justify-between mt-auto border-t border-white/5 pt-3">
                    <span className="text-[10px] font-mono uppercase tracking-wider" style={{ color: cert.accentColor }}>
                      {cert.issuer}
                    </span>
                    <span className="text-[10px] font-mono text-neutral-500">{cert.date}</span>
                  </div>

                  {/* Verified badge */}
                  <div className="flex items-center gap-1.5">
                    <span className="flex items-center justify-center w-4 h-4 rounded-full" style={{ background: `${cert.accentColor}20`, color: cert.accentColor }}>
                      <CheckIcon />
                    </span>
                    <span className="text-[10px] font-mono text-neutral-500">Verified</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── Achievements ── */}
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-neutral-500 mb-6">Achievements</p>
            <div className="flex flex-col gap-5">
              {ACHIEVEMENTS.map((ach, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-card rounded-2xl p-6 flex items-start gap-5 group"
                >
                  {/* Icon circle */}
                  <div
                    className="w-12 h-12 rounded-full shrink-0 flex items-center justify-center text-2xl border"
                    style={{ borderColor: `${ach.color}30`, background: `${ach.color}10` }}
                  >
                    {ach.icon}
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white mb-1 group-hover:text-accentBlue transition-colors duration-300">
                      {ach.title}
                    </h4>
                    <p className="text-xs text-neutral-400 font-light leading-relaxed">{ach.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
