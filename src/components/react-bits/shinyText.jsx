'use client';

import React from 'react';

/**
 * ShinyText - React Bits (Ultra-Lightweight Edition)
 * Pure CSS GPU compositor animation with background-clip: text.
 * Zero JavaScript execution overhead during animation.
 */
export const ShinyText = ({
  children,
  className = '',
  speed = 4,
  variant = 'gold', // 'gold' | 'emerald' | 'subtle'
}) => {
  const variantStyles = {
    gold: {
      backgroundImage:
        'linear-gradient(120deg, currentColor 25%, #f59e0b 50%, currentColor 75%)',
    },
    emerald: {
      backgroundImage:
        'linear-gradient(120deg, currentColor 25%, #10b981 50%, currentColor 75%)',
    },
    subtle: {
      backgroundImage:
        'linear-gradient(120deg, currentColor 25%, rgba(255,255,255,0.9) 50%, currentColor 75%)',
    },
  };

  const selected = variantStyles[variant] || variantStyles.gold;

  return (
    <span
      className={`inline-block bg-[length:200%_100%] bg-clip-text text-transparent animate-quran-shimmer ${className}`}
      style={{
        ...selected,
        WebkitBackgroundClip: 'text',
        animationDuration: `${speed}s`,
        animationTimingFunction: 'linear',
        animationIterationCount: 'infinite',
      }}
    >
      {children}
    </span>
  );
};

export default ShinyText;
