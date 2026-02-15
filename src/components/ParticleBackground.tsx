import { useEffect, useRef, memo, useCallback, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
}

const ParticleBackground = memo(() => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationRef = useRef<number>();
  const lastFrameTime = useRef<number>(0);
  const FPS = 30; // Limit to 30fps for performance
  const frameInterval = 1000 / FPS;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const getIsLight = () => document.documentElement.classList.contains('light');
    if (!ctx) return;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio, 1.5); // Limit DPR
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
    };

    const createParticles = () => {
      const particles: Particle[] = [];
      // Reduced particle count for better performance
      const particleCount = Math.min(40, Math.floor((window.innerWidth * window.innerHeight) / 25000));
      
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          size: Math.random() * 1.5 + 0.5,
        });
      }
      particlesRef.current = particles;
    };

    const drawParticles = (timestamp: number) => {
      // Throttle to target FPS
      const elapsed = timestamp - lastFrameTime.current;
      if (elapsed < frameInterval) {
        animationRef.current = requestAnimationFrame(drawParticles);
        return;
      }
      lastFrameTime.current = timestamp - (elapsed % frameInterval);

      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);
      
      const particles = particlesRef.current;
      const mouse = mouseRef.current;

      // Batch draw calls for better performance
      const isLight = getIsLight();
      ctx.fillStyle = isLight ? 'rgba(0, 150, 200, 0.4)' : 'rgba(0, 200, 255, 0.35)';
      ctx.beginPath();
      
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > height) particle.vy *= -1;

        ctx.moveTo(particle.x + particle.size, particle.y);
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      });
      ctx.fill();

      // Draw connections with reduced check distance
      ctx.strokeStyle = isLight ? 'rgba(0, 150, 200, 0.15)' : 'rgba(0, 200, 255, 0.12)';
      ctx.lineWidth = isLight ? 0.8 : 0.5;
      ctx.beginPath();
      
      for (let i = 0; i < particles.length; i++) {
        const particle = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < 12000) { // 110px squared, reduced from 150
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);
          }
        }

        // Mouse interaction with reduced distance
        const mdx = particle.x - mouse.x;
        const mdy = particle.y - mouse.y;
        const mouseDistSq = mdx * mdx + mdy * mdy;
        
        if (mouseDistSq < 25000) { // 158px squared, reduced from 200
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(mouse.x, mouse.y);
        }
      }
      ctx.stroke();

      animationRef.current = requestAnimationFrame(drawParticles);
    };

    // Throttled mouse handler
    let mouseThrottleTimeout: NodeJS.Timeout | null = null;
    const handleMouseMove = (e: MouseEvent) => {
      if (mouseThrottleTimeout) return;
      mouseThrottleTimeout = setTimeout(() => {
        mouseRef.current = { x: e.clientX, y: e.clientY };
        mouseThrottleTimeout = null;
      }, 16);
    };

    resizeCanvas();
    createParticles();
    animationRef.current = requestAnimationFrame(drawParticles);

    // Debounced resize handler
    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        resizeCanvas();
        createParticles();
      }, 150);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0"
        style={{ opacity: 0.5, willChange: 'transform' }}
      />
      {/* Static gradient overlays - no animation */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-gradient-cyan/8 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-gradient-purple/8 rounded-full blur-[80px]" />
      </div>
    </>
  );
});

ParticleBackground.displayName = 'ParticleBackground';

export default ParticleBackground;
