export function Emblem({ size = 92 }: { size?: number }) {
  return (
    <svg
      className="emblem"
      width={size}
      height={(size * 108) / 92}
      viewBox="0 0 120 140"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="og" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F1D690" />
          <stop offset="0.5" stopColor="#D2AC56" />
          <stop offset="1" stopColor="#A8842F" />
        </linearGradient>
      </defs>
      <g stroke="url(#og)" fill="url(#og)" strokeLinecap="round">
        <circle cx="60" cy="66" r="34" fill="none" strokeWidth="13.5" />
        <circle cx="60" cy="122" r="8" stroke="none" />
        <line x1="78" y1="26" x2="99" y2="12" strokeWidth="9" />
      </g>
    </svg>
  );
}
