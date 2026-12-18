import { Car, Clock, HandHeart, MapPin, Navigation, Phone, Utensils } from 'lucide-react'
import { business, mapsLinks, weekdays } from '../data/business'
import { cn } from '../lib/cn'
import { formatHour, useLimaClock } from '../lib/time'
import { greetingUrl } from '../lib/whatsapp'
import { Reveal } from './Reveal'
import { SectionTitle } from './SectionTitle'
import { StatusBadge } from './StatusBadge'
import { WhatsAppIcon } from './icons'

const serviceIcons = [Utensils, Car, HandHeart]

export function Location() {
  const { day } = useLimaClock(60_000)
  // Mostramos lunes primero.
  const order = [1, 2, 3, 4, 5, 6, 0]

  return (
    <section id="ubicacion" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <SectionTitle
        kicker="Ven a visitarnos"
        title="Estamos en"
        accent="Comas"
        text="Lorenzo Valderrama 401. Si vienes en auto, también atendemos pedidos desde el carro."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="h-full rounded-[2rem] border border-line bg-coal p-7 sm:p-9">
            <StatusBadge />

            <ul className="mt-7 space-y-5">
              <li className="flex gap-4">
                <MapPin className="mt-1 size-5 shrink-0 text-rojo" />
                <div>
                  <p className="font-semibold">Dirección</p>
                  <p className="text-bone">{business.address}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-1 size-5 shrink-0 text-rojo" />
                <div>
                  <p className="font-semibold">Teléfono y WhatsApp</p>
                  <a href={`tel:+${business.whatsapp}`} className="text-bone hover:text-mostaza">
                    {business.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-1 size-5 shrink-0 text-rojo" />
                <div className="w-full">
                  <p className="font-semibold">Horario</p>
                  <ul className="mt-2 divide-y divide-line/70 text-sm">
                    {order.map((d) => (
                      <li
                        key={d}
                        className={cn(
                          'flex justify-between py-1.5',
                          d === day ? 'font-semibold text-mostaza' : 'text-bone',
                        )}
                      >
                        <span>{weekdays[d]}</span>
                        <span>
                          {formatHour(business.hours.open)} – {formatHour(business.hours.close)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs text-bone/80">En feriados los horarios pueden variar.</p>
                </div>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {business.services.map((s, i) => {
                const Icon = serviceIcons[i]
                return (
                  <span
                    key={s}
                    className="inline-flex items-center gap-2 rounded-full border border-menta/40 bg-menta/10 px-3.5 py-1.5 text-sm text-menta"
                  >
                    <Icon className="size-4" />
                    {s}
                  </span>
                )
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={mapsLinks.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-rojo px-6 py-3.5 font-semibold transition hover:bg-rojo-deep"
              >
                <Navigation className="size-4" />
                Cómo llegar
              </a>
              <a
                href={greetingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 font-semibold transition-colors hover:border-menta hover:text-menta"
              >
                <WhatsAppIcon className="size-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative h-full min-h-[26rem] overflow-hidden rounded-[2rem] border border-line bg-smoke">
            <div className="absolute inset-0 grid place-items-center text-center text-bone">
              <div>
                <MapPin className="mx-auto size-8 text-rojo" />
                <p className="mt-2 text-sm">Cargando mapa…</p>
              </div>
            </div>
            <iframe
              title="Ubicación de Liberatos Rock & Burger en Google Maps"
              src={mapsLinks.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="relative size-full min-h-[26rem] border-0 [filter:grayscale(0.85)_contrast(1.05)_brightness(0.9)] transition-[filter] duration-500 hover:[filter:none]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
