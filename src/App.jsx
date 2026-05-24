import React, { useRef, useState } from 'react';
import ScrollyCanvas from './components/ScrollyCanvas';
import Overlay from './components/Overlay';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';

function App() {
  const scrollContainerRef = useRef(null);
  const [loadingComplete, setLoadingComplete] = useState(false);

  return (
    <main className="relative bg-darkBg text-white selection:bg-accentBlue selection:text-darkBg w-full min-h-screen">
      {/* Scrollytelling canvas section */}
      <div ref={scrollContainerRef} className="relative w-full">
        <ScrollyCanvas onLoadingComplete={() => setLoadingComplete(true)} />
        {loadingComplete && <Overlay containerRef={scrollContainerRef} />}
      </div>

      {/* About section with profile photo */}
      <About />

      {/* Experience & Education */}
      <Experience />

      {/* Data Analyst Projects */}
      <Projects />

      {/* Certifications & Achievements */}
      <Certifications />

      {/* Contact Form with EmailJS */}
      <Contact />
    </main>
  );
}

export default App;

