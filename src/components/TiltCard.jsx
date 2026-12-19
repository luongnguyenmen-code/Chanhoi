import React, { useRef, useState } from'react';

export default function TiltCard({ children, className ='', maxTilt = 3.5 }) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({
    transform:'perspective(1100px) rotateX(0deg) rotateY(0deg)',
    active: false,
  });

  const handleMouseMove = (e) => {
    if (window.innerWidth < 768 ||!window.matchMedia('(pointer: fine)').matches) return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((centerY - y) / centerY) * maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    setStyle({
      transform:`perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg)`,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform:'perspective(1100px) rotateX(0deg) rotateY(0deg)',
      active: false,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: style.transform,
        transition: style.active
          ?'transform 0.14s ease-out'
          :'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
        transformStyle:'preserve-3d',
      }}
      className={`relative ${className}`}
    >
      {children}
    </div>
  );
}
