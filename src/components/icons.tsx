const paths = {
  home: <><path d="M4 11.2 12 4.5l8 6.7" /><path d="M6 9.8V19h12V9.8" /><path d="M10 19v-5h4v5" /></>,
  courses: <><path d="M12 7c-2-1.4-4.6-1.7-8-1.5v12c3.4-.2 6 .1 8 1.5 2-1.4 4.6-1.7 8-1.5v-12C16.6 5.3 14 5.6 12 7z" /><path d="M12 7v12" /></>,
  results: <><path d="M6 4h9l3 3v13H6z" /><path d="m9 13.5 2 2 4-4.5" /></>,
  fees: <><path d="M4 6.5h16v11H4z" /><path d="M4 10.5h16M7.5 14.5H11" /></>,
  security: <><path d="M12 4l7 2.5V12c0 4-3 6.7-7 8-4-1.3-7-4-7-8V6.5z" /><path d="M12 10.5v3.5" /><circle cx="12" cy="10" r="1.4" /></>,
  signout: <><path d="M13 5H6v14h7" /><path d="M10.5 12H20m-3.5-3.5L20 12l-3.5 3.5" /></>,
  sun: <><circle cx="12" cy="12" r="3.8" /><path d="M12 3.5v2m0 13v2M3.5 12h2m13 0h2M6 6l1.4 1.4m9.2 9.2L18 18M18 6l-1.4 1.4M7.4 16.6 6 18" /></>,
  moon: <path d="M19.5 14.2A8 8 0 0 1 9.8 4.5a8 8 0 1 0 9.7 9.7z" />,
};

export type IconName = keyof typeof paths;

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`size-6 shrink-0 ${className}`}
      fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}
