import React from 'react';
import { motion } from 'framer-motion';

const EXPERIENCES = [
  {
    id: 1,
    role: 'Data Analytics Intern',
    company: 'Techlive Solutions',
    period: 'May 2025 – July 2025',
    location: 'Remote',
    type: 'Internship',
    accentColor: '#00f0ff',
    bullets: [
      'Analyzed large datasets for fraud detection and customer sentiment insights using Python & Pandas.',
      'Prepared interactive BI dashboards and automated data cleaning workflows, reducing manual processing time by 40%.',
      'Delivered actionable insights to stakeholders through comprehensive data analysis and visualization.',
    ],
    tags: ['Python', 'Pandas', 'Power BI', 'SQL', 'Data Analysis'],
  },
  {
    id: 2,
    role: 'Web Development Intern',
    company: 'BITS Tensor',
    period: '2023',
    location: 'India',
    type: 'Internship',
    accentColor: '#8a2be2',
    bullets: [
      'Built and maintained full-stack web features using React.js and Node.js within an agile team environment.',
      'Developed RESTful APIs with Express.js and integrated MongoDB for scalable data storage and retrieval.',
      'Collaborated on responsive UI components and improved overall application performance and user experience.',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
  },
];

const EDUCATION = [
  {
    degree: 'B.Tech — Computer Science & Engineering',
    institution: 'Maharishi Markandeshwar Engineering College',
    period: '2023 – 2027',
    location: 'Mullana, India',
    grade: 'CGPA: 8.7',
  },
  {
    degree: 'Diploma — Computer Science & Engineering',
    institution: "Government Women's Polytechnic, Patna",
    period: '2021 – 2024',
    location: 'Patna, India',
    grade: 'CGPA: 8.78',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 60, damping: 14 } },
};

export default function Experience() {
  return (
    <section className="relative w-full bg-darkBg py-28 px-6 md:py-40 md:px-12 overflow-hidden border-t border-white/5">
      {/* Glow blobs */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full bg-accentPurple/5 blur-[130px] pointer-events-none translate-x-1/2" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full bg-accentBlue/5 blur-[120px] pointer-events-none -translate-x-1/2" />

      <div className="max-w-7xl mx-auto">

        {/* ── Section Label ── */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp}
          className="mb-16 md:mb-24"
        >
          <span className="text-accentBlue font-mono text-xs uppercase tracking-[0.35em] block mb-4">// Career</span>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight text-white leading-none">
            EXPERIENCE &<br />EDUCATION
          </h2>
          <div className="mt-8 h-[1px] w-full bg-gradient-to-r from-accentBlue/40 via-accentPurple/20 to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">

          {/* ── LEFT: Experience Timeline ── */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            {EXPERIENCES.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
                variants={fadeUp}
                transition={{ delay: i * 0.1 }}
                className="group glass-card rounded-2xl p-8 relative overflow-hidden"
              >
                {/* Left accent border */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl transition-all duration-500 group-hover:w-[4px]"
                  style={{ background: exp.accentColor }}
                />

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                  <div>
                    <h3 className="text-xl font-black uppercase tracking-tight text-white group-hover:text-accentBlue transition-colors duration-300">
                      {exp.role}
                    </h3>
                    <p className="text-base font-semibold mt-0.5" style={{ color: exp.accentColor }}>
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex flex-col items-start sm:items-end gap-1.5 shrink-0">
                    <span className="text-xs font-mono text-neutral-400">{exp.period}</span>
                    <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full border"
                      style={{ borderColor: `${exp.accentColor}40`, color: exp.accentColor, background: `${exp.accentColor}10` }}>
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="flex flex-col gap-2.5 mb-5">
                  {exp.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-neutral-400 font-light leading-relaxed">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: exp.accentColor }} />
                      {b}
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-mono tracking-wider px-2.5 py-1 rounded-full border border-white/8 bg-white/[0.03] text-neutral-400">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* ── RIGHT: Education ── */}
          <div className="flex flex-col gap-6">
            <motion.p
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeUp}
              className="text-xs font-mono uppercase tracking-[0.3em] text-neutral-500 mb-2"
            >
              Education
            </motion.p>
            {EDUCATION.map((edu, i) => (
              <motion.div
                key={i}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp}
                transition={{ delay: i * 0.12 }}
                className="glass-card rounded-2xl p-6 group"
              >
                <p className="text-xs font-mono uppercase tracking-widest text-accentBlue mb-2">{edu.period}</p>
                <h4 className="text-sm font-bold text-white leading-snug mb-1 group-hover:text-accentBlue transition-colors duration-300">
                  {edu.degree}
                </h4>
                <p className="text-xs text-neutral-400 font-light mb-3">{edu.institution}</p>
                <div className="flex items-center justify-between border-t border-white/5 pt-3">
                  <span className="text-[10px] font-mono text-neutral-500">{edu.location}</span>
                  <span className="text-xs font-black text-accentGreen">{edu.grade}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
