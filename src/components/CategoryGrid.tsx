import { ArrowUpRight } from 'lucide-react'
import { menu } from '../data/menu'
import { categoryPhotos } from '../data/categoryPhotos'
import { cartaHref } from '../lib/route'
import { Reveal } from './Reveal'
import { SectionTitle } from './SectionTitle'

export function CategoryGrid() {
  return (
    <section id="categorias" className="relative bg-coal/60 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle
            kicker="Nuestra carta"
            title="Elige tu"
            accent="antojo"
            text="Toca una categoría para ver los platos, los precios y armar tu pedido por WhatsApp."
          />
          <Reveal>
            <a
              href={cartaHref()}
              className="inline-flex items-center gap-2 rounded-full bg-rojo px-7 py-3.5 font-semibold transition hover:bg-rojo-deep"
            >
              Ver toda la carta
              <ArrowUpRight className="size-5" />
            </a>
          </Reveal>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {menu.map((c, i) => {
            const p = categoryPhotos[c.id]
            return (
              <li key={c.id}>
              <Reveal delay={(i % 4) * 0.07}>
                <a
                  href={cartaHref(c.id)}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-coal"
                >
                  <img
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: p.pos }}
                    className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent transition-opacity group-hover:opacity-90" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 sm:p-5">
                    <div>
                      <h3 className="font-display text-xl uppercase leading-tight sm:text-2xl">{c.label}</h3>
                      <p className="mt-1 hidden text-sm text-cream/75 sm:block">{c.blurb}</p>
                    </div>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-cream text-ink transition-transform duration-300 group-hover:rotate-45 group-hover:bg-mostaza sm:size-11">
                      <ArrowUpRight className="size-5" />
                    </span>
                  </div>
                </a>
              </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
