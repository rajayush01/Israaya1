import RevealText from '@/components/ui/RevealText'
import { sized } from '@/lib/img'

const imageOne =
  'https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/India1.webp'
const imageTwo =
  'https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/India2.webp'

const pillars = [
  { no: '01', title: 'Fewer pieces', text: 'Each collection is its own chapter, and every design within it is different from the next. We would rather make less and make it count.' },
  { no: '02', title: 'Made to order', text: 'Nothing sits on a shelf. Every piece is made for you, so Indian craftsmanship gets the time it deserves.' },
  { no: '03', title: 'Made by hand', text: 'Carried across the world to women who love craft, culture, fashion and art, and given a place on the world stage.' },
]

/** Small rounded photo that sits inside a line of text, sized relative to the font. */
function Pill({ src, alt }: { src: string; alt: string }) {
  return (
    <span className="inline-block align-middle w-[2.4em] h-[1em] mx-[0.2em] -mt-[0.1em] overflow-hidden rounded-full">
      <img
        src={sized(src, 400)}
        alt={alt}
        loading="eager"
        decoding="async"
        className="w-full h-full object-cover"
      />
    </span>
  )
}

export default function PhilosophySection() {
  return (
    <section className="cv-auto py-20 md:py-28 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        {/* Label rule */}
        <RevealText>
          <div className="flex items-center justify-between border-b border-charcoal/15 pb-5">
            <span className="text-[10px] tracking-label uppercase text-brown/60">Our Philosophy</span>
            <span className="text-[10px] tracking-label uppercase text-brown/40">Made in India</span>
          </div>
        </RevealText>

        {/* Statement */}
        <RevealText
          as="h2"
          delay={0.1}
          className="font-display text-[9.5vw] md:text-[4.8vw] leading-[1.08] mt-12 md:mt-16 max-w-[16ch] md:max-w-none"
        >
          Handcrafted in <Pill src={imageOne} alt="Handcrafted Indian fashion by Israaya" /> India.
          <br className="hidden md:block" />{' '}
          <span className="italic text-brown/70">
            Made for <Pill src={imageTwo} alt="Indian craftsmanship and contemporary fashion" /> everywhere.
          </span>
        </RevealText>

        {/* Story + staggered images */}
        <div className="mt-16 md:mt-24 grid md:grid-cols-12 gap-12 md:gap-10 items-start">
          <div className="md:col-span-5 md:pt-6 order-2 md:order-1">
            <RevealText delay={0.1} className="text-sm text-brown/80 leading-relaxed max-w-md">
              The new language of Indian wear is softer, lighter and made to be lived in. Every Israaya
              piece is handcrafted in India, then carried across the world to women who love craft,
              culture, fashion and art.
            </RevealText>

            <RevealText delay={0.2} className="mt-5 text-sm text-brown/80 leading-relaxed max-w-md">
              We romanticize Indian craft in a way that feels fresh, interesting and entirely yours. We
              make fewer pieces, with more intention, so nothing ever feels repeated.
            </RevealText>

            <RevealText delay={0.3} className="mt-10 md:mt-14 w-[68%]">
              <div className="relative">
                <div className="absolute -bottom-3 -left-3 inset-x-3 top-3 border border-burgundy/30 pointer-events-none" />
                <img
                  src={sized(imageTwo, 'card')}
                  alt="Indian craftsmanship and contemporary fashion"
                  loading="eager"
                  decoding="async"
                  className="relative w-full aspect-[4/5] object-cover object-center"
                />
              </div>
              <p className="mt-5 text-[10px] tracking-label uppercase text-brown/50">Fig. 02 — Made for everywhere</p>
            </RevealText>
          </div>

          <div className="md:col-span-7 order-1 md:order-2 md:mt-20">
            <RevealText delay={0.15}>
              <img
                src={sized(imageOne, 'half')}
                alt="Handcrafted Indian fashion by Israaya"
                loading="eager"
                decoding="async"
                className="w-full aspect-[4/5] object-cover object-center"
              />
              <p className="mt-5 text-[10px] tracking-label uppercase text-brown/50 md:text-right">
                Fig. 01 — Handcrafted in India
              </p>
            </RevealText>
          </div>
        </div>

        {/* Pillars as rows */}
        <RevealText delay={0.1} className="mt-20 md:mt-32">
          <ul className="border-t border-charcoal/15">
            {pillars.map((p) => (
              <li
                key={p.no}
                className="group grid md:grid-cols-12 gap-3 md:gap-8 items-baseline py-7 md:py-10 border-b border-charcoal/15"
              >
                <span className="md:col-span-1 font-display text-sm text-burgundy">{p.no}</span>
                <p className="md:col-span-4 font-display text-2xl md:text-[2.2vw] leading-tight transition-transform duration-500 ease-out group-hover:translate-x-2">
                  {p.title}
                </p>
                <p className="md:col-span-5 md:col-start-8 text-sm text-brown/70 leading-relaxed transition-colors duration-500 group-hover:text-brown">
                  {p.text}
                </p>
              </li>
            ))}
          </ul>
        </RevealText>
      </div>
    </section>
  )
}