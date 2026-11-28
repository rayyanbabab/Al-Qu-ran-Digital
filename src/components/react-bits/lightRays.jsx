'use client';

import React from 'react';

/**
 * LightRays - React Bits (Ultra-Lightweight Spiritual Edition)
 * Ambient Islamic illumination rays rendered with pure CSS gradients.
 * 0% JavaScript runtime overhead, zero external dependencies.
 */
export const LightRays = ({
  className = '',
  color = 'rgba(16, 185, 129, 0.12)', // Subtle emerald glow
  raysColor = 'rgba(245, 158, 11, 0.08)', // Subtle gold beam
}) => {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {/* Central Ambient Glow */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-72 rounded-full blur-3xl opacity-60"
        style={{
          background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        }}
      />
      {/* Subtle Ethereal Rays */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[160%] sm:w-[120%] h-96 opacity-40 blur-xl"
        style={{
          background: `conic-gradient(from 180deg at 50% 0%, 
            transparent 0deg, 
            ${raysColor} 15deg, 
            transparent 30deg, 
            ${color} 45deg, 
            transparent 60deg,
            ${raysColor} 75deg,
            transparent 90deg,
            ${color} 105deg,
            transparent 120deg,
            ${raysColor} 135deg,
            transparent 150deg,
            ${color} 165deg,
            transparent 180deg
          )`,
        }}
      />
    </div>
  );
};

export default LightRays;
