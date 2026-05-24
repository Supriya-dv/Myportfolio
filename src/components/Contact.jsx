import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';

// ──────────────────────────────────────────────────────────
// 🔧 SETUP: Replace these with your actual EmailJS credentials
// Sign up free at https://www.emailjs.com/
// ──────────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = 'service_x2tsb5s';
const EMAILJS_TEMPLATE_ID = 'template_pjtmjsl';
const EMAILJS_PUBLIC_KEY  = 'Mvb44_6dk_cff505N';

const CONTACT_ITEMS = [
  {
    label: 'Email',
    value: 'supriyassmp003@gmail.com',
    href: 'mailto:supriyassmp003@gmail.com',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
  },
  {
    label: 'Phone',
    value: '+91-8406029282',
    href: 'tel:+918406029282',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10a16 16 0 0 0 6.06 6.06l.93-.93a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
  },
  {
    label: 'Location',
    value: 'Mullana, Haryana, India',
    href: '#',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
  },
  {
    label: 'GitHub',
    value: 'github.com/Supriya-dv',
    href: 'https://github.com/Supriya-dv',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
        <path d="M9 18c-4.51 2-5-2-7-2"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/supriya-singh',
    href: 'https://www.linkedin.com/in/supriya-singh-15034b2a4/',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
];

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
    }
  };

  const inputClass = `
    w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3.5 text-sm text-white
    placeholder:text-neutral-600 font-light
    focus:outline-none focus:border-accentBlue/60 focus:bg-white/[0.05]
    transition-all duration-300
  `;

  return (
    <section id="contact" className="relative w-full bg-darkBg py-28 px-6 md:py-40 md:px-12 overflow-hidden border-t border-white/5">
      {/* Glow blobs */}
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[400px] rounded-full bg-accentBlue/5 blur-[140px] pointer-events-none translate-y-1/2" />
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] rounded-full bg-accentPurple/5 blur-[130px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-24"
        >
          <span className="text-accentBlue font-mono text-xs uppercase tracking-[0.35em] block mb-4">// Get In Touch</span>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight text-white leading-none">
            LET'S<br />CONNECT
          </h2>
          <div className="mt-8 h-[1px] w-full bg-gradient-to-r from-accentBlue/40 via-accentPurple/20 to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">

          {/* ── LEFT: Contact Info ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <p className="text-neutral-400 font-light leading-relaxed text-sm">
              I'm currently <span className="text-white font-medium">open to new opportunities</span>. Whether it's a data analyst role, freelance project, or just a chat about data — feel free to reach out!
            </p>

            {/* Contact items */}
            <div className="flex flex-col gap-4 mt-4">
              {CONTACT_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-center text-neutral-400 group-hover:text-accentBlue group-hover:border-accentBlue/40 transition-all duration-300 shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 mb-0.5">{item.label}</p>
                    <p className="text-sm text-neutral-300 group-hover:text-white transition-colors duration-300">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Availability badge */}
            <div className="mt-6 flex items-center gap-3 px-4 py-3 rounded-xl border border-accentGreen/20 bg-accentGreen/5">
              <span className="w-2 h-2 rounded-full bg-accentGreen animate-pulse shrink-0" />
              <span className="text-xs font-mono text-accentGreen uppercase tracking-widest">Available for opportunities</span>
            </div>
          </motion.div>

          {/* ── RIGHT: Contact Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3"
          >
            <form ref={formRef} onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 flex flex-col gap-5">

              {/* Name + Email row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">Your Name</label>
                  <input
                    type="text" name="name" required
                    placeholder="Supriya Singh"
                    value={formData.name} onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">Email Address</label>
                  <input
                    type="email" name="email" required
                    placeholder="you@example.com"
                    value={formData.email} onChange={handleChange}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">Subject</label>
                <input
                  type="text" name="subject" required
                  placeholder="Job Opportunity / Collaboration / Hello!"
                  value={formData.subject} onChange={handleChange}
                  className={inputClass}
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">Message</label>
                <textarea
                  name="message" required rows={5}
                  placeholder="Tell me about the opportunity or project..."
                  value={formData.message} onChange={handleChange}
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-4 rounded-xl font-bold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60"
                style={{
                  background: status === 'success'
                    ? 'linear-gradient(135deg, #39ff14, #00c814)'
                    : 'linear-gradient(135deg, #00f0ff, #8a2be2)',
                  color: '#121212',
                }}
              >
                {status === 'sending' && (
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                  </svg>
                )}
                {status === 'idle'    && 'Send Message →'}
                {status === 'sending' && 'Sending...'}
                {status === 'success' && '✓ Message Sent!'}
                {status === 'error'   && 'Failed — Try Again'}
              </button>

              {/* Setup hint */}
              {EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID' && (
                <p className="text-center text-[10px] font-mono text-neutral-600">
                  ⚙️ Add your EmailJS credentials in Contact.jsx to enable sending
                </p>
              )}
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.4 }}
          className="mt-24 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs font-mono text-neutral-600">© {new Date().getFullYear()} Supriya Singh. All rights reserved.</p>
          <p className="text-xs font-mono text-neutral-600 tracking-widest uppercase">Data Analyst · Open to Work</p>
        </motion.div>

      </div>
    </section>
  );
}
