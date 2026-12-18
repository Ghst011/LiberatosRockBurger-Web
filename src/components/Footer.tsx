import { cartaHref } from '../lib/route'
import { business } from '../data/business'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './icons'
import { greetingUrl } from '../lib/whatsapp'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-coal pt-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-bone">
            {business.tagline}. Hamburguesas, alitas, tragos y mucho rock en Comas, Lima.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              { href: business.social.instagram, label: 'Instagram', Icon: InstagramIcon },
              { href: business.social.facebook, label: 'Facebook', Icon: FacebookIcon },
              { href: greetingUrl(), label: 'WhatsApp', Icon: WhatsAppIcon },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-12 place-items-center rounded-full border border-line transition-colors hover:border-mostaza hover:text-mostaza"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg uppercase">Explora</h3>
          <ul className="mt-4 space-y-2 text-bone">
            {[
              ['Favoritos', '#favoritos'],
              ['Carta', cartaHref()],
              ['Galería', '#galeria'],
              ['Ubicación', '#ubicacion'],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} className="transition-colors hover:text-mostaza">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg uppercase">Contacto</h3>
          <ul className="mt-4 space-y-2 text-bone">
            <li>{business.address}</li>
            <li>
              <a href={`tel:+${business.whatsapp}`} className="hover:text-mostaza">
                {business.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={business.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-mostaza">
                {business.social.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="text-outline mt-16 pointer-events-none select-none whitespace-nowrap text-center font-display text-[17vw] uppercase leading-[0.8]"
      >
        Liberatos
      </p>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-bone sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>
            Sitio de demostración, proyecto personal de portafolio. No es la web oficial de Liberatos Rock
            &amp; Burger.
          </p>
          <p>
            Hecho con React por{' '}
            <a
              href="https://github.com/Ghst011"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-cream hover:text-mostaza"
            >
              Josué Villar
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
