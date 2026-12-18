import { useEffect, useState } from 'react'
import { business } from '../data/business'

export interface LimaClock {
  /** 0 = domingo … 6 = sábado */
  day: number
  hour: number
  minute: number
}

const dayIndex: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }

/** Hora actual en Lima, sin importar la zona horaria de quien visita la página. */
export function limaClock(date = new Date()): LimaClock {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Lima',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(date)
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '0'
  return {
    day: dayIndex[get('weekday')] ?? 0,
    hour: Number(get('hour')) % 24,
    minute: Number(get('minute')),
  }
}

export function useLimaClock(everyMs = 30_000): LimaClock {
  const [clock, setClock] = useState<LimaClock>(() => limaClock())
  useEffect(() => {
    const id = window.setInterval(() => setClock(limaClock()), everyMs)
    return () => window.clearInterval(id)
  }, [everyMs])
  return clock
}

export function isOpenAt({ hour }: LimaClock) {
  return hour >= business.hours.open && hour < business.hours.close
}

/** Lunes a jueves todo el día; viernes a domingo de 7 a 9 p. m. */
export function isHappyHourAt({ day, hour }: LimaClock) {
  if (!isOpenAt({ day, hour, minute: 0 })) return false
  if (day >= 1 && day <= 4) return true
  return hour >= 19 && hour < 21
}

export function formatHour(h: number) {
  const suffix = h >= 12 ? 'p. m.' : 'a. m.'
  const base = h % 12 === 0 ? 12 : h % 12
  return `${base}:00 ${suffix}`
}
