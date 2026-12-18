import { cn } from '../lib/cn'

/** Disco de vinilo dibujado en SVG: guiño al "Rock" de Liberatos. */
export function Vinyl({ className, spin = true }: { className?: string; spin?: boolean }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={cn(spin && 'animate-spin-slow', className)}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="vinyl-body" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1b1917" />
          <stop offset="100%" stopColor="#0a0908" />
        </radialGradient>
        <linearGradient id="vinyl-shine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="45%" stopColor="#fff" stopOpacity="0" />
          <stop offset="55%" stopColor="#fff" stopOpacity="0" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="98" fill="url(#vinyl-body)" stroke="#2c2926" strokeWidth="2" />
      {[88, 80, 72, 64, 56, 48].map((r) => (
        <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="#26231f" strokeWidth="1.2" />
      ))}
      <circle cx="100" cy="100" r="98" fill="url(#vinyl-shine)" />
      <circle cx="100" cy="100" r="34" fill="#e2262f" />
      <circle cx="100" cy="100" r="34" fill="none" stroke="#a8161d" strokeWidth="3" />
      <path
        id="vinyl-text"
        d="M 100 100 m -24 0 a 24 24 0 1 1 48 0 a 24 24 0 1 1 -48 0"
        fill="none"
      />
      <text fontSize="8.5" fill="#f4efe4" letterSpacing="2.2" fontFamily="Bowlby One, Impact, sans-serif">
        <textPath href="#vinyl-text">LIBERATOS · ROCK · BURGER ·</textPath>
      </text>
      <circle cx="100" cy="100" r="5" fill="#0b0a09" />
    </svg>
  )
}
