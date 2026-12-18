import { cn } from '../lib/cn'

export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#inicio"
      className="group inline-flex items-center"
      aria-label="Liberatos Rock & Burger, ir al inicio"
    >
      <img
        src="/img/logo.png"
        alt=""
        width={483}
        height={286}
        decoding="async"
        className={cn(
          'h-14 w-auto drop-shadow-[0_0_10px_rgba(244,239,228,0.18)] transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-105',
          className,
        )}
      />
    </a>
  )
}
