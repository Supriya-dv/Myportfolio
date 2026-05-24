import React, { useEffect, useRef, useState } from 'react';
import { useScroll, useMotionValueEvent } from 'framer-motion';

const TOTAL_FRAMES = 90; // frame_00 to frame_89

export default function ScrollyCanvas({ onLoadingComplete }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  
  const currentIndexRef = useRef(0);
  const imagesRef = useRef([]);

  // 1. Preload Images
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages = [];

    // Create paths for frame_00_delay-0.067s.webp to frame_89_delay-0.067s.webp
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      const paddedIndex = String(i).padStart(2, '0');
      img.src = `/sequence/frame_${paddedIndex}_delay-0.067s.webp`;
      
      img.onload = () => {
        loadedCount++;
        const progress = Math.round((loadedCount / TOTAL_FRAMES) * 100);
        setLoadingProgress(progress);
        
        if (loadedCount === TOTAL_FRAMES) {
          setImages(loadedImages);
          imagesRef.current = loadedImages;
          setLoading(false);
          if (onLoadingComplete) onLoadingComplete();
          // Render initial frame
          renderCanvas(0);
        }
      };

      img.onerror = (e) => {
        console.warn(`Failed to load image frame: ${img.src}`, e);
        // Still count it towards progress to not block the site
        loadedCount++;
        const progress = Math.round((loadedCount / TOTAL_FRAMES) * 100);
        setLoadingProgress(progress);
        if (loadedCount === TOTAL_FRAMES) {
          setImages(loadedImages);
          imagesRef.current = loadedImages;
          setLoading(false);
          if (onLoadingComplete) onLoadingComplete();
          renderCanvas(0);
        }
      };

      loadedImages.push(img);
    }
  }, [onLoadingComplete]);

  // 2. Procedural Fallback drawing (rendered if WebP frames are missing/loading)
  const drawProceduralFallback = (ctx, width, height, index) => {
    // Clear Canvas with absolute dark background
    ctx.fillStyle = '#121212';
    ctx.fillRect(0, 0, width, height);

    // Math parameters based on scroll index
    const progress = index / TOTAL_FRAMES;
    const angle = progress * Math.PI * 2;
    const centerX = width / 2;
    const centerY = height / 2;
    const baseRadius = Math.min(width, height) * 0.28;

    // Awwwards-style background radial gradient glow
    const radialGlow = ctx.createRadialGradient(
      centerX, centerY, 5,
      centerX, centerY, baseRadius * 2
    );
    radialGlow.addColorStop(0, 'rgba(0, 240, 255, 0.08)');
    radialGlow.addColorStop(0.4, 'rgba(138, 43, 226, 0.04)');
    radialGlow.addColorStop(1, 'rgba(18, 18, 18, 0)');
    ctx.fillStyle = radialGlow;
    ctx.fillRect(0, 0, width, height);

    // Dynamic grid lines curving with scroll depth (matrix-like effect)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.015)';
    ctx.lineWidth = 1;
    const gridSize = 80;
    const offset = (index * 1.2) % gridSize;

    for (let x = offset; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = offset; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Outer thin circular ring
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(centerX, centerY, baseRadius, 0, Math.PI * 2);
    ctx.stroke();

    // Orbital Ring 1: Neon Blue (Horizontally rotating ellipse)
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let theta = 0; theta <= Math.PI * 2 + 0.1; theta += 0.05) {
      const rx = baseRadius * Math.cos(theta);
      const ry = baseRadius * Math.sin(theta) * Math.cos(angle * 0.7) * 0.3;
      // Rotate coordinates slightly
      const rotX = rx * Math.cos(0.4) - ry * Math.sin(0.4) + centerX;
      const rotY = rx * Math.sin(0.4) + ry * Math.cos(0.4) + centerY;
      if (theta === 0) ctx.moveTo(rotX, rotY);
      else ctx.lineTo(rotX, rotY);
    }
    ctx.stroke();

    // Orbital Ring 2: Neon Purple (Vertically rotating ellipse)
    ctx.strokeStyle = 'rgba(138, 43, 226, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let theta = 0; theta <= Math.PI * 2 + 0.1; theta += 0.05) {
      const rx = baseRadius * Math.cos(theta) * Math.sin(angle * 0.9) * 0.3;
      const ry = baseRadius * Math.sin(theta);
      // Rotate coordinates slightly
      const rotX = rx * Math.cos(-0.4) - ry * Math.sin(-0.4) + centerX;
      const rotY = rx * Math.sin(-0.4) + ry * Math.cos(-0.4) + centerY;
      if (theta === 0) ctx.moveTo(rotX, rotY);
      else ctx.lineTo(rotX, rotY);
    }
    ctx.stroke();

    // Rotating Core particle mesh
    const particleCount = 18;
    ctx.fillStyle = 'rgba(0, 240, 255, 0.8)';
    for (let p = 0; p < particleCount; p++) {
      const pAngle = (p / particleCount) * Math.PI * 2 + angle;
      const px = centerX + Math.cos(pAngle) * baseRadius * 0.9;
      const py = centerY + Math.sin(pAngle) * Math.sin(pAngle * 2) * baseRadius * 0.2;
      
      ctx.beginPath();
      ctx.arc(px, py, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Glowing Neon Center sphere
    ctx.shadowBlur = 25;
    ctx.shadowColor = '#00f0ff';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.beginPath();
    const pulseRadius = 16 + Math.sin(angle * 3) * 4;
    ctx.arc(centerX, centerY, pulseRadius, 0, Math.PI * 2);
    ctx.fill();
    
    // Clean shadow variables
    ctx.shadowBlur = 0;
  };

  // 3. Render image on canvas with object-fit: cover logic
  const renderCanvas = (index) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesRef.current[index];
    
    // Draw image if loaded, otherwise fall back to procedural orb rendering
    if (img && img.complete && img.naturalWidth !== 0) {
      // Clear Canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Cover calculations
      const imageWidth = img.width;
      const imageHeight = img.height;
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;

      // Find the scale ratio to cover the canvas
      const scale = Math.max(canvasWidth / imageWidth, canvasHeight / imageHeight);

      // Center the image
      const x = (canvasWidth / 2) - (imageWidth / 2) * scale;
      const y = (canvasHeight / 2) - (imageHeight / 2) * scale;
      const width = imageWidth * scale;
      const height = imageHeight * scale;

      ctx.drawImage(img, x, y, width, height);
    } else {
      drawProceduralFallback(ctx, canvas.width, canvas.height, index);
    }
    
    currentIndexRef.current = index;
  };

  // 3. Handle Sizing
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      renderCanvas(currentIndexRef.current);
    };

    window.addEventListener('resize', handleResize);
    // Set initial size
    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [images]); // Re-run when images are loaded to draw immediately

  // 4. Scroll Binding
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (loading || imagesRef.current.length === 0) return;
    
    // Map scroll progress (0 to 1) to frame index (0 to TOTAL_FRAMES - 1)
    const rawIndex = Math.floor(latest * TOTAL_FRAMES);
    const index = Math.min(TOTAL_FRAMES - 1, Math.max(0, rawIndex));
    
    if (index !== currentIndexRef.current) {
      // Use requestAnimationFrame for extra smooth scrolling rendering
      requestAnimationFrame(() => renderCanvas(index));
    }
  });

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-darkBg">
      {/* Sticky Canvas Viewport */}
      <div className="sticky top-0 left-0 h-screen w-full overflow-hidden z-0">
        <canvas 
          ref={canvasRef} 
          className="absolute top-0 left-0 w-full h-full block object-cover"
        />
        
        {/* Subtle dark vignette overlay for modern cinematography style */}
        <div className="absolute inset-0 bg-gradient-to-t from-darkBg via-transparent to-darkBg/60 pointer-events-none z-10" />
      </div>

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-darkBg z-50 flex flex-col items-center justify-center font-sans">
          <div className="relative flex flex-col items-center">
            {/* Spinning Neon Ring */}
            <div className="w-24 h-24 rounded-full border-2 border-neutral-800 border-t-accentBlue animate-spin mb-6" />
            <h1 className="text-3xl font-extrabold text-white tracking-widest uppercase">
              Supriya
            </h1>
            <p className="text-neutral-500 text-xs tracking-[0.3em] uppercase mt-2">
              Creative Portfolio
            </p>
            <div className="mt-8 text-lg font-mono text-accentBlue">
              {loadingProgress}%
            </div>
            <div className="w-48 h-[1px] bg-neutral-800 mt-3 relative overflow-hidden">
              <div 
                className="absolute top-0 left-0 h-full bg-accentBlue transition-all duration-300 ease-out"
                style={{ width: `${loadingProgress}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
