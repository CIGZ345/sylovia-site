export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#1f4d3a" />
      <path
        d="M42 20c-3-3-7-4-11-4-6 0-10 3-10 8 0 11 22 7 22 18 0 5-5 8-11 8-5 0-9-2-12-5"
        fill="none"
        stroke="#f7f5f0"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="font-display text-lg font-bold tracking-tight text-ink">Sylovia</span>
    </span>
  );
}
