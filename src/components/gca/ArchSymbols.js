export function ArchNorthIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 2v20M2 12h20" strokeOpacity="0.35" />
      <polygon points="12,4 15,12 12,10 9,12" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ArchCompassIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <circle cx="12" cy="5" r="2" />
      <path d="M12 2v1M10.5 6.5 5 21M13.5 6.5 19 21M7 15h10" />
      <path d="M12 13v4" strokeDasharray="2 2" />
    </svg>
  );
}

export function ArchSetSquareIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <polygon points="3,20 21,20 3,4" />
      <polygon points="7,16 13,16 7,10.5" />
      <path d="M6 20v-2M9 20v-2M12 20v-2M15 20v-2M18 20v-2" />
    </svg>
  );
}

export function ArchPlanIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" />
      <path d="M3 10h9v11M12 14h9M12 3v4" />
      <path d="M15 10a4 4 0 0 1 4 4" strokeDasharray="2 2" />
    </svg>
  );
}

export function ArchDimensionIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <path d="M4 12h16M4 7v10M20 7v10" />
      <path d="M2 14l4-4M18 14l4-4" />
    </svg>
  );
}

export function ArchSectionCutIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <path d="M3 12h18" strokeDasharray="4 2" />
      <path d="M5 7v10M19 7v10" />
      <polygon points="5,4 8,7 2,7" fill="currentColor" stroke="none" />
      <polygon points="19,4 22,7 16,7" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ArchAxisCross({ className = 'h-3 w-3' }) {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2" className={className} aria-hidden="true">
      <path d="M6 0v12M0 6h12" />
    </svg>
  );
}

export function ArchScaleBar({ label = 'ESC. 1:100 · BOGOTÁ D.C.' }) {
  return (
    <div className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] opacity-80 select-none">
      <span className="inline-flex h-2 w-16 border border-current">
        <span className="w-1/4 bg-current" />
        <span className="w-1/4 bg-transparent" />
        <span className="w-1/4 bg-current" />
        <span className="w-1/4 bg-transparent" />
      </span>
      <span>{label}</span>
    </div>
  );
}
