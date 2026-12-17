import { m } from 'framer-motion'
import { sized } from '@/lib/img'
import RevealText from '@/components/ui/RevealText'

const philosophyImages = [
  {
    url: sized('https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/India1.webp', 900),
    alt: 'Handcrafted Indian fashion by Israaya',
  },
  {
    url: sized('https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/Israaya2.webp', 900),
    alt: 'Indian craftsmanship and contemporary fashion',
  },
]

const ease = [0.25, 1, 0.5, 1] as [number, number, number, number]

// The observed wrapper stays fully visible (so it always registers as "in view");
// only the inner plate is wiped in, via inherited variants.
const plate = {
  hidden: {},
  show: {},
}
const wipe = (delay: number) => ({
  hidden: { clipPath: 'inset(0 0 100% 0)', opacity: 0.001 },
  show: { clipPath: 'inset(0 0 0% 0)', opacity: 1, transition: { duration: 1.1, delay, ease } },
})

export default function PhilosophySection() {
  return (
    <section
      className="py-20 md:py-28 max-w-[1600px] mx-auto px-6 md:px-10 overflow-hidden"
    >
      <div className="grid md:grid-cols-2 gap-14 md:gap-20 lg:gap-28 items-center">
        {/* ── Image composition (left): two quiet plates, the second set lower ── */}
        <div className="relative mx-auto w-full max-w-[600px] md:max-w-none">
          <div className="grid grid-cols-[1.25fr_1fr] gap-3 sm:gap-5">
            {/* Plate one: taller, sits higher */}
            <m.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              variants={plate}
              className="relative"
            >
              <m.div variants={wipe(0)}>
                <div className="aspect-[3/4] overflow-hidden bg-champagne/20">
                  <img
                    src={philosophyImages[0].url}
                    alt={philosophyImages[0].alt}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <p className="mt-3 text-[9px] tracking-[0.3em] uppercase text-brown/60">
                  Handcrafted in India
                </p>
              </m.div>
            </m.div>

            {/* Plate two: shorter, dropped down for a calm staggered rhythm */}
            <m.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              variants={plate}
              className="relative mt-12 sm:mt-20"
            >
              <m.div variants={wipe(0.2)}>
                <div className="aspect-[3/4] overflow-hidden bg-champagne/20">
                  <img
                    src={philosophyImages[1].url}
                    alt={philosophyImages[1].alt}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <p className="mt-3 text-[9px] tracking-[0.3em] uppercase text-brown/60 text-right">
                  Made for everywhere
                </p>
              </m.div>
            </m.div>
          </div>

          {/* Fine gold rule tying the two plates together */}
          <span
            aria-hidden
            className="pointer-events-none absolute -left-3 top-8 hidden h-24 w-px bg-gold/60 md:block"
          />
        </div>

        {/* ── Content (right) ── */}
        <div>
          <RevealText className="mb-5 flex items-center gap-4">
            <span className="h-px w-10 bg-charcoal/30" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-brown/60">Our Philosophy</span>
          </RevealText>

          <RevealText
            as="h2"
            className="font-display text-[1.75rem] sm:text-3xl lg:text-[2.35rem] leading-[1.12]"
          >
            Handcrafted in India.
            <br />
            Made for everywhere.
          </RevealText>

          <RevealText
            delay={0.15}
            className="mt-6 text-sm md:text-[15px] text-brown/80 leading-relaxed max-w-md"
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
