import { useRef } from 'react'
import { m, useScroll, useTransform } from 'framer-motion'
import RevealText from '@/components/ui/RevealText'

const philosophyImages = [
  {
    file: 'India1.webp',
    url: 'https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/India1.webp',
    alt: 'Handcrafted Indian fashion by Israaya',
  },
  {
    file: 'India2.webp',
    url: 'https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/India2.webp',
    alt: 'Indian craftsmanship and contemporary fashion',
  },
]

export default function PhilosophySection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  // Gentle depth: the two images drift at different speeds, the arch image breathes slightly.
  const mainY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])
  const mainScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.04, 1.12])
  const smallY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%'])

  return (
    <section
      ref={ref}
      className="py-24 md:py-36 max-w-[1600px] mx-auto px-6 md:px-10 overflow-hidden"
    >
      <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
        {/* ── Image composition (left) ── */}
        <div className="relative mx-auto w-full max-w-[560px] md:max-w-none pb-16 md:pb-20">
          {/* Offset outline frame behind the arch */}
          <div
            aria-hidden
            className="absolute left-[6%] top-5 w-[78%] aspect-[4/5] rounded-t-[999px] border border-charcoal/15 translate-x-4 translate-y-4 md:translate-x-6 md:translate-y-6"
          />

          {/* Main image: arch window */}
          <RevealText className="relative w-[78%]">
            <div className="aspect-[4/5] overflow-hidden rounded-t-[999px] bg-champagne/20">
              <m.img
                src={philosophyImages[0].url}
                alt={philosophyImages[0].alt}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover will-change-transform"
                style={{ y: mainY, scale: mainScale }}
              />
            </div>
          </RevealText>

          {/* Second image: small portrait tucked into the lower right */}
          <RevealText delay={0.2} className="absolute bottom-0 right-0 w-[40%]">
            <div className="aspect-[3/4] overflow-hidden border-[8px] border-ivory shadow-[0_20px_50px_rgba(29,26,24,0.12)]">
              <m.img
                src={philosophyImages[1].url}
                alt={philosophyImages[1].alt}
                loading="lazy"
                decoding="async"
                className="h-[115%] w-full object-cover will-change-transform"
                style={{ y: smallY }}
              />
            </div>
          </RevealText>

          {/* Vertical editorial label along the right edge of the arch */}
          <span
            className="absolute right-[2%] top-[8%] hidden md:block text-[9px] tracking-[0.35em] uppercase text-brown/60 [writing-mode:vertical-rl]"
          >
            The Art of Indian Craft
          </span>
          <span className="absolute left-0 bottom-2 md:hidden text-[9px] tracking-[0.3em] uppercase text-brown/70">
            The Art of Indian Craft
          </span>
        </div>

        {/* ── Content (right) ── */}
        <div>
          <RevealText className="mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-charcoal/30" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-brown/60">Our Philosophy</span>
          </RevealText>

          <RevealText
            as="h2"
            className="font-display text-[9vw] md:text-[3.6vw] leading-[1.02]"
          >
            Handcrafted in India.
            <br />
            Made for everywhere.
          </RevealText>

          <RevealText
            delay={0.15}
            className="mt-8 text-brown/80 leading-relaxed max-w-md"
          >
            The new language of Indian wear is softer, lighter and made to be
            lived in. Every Israaya piece is handcrafted in India, then carried
            across the world to women who love craft, culture, fashion and art.
            We romanticize Indian craft in a way that feels fresh, interesting
            and entirely yours. Each collection is its own chapter, and every
            design within it is different from the next. We make fewer pieces,
            with more intention, so nothing ever feels repeated because we
            would rather make less and make it count. Made to order and made by
            hand, so Indian craftsmanship gets the time it deserves and a place
            on the world stage.
          </RevealText>
        </div>
      </div>
    </section>
  )
}
