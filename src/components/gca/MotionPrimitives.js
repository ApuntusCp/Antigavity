'use client';

import { useEffect, useRef, useState } from 'react';

function shouldReduceMotion(intensity) {
  if (intensity === 'off') return true;
  if (typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true;
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (conn?.saveData) return true;
  if (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4) {
    return intensity === 'subtle' ? false : false;
  }
  return false;
}

export function RevealOnScroll({ children, className = '', delayMs = 0, intensity = 'soft' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(intensity === 'off');
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const conn = navigator.connection;
    if (conn?.saveData) {
      document.documentElement.setAttribute('data-save-data', 'true');
    }
    if (shouldReduceMotion(intensity)) {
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
        for (const e of entries) {
          setInView(e.isIntersecting);
          if (e.isIntersecting) setVisible(true);
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [intensity]);

  return (
    <div
      ref={ref}
      data-in-view={inView ? 'true' : 'false'}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 16px, 0)',
        transition:
          intensity === 'off'
            ? 'none'
            : `opacity 460ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 500ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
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
    if (shouldReduceMotion(intensity)) {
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
          transition: intensity === 'off' ? 'none' : 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />
    </div>
  );
}
