'use client';

import { useEffect } from 'react';

export default function ArchitecturalCursorClick() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const handlePointerDown = (e) => {
      if (e.button !== 0) return;
      const pulse = document.createElement('span');
      pulse.className = 'gca-cursor-pulse';
      pulse.style.left = `${e.clientX}px`;
      pulse.style.top = `${e.clientY}px`;
      document.body.appendChild(pulse);
      window.setTimeout(() => {
        pulse.remove();
      }, 480);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  return null;
}
