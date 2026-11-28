'use client';

import React, { useRef } from 'react';

/**
 * SpotlightCard - React Bits (Ultra-Lightweight Edition)
 * Zero React state re-renders during mouse movement.
 * Direct CSS variable injection for 60-120 FPS buttery smooth performance.
 */
export const SpotlightCard = ({
  children,
  className = '',
  spotlightColor = 'rgba(4, 120, 87, 0.12)', // Default soft emerald
  borderSpotlightColor = 'rgba(4, 120, 87, 0.3)',
  as: Component = 'div',
  ...props
}) => {
  const cardRef = useRef(null);

  const handlePointerMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--spotlight-x', `${x}px`);
    cardRef.current.style.setProperty('--spotlight-y', `${y}px`);
    cardRef.current.style.setProperty('--spotlight-opacity', '1');
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--spotlight-opacity', '0');
  };

  return (
    <Component
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden ${className}`}
      style={{
        '--spotlight-color': spotlightColor,
        '--spotlight-border-color': borderSpotlightColor,
        '--spotlight-opacity': '0',
      }}
      {...props}
    >
      {/* Interactive Radial Spotlight Overlay */}
      <div
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300 z-10"
        style={{
          opacity: 'var(--spotlight-opacity, 0)',
          background: `radial-gradient(400px circle at var(--spotlight-x, -999px) var(--spotlight-y, -999px), var(--spotlight-color), transparent 75%)`,
        }}
        aria-hidden="true"
      />
      {children}
    </Component>
  );
};

export default SpotlightCard;
