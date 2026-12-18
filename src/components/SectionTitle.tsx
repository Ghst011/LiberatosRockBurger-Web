import { Reveal } from './Reveal'

interface Props {
  kicker: string
  title: string
  accent?: string
  text?: string
  align?: 'left' | 'center'
}

export function SectionTitle({ kicker, title, accent, text, align = 'left' }: Props) {
  return (
    <Reveal className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="font-marker text-xl text-mostaza sm:text-2xl">{kicker}</p>
      <h2 className="mt-2 font-display text-4xl uppercase leading-[0.95] sm:text-5xl lg:text-6xl">
        {title} {accent && <span className="text-rojo">{accent}</span>}
      </h2>
      {text && <p className="mt-4 text-base text-bone sm:text-lg">{text}</p>}
    </Reveal>
  )
}
