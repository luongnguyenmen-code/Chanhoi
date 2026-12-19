import React, { useEffect, useRef, useState } from'react';
import { siteConfig } from'../config/siteConfig';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!siteConfig.meta.enableCustomCursor) return undefined;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return undefined;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform =`translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target;
      const isInteractive =
        target instanceof Element &&
        Boolean(target.closest('a, button, input, textarea, [role="button"], [data-cursor="pointer"]'));
      setHovering(isInteractive);
    };

    const onMouseDown = () => setClicking(true);
    const onMouseUp = () => setClicking(false);
    const onMouseLeave = () => setVisible(false);

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;

      if (ringRef.current) {
        ringRef.current.style.transform =`translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(animateRing);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[100] transition-opacity duration-200 ${
        visible?'opacity-100':'opacity-0'
      }`}
      aria-hidden="true"
    >
      {/* Crisp trailing tactical ring (no glow blur) */}
      <div ref={ringRef} className="fixed left-0 top-0 will-change-transform">
        <div
          className={`-ml-3.5 -mt-3.5 h-7 w-7 rounded-full border transition-transform duration-150 ${
            hovering
              ?'scale-125 border-[var(--accent-primary)] bg-[var(--accent-soft)]'
              :'border-slate-900/45'
          } ${clicking?'scale-90':''}`}
        />
      </div>

      {/* Crisp center dot */}
      <div ref={dotRef} className="fixed left-0 top-0 will-change-transform">
        <div
          className={`-ml-1 -mt-1 h-2 w-2 rounded-full transition-transform duration-150 ${
            clicking?'scale-125':'scale-100'
          }`}
          style={{ backgroundColor:'var(--accent-primary)' }}
        />
      </div>
    </div>
  );
}
