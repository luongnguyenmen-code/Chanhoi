import React, { useEffect, useRef, useState } from'react';
import { siteConfig } from'../config/siteConfig';

const THEME_PALETTES = {
  chanhoi: ['#1F7A4C','#4ADE80','#D63A49'],
  coral: ['#D63A49','#F47280','#B45309'],
  sage: ['#0F766E','#34D399','#D63A49'],
  amber: ['#B45309','#F59E0B','#D63A49'],
};

export default function AtmosphereBackground({ agentTheme ='chanhoi' }) {
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid ||!siteConfig.meta.backgroundVideo) return;
    vid.muted = true;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch ==='function') {
      playPromise.catch(() => {
        // Autoplay policy fallback
      });
    }
  }, []);

  useEffect(() => {
    if (!siteConfig.meta.enableParticles) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768;
    const particleCount = isMobile? 14: 24;
    const colors = THEME_PALETTES[agentTheme] || THEME_PALETTES.chanhoi;

    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 3.4 + 1.8,
      speedY: Math.random() * 0.34 + 0.14,
      speedX: (Math.random() - 0.5) * 0.24,
      swayOffset: Math.random() * Math.PI * 2,
      swaySpeed: Math.random() * 0.012 + 0.007,
      opacity: Math.random() * 0.24 + 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const draw = () => {
      if (document.hidden) {
        animationId = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.swayOffset += p.swaySpeed;
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.swayOffset) * 0.22;

        if (p.y > height + 14) {
          p.y = -12;
          p.x = Math.random() * width;
        }
        if (p.x > width + 14) p.x = -12;
        if (p.x < -14) p.x = width + 12;

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [agentTheme]);

  const hasVideo = Boolean(siteConfig.meta.backgroundVideo) &&!videoFailed;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#F5F4F0]" aria-hidden="true">
      {/* Poster image while video loads */}
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center bg-no-repeat transition-opacity duration-700"
        style={{
          backgroundImage:`url('${siteConfig.meta.backgroundImage}')`,
          filter:'blur(3px) brightness(1.18)',
          opacity: hasVideo && videoReady? 0: 0.35,
        }}
      />

      {/* Seamless Looping Background Video softly veiled for airy light theme */}
      {hasVideo && (
        <video
          ref={videoRef}
          src={siteConfig.meta.backgroundVideo}
          poster={siteConfig.meta.backgroundImage}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          className={`absolute inset-0 h-full w-full scale-[1.02] object-cover transition-opacity duration-700 ${
            videoReady?'opacity-45':'opacity-0'
          }`}
          style={{ filter:'brightness(1.18) saturate(1.08)' }}
        />
      )}

      {/* Bright warm alabaster frosted scrim so UI stays airy & crisp */}
      <div className="absolute inset-0 bg-[#F5F4F0]/72 backdrop-blur-[2px]" />

      {/* Subtle Canvas Floating Motes */}
      {siteConfig.meta.enableParticles && (
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />
      )}
    </div>
  );
}
