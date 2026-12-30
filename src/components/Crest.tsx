/** Invented crest for the fictional Oakmere University: an oak leaf over an open book and a key. */
export function Crest({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.12} viewBox="0 0 100 112" role="img" aria-label="Oakmere University crest">
      <path d="M8 8h84v52c0 24-18 39-42 46C26 99 8 84 8 60z" fill="#25594a" />
      <path d="M14 14h72v46c0 20-15 33-36 40-21-7-36-20-36-40z" fill="none" stroke="#e2ede7" strokeWidth="2" />
      <path d="M50 20c5 2 5 6 3 8 6-2 9 2 6 6 6 1 6 7 0 8 3 4-1 8-6 6l-3 4-3-4c-5 2-9-2-6-6-6-1-6-7 0-8-3-4 0-8 6-6-2-2-2-6 3-8z" fill="#d8b96a" />
      <path d="M50 58c-8-6-18-6-26-3v19c8-3 18-3 26 3 8-6 18-6 26-3V55c-8-3-18-3-26 3z" fill="#fff" />
      <path d="M50 58v19" stroke="#25594a" strokeWidth="2" />
      <g fill="none" stroke="#d8b96a" strokeWidth="3.5" strokeLinecap="round">
        <circle cx="40" cy="87" r="5" />
        <path d="M45 87h20m-6 0v6m6-6v5" />
      </g>
    </svg>
  );
}

/** `compact` drops "University" on phones, where the bar also holds buttons. */
export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Crest size={36} />
      <span className="leading-tight">
        <span className="block font-bold">Oakmere<span className={compact ? "max-sm:hidden" : undefined}> University</span></span>
        <span className="block text-sm text-muted">Student portal</span>
      </span>
    </span>
  );
}
