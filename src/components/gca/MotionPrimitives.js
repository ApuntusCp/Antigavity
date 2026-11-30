'use client';

import { useEffect, useRef, useState } from 'react';

export function RevealOnScroll({ children, className = '', delayMs = 0, intensity = 'soft' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(intensity === 'off');

  useEffect(() => {
    if (intensity === 'off') {
      setVisible(true);
      return;
    }
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [intensity]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 16px, 0)',
        transition:
          intensity === 'off'
            ? 'none'
            : `opacity 480ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 520ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
        willChange: visible ? 'auto' : 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
}

export function BlueprintLineDraw({ className = '', intensity = 'soft' }) {
  const ref = useRef(null);
  const [drawn, setDrawn] = useState(intensity === 'off');

  useEffect(() => {
    if (intensity === 'off') {
      setDrawn(true);
      return;
    }
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setDrawn(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setDrawn(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [intensity]);

  return (
    <div ref={ref} aria-hidden="true" className={`h-[2px] w-full overflow-hidden bg-[var(--glass-border)] ${className}`}>
      <div
        className="h-full w-full origin-left bg-[var(--accent-gold)]"
        style={{
          transform: drawn ? 'scaleX(1)' : 'scaleX(0)',
          transition: intensity === 'off' ? 'none' : 'transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />
    </div>
  );
}
