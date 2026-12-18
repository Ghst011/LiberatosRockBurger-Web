import { ArrowLeft } from 'lucide-react'
import { StoryMenu } from './StoryMenu'

export function MenuPage({ category }: { category?: string }) {
  return (
    <div className="pt-28 lg:pt-32">
      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <a href="#inicio" className="inline-flex items-center gap-2 text-sm font-medium text-bone transition-colors hover:text-cream">
          <ArrowLeft className="size-4" /> Volver al inicio
        </a>
        <p className="mt-6 font-marker text-xl text-mostaza sm:text-2xl">Nuestra carta</p>
        <h1 className="mt-2 font-display text-5xl uppercase leading-[0.95] sm:text-6xl lg:text-7xl">
          Elige, agrega y <span className="text-rojo">pide</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base text-bone sm:text-lg">
          Recorre la carta de arriba a abajo. Toca el + para armar tu pedido y lo enviamos por WhatsApp. Precios en soles.
        </p>
      </div>
      <StoryMenu category={category} />
    </div>
  )
}
