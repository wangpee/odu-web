// The Odù mark: the letter ọ́ drawn as a ring, its under-dot and a high-tone
// stroke. Flat gold, as on the app icon.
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
      <g stroke="#C9A24B" fill="#C9A24B" strokeLinecap="round">
        <circle cx="60" cy="66" r="34" fill="none" strokeWidth="13.5" />
        <circle cx="60" cy="122" r="8" stroke="none" />
        <line x1="78" y1="26" x2="99" y2="12" strokeWidth="9" />
      </g>
    </svg>
  );
}
