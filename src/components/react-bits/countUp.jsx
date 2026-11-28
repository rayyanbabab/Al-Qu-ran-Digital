'use client';

import React, { useEffect, useRef, useState } from 'react';

/**
 * CountUp - React Bits (Ultra-Lightweight Edition)
 * Uses requestAnimationFrame with easeOutExpo curve.
 * Automatically sleeps and stops RAF immediately after reaching target.
 */
export const CountUp = ({
  to,
  from = 0,
  duration = 1.2,
  delay = 0,
  className = '',
  decimals = 0,
  separator = '',
}) => {
  const [displayValue, setDisplayValue] = useState(from);
  const ref = useRef(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let rafId = null;
    let startTimestamp = null;
    const target = Number(to);
    const start = Number(from);

    const startCounting = () => {
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const elapsed = (timestamp - startTimestamp) / 1000;

        if (elapsed < delay) {
          rafId = requestAnimationFrame(step);
          return;
        }

        const progress = Math.min((elapsed - delay) / duration, 1);
        // Exponential ease-out curve for satisfying decelerating tick
        const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const current = start + (target - start) * ease;

        setDisplayValue(current);

        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          // Exactly target and sleep RAF completely
          setDisplayValue(target);
          hasAnimatedRef.current = true;
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimatedRef.current) {
          startCounting();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [to, from, duration, delay]);

  const formatted =
    displayValue.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, separator);

  return (
    <span ref={ref} className={className}>
      {formatted}
    </span>
  );
};

export default CountUp;
