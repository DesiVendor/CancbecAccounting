export function Logo({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cb-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b63e5" />
          <stop offset="0.55" stopColor="#6a4cff" />
          <stop offset="1" stopColor="#00a3a3" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#cb-g)" />
      <path d="M20.5 11.2A6.5 6.5 0 1 0 20.5 20.8" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="15" y="14.6" width="6" height="2.8" rx="1.4" fill="#fff" />
    </svg>
  );
}
