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
    <span className="inline-block align-middle w-[2.6em] h-[1.15em] mx-[0.25em] -mt-[0.12em] overflow-hidden rounded-full">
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
      <div className="max-w-[1100px] mx-auto text-center">
        <RevealText>
          <span className="text-[10px] tracking-label uppercase text-brown/60">Our Philosophy</span>
        </RevealText>

        <RevealText
          as="h2"
          delay={0.1}
          className="font-display text-[7vw] md:text-[2.4vw] leading-[1.35] mt-6"
        >
          Handcrafted in <Pill src={imageOne} alt="Handcrafted Indian fashion by Israaya" /> India.
          <br />
          Made for <Pill src={imageTwo} alt="Indian craftsmanship and contemporary fashion" /> everywhere.
        </RevealText>

        <div className="mt-12 grid md:grid-cols-2 gap-6 md:gap-14 text-left text-sm text-brown/80 leading-relaxed max-w-3xl mx-auto">
          <RevealText delay={0.1}>
            The new language of Indian wear is softer, lighter and made to be lived in. Every Israaya
            piece is handcrafted in India, then carried across the world to women who love craft,
            culture, fashion and art.
          </RevealText>
          <RevealText delay={0.2}>
            We romanticize Indian craft in a way that feels fresh, interesting and entirely yours. We
            make fewer pieces, with more intention, so nothing ever feels repeated.
          </RevealText>
        </div>

        <RevealText delay={0.1} className="mt-16 md:mt-20">
          <ul className="grid md:grid-cols-3 text-left border-t border-charcoal/15">
            {pillars.map((p) => (
              <li
                key={p.no}
                className="py-6 md:py-8 md:px-8 md:first:pl-0 md:last:pr-0 md:border-l md:first:border-l-0 border-charcoal/15"
              >
                <span className="font-display text-sm text-burgundy">{p.no}</span>
                <p className="mt-3 font-display text-lg leading-tight">{p.title}</p>
                <p className="mt-2 text-xs text-brown/70 leading-relaxed">{p.text}</p>
              </li>
            ))}
          </ul>
        </RevealText>
      </div>
    </section>
  )
}
