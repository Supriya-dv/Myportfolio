import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PROJECTS = [
  {
    id: 1,
    number: '01',
    title: 'Placement Management System',
    category: 'Full-Stack Development',
    description:
      'Built a full-stack platform to manage campus placements with secure student and recruiter workflows. Developed RESTful backend using Express.js and optimized MongoDB queries for faster load times. Improved performance using efficient API routing and state management.',
    image: '/projects/project_ecommerce.png',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'REST API'],
    metrics: [
      { label: 'Response Time', value: '<200ms' },
      { label: 'API Endpoints', value: '15+' },
      { label: 'Workflows', value: 'Dual' },
    ],
    accentColor: '#00f0ff',
    github: 'https://github.com/Supriya-dv/CPMC',
    demo: 'https://github.com/Supriya-dv/CPMC',
  },
  {
    id: 2,
    number: '02',
    title: 'UniLink - Networking Platform',
    category: 'Full-Stack Development',
    description:
      'Developed a networking platform connecting students and alumni based on shared interests and departments. Implemented profile creation, authentication, and Tinder-style swipe discovery system for exploring connections. Built responsive UI with React, Vite, and Tailwind CSS with modular component architecture.',
    image: '/projects/project_taskapp.png',
    tags: ['React.js', 'Vite', 'Tailwind CSS', 'Authentication', 'UI Design'],
    metrics: [
      { label: 'Build Time', value: '<60s' },
      { label: 'Components', value: '30+' },
      { label: 'Users', value: 'Scalable' },
    ],
    accentColor: '#39ff14',
    github: 'https://github.com/Supriya-dv/unilink',
    demo: 'https://github.com/Supriya-dv/unilink',
  },
  {
    id: 3,
    number: '03',
    title: 'Sentiment Analysis on Airline Reviews',
    category: 'Data Analysis & Visualization',
    description:
      'Performed sentiment classification on airline passenger review datasets using Python and Pandas. Created visual dashboards using Power BI and Matplotlib to analyze sentiment trends. Delivered comprehensive insights into customer satisfaction patterns and feedback themes from review data.',
    image: '/projects/project_api.png',
    tags: ['Python', 'Pandas', 'Power BI', 'Matplotlib', 'Data Analysis'],
    metrics: [
      { label: 'Datasets', value: 'Multiple' },
      { label: 'Visualizations', value: '10+' },
      { label: 'Insights', value: 'Detailed' },
    ],
    accentColor: '#8a2be2',
    github: 'https://github.com/Supriya-dv/sentiment-analysis-airlines',
    demo: 'https://github.com/Supriya-dv/sentiment-analysis-airlines',
  },
  {
    id: 4,
    number: '04',
    title: 'Capability Map',
    category: 'Tools & Visualization',
    description:
      'Interactive capability map visualizing technical skills and expertise areas. Explore the interactive visualization to see skill clusters and learning priorities.',
    // no image to avoid placeholders
    tags: ['Visualization', 'React', 'D3'],
    metrics: [
      { label: 'View', value: 'Interactive' },
      { label: 'Source', value: 'GitHub' },
      { label: 'Hosted', value: 'Vercel' },
    ],
    accentColor: '#00f0ff',
    github: 'https://github.com/shanus0007/CapabilityGap',
    demo: 'https://capability-gap.vercel.app/',
  },
];

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);

const LinkIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

export default function Projects() {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="relative w-full bg-darkBg py-28 px-6 md:py-40 md:px-12 overflow-hidden border-t border-white/5">

      {/* Background glow blobs */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] rounded-full bg-accentBlue/5 blur-[140px] pointer-events-none -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-accentPurple/5 blur-[120px] pointer-events-none translate-x-1/3" />

      <div className="max-w-7xl mx-auto">

        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 md:mb-28"
        >
          <span className="text-accentBlue font-mono text-xs uppercase tracking-[0.35em] block mb-4">
            // Selected Work
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight text-white leading-none">
              SOFTWARE<br/>PROJECTS
            </h2>
            <p className="text-neutral-400 font-light text-sm md:text-base max-w-xs md:text-right">
              Real-world full-stack and frontend projects building scalable applications with modern web technologies.
            </p>
          </div>
          {/* Separator line */}
          <div className="mt-10 h-[1px] w-full bg-gradient-to-r from-accentBlue/40 via-accentPurple/20 to-transparent" />
        </motion.div>

        {/* ── Project Cards ── */}
        <div className="flex flex-col gap-8 md:gap-6">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
              className="group glass-card rounded-2xl overflow-hidden relative"
              style={{ '--accent': project.accentColor }}
            >
              <div className="p-8 md:p-10 flex flex-col justify-between gap-6">
                {/* Number watermark */}
                <span className="absolute top-4 right-5 text-[40px] md:text-[80px] font-black text-white/4 leading-none select-none z-0">
                  {project.number}
                </span>
                {/* Category Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span
                    className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full border backdrop-blur-md"
                    style={{ borderColor: `${project.accentColor}40`, color: project.accentColor, background: `${project.accentColor}15` }}
                  >
                    {project.category}
                  </span>
                </div>

                  {/* Title */}
                  <div>
                    <h3
                      className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white mb-3 transition-colors duration-300"
                      style={{ color: hovered === project.id ? project.accentColor : 'white' }}
                    >
                      {project.title}
                    </h3>
                    <p className="text-neutral-400 text-sm font-light leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Metrics row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="flex flex-col gap-1 p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                        <span className="text-xl font-black" style={{ color: project.accentColor }}>{m.value}</span>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">{m.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono tracking-wider px-2.5 py-1 rounded-full border border-white/8 bg-white/[0.03] text-neutral-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4 pt-2 border-t border-white/5">
                    <a
                      href={project.github}
                      className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-500 hover:text-white transition-colors duration-300"
                    >
                      <GithubIcon /> GitHub
                    </a>
                    <a
                      href={project.demo}
                      className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider transition-colors duration-300 ml-auto"
                      style={{ color: project.accentColor }}
                    >
                      View Project <LinkIcon />
                    </a>
                  </div>
              </div>

              {/* Bottom accent bar on hover */}
              <motion.div
                className="h-[2px] w-0 group-hover:w-full transition-all duration-700 ease-out"
                style={{ background: `linear-gradient(90deg, ${project.accentColor}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>

        {/* ── Footer CTA ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-24 flex flex-col items-center gap-4 text-center"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-accentBlue to-transparent" />
          <p className="text-xs font-mono tracking-[0.4em] uppercase text-neutral-500">
            Want to see more?
          </p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="mt-2 flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-darkBg text-xs font-bold uppercase tracking-widest hover:bg-accentBlue transition-all duration-300 shadow-lg"
          >
            <GithubIcon /> View GitHub Profile
          </a>
        </motion.div>

      </div>
    </section>
  );
}
