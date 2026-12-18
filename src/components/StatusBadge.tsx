import { business } from '../data/business'
import { cn } from '../lib/cn'
import { formatHour, isOpenAt, useLimaClock } from '../lib/time'

/** Indicador en vivo: abierto o cerrado según la hora de Lima. */
export function StatusBadge({ className }: { className?: string }) {
  const clock = useLimaClock()
  const open = isOpenAt(clock)
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium backdrop-blur',
        open ? 'border-menta/40 bg-menta/10 text-menta' : 'border-rojo/40 bg-rojo/10 text-rojo',
        className,
      )}
    >
      <span
        className={cn(
          'size-2 rounded-full bg-current',
          open && 'animate-pulse-ring',
        )}
      />
      {open
        ? `Abierto ahora · cierra a las ${formatHour(business.hours.close)}`
        : `Cerrado · abre a las ${formatHour(business.hours.open)}`}
    </span>
  )
}
