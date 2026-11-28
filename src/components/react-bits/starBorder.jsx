'use client';

import React from 'react';

/**
 * StarBorder - React Bits (Ultra-Lightweight Edition)
 * A rotating soft orbital glow beam running entirely on the GPU compositor thread.
 */
export const StarBorder = ({
  children,
  className = '',
  color = '#10b981', // Emerald theme
  speed = '6s',
  borderWidth = 1.5,
  as: Component = 'div',
  ...props
}) => {
  return (
    <Component
      className={`relative p-[1.5px] overflow-hidden rounded-xl ${className}`}
      {...props}
    >
      {/* Rotating GPU beam */}
      <div
        className="absolute w-[300%] h-[300%] -top-[100%] -left-[100%] pointer-events-none animate-star-beam"
        style={{
          background: `conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 320deg, ${color} 360deg)`,
          animationDuration: speed,
        }}
        aria-hidden="true"
      />
      {/* Content wrapper */}
      <div className="relative z-10 w-full h-full rounded-[inherit] bg-base-100">
        {children}
      </div>
    </Component>
  );
};

export default StarBorder;
