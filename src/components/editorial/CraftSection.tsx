import RevealText from '@/components/ui/RevealText'
import { sized } from '@/lib/img'

const craftImageLarge =
  'https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/mi1.png'

const craftImageSmall =
  'https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/mi2.png'

const materials = [
  { no: '01', name: 'Resham thread', note: 'Silk floss, worked stitch by stitch' },
  { no: '02', name: 'Silver pearls', note: 'Placed singly, never in rows' },
  { no: '03', name: 'Hand-set sequins', note: 'Each motif different from the last' },
  { no: '04', name: 'Dori work', note: 'Twisted cord, laid into the cloth' },
]

const facts = [
  { value: 'Weeks', label: 'on a single dupatta' },
  { value: 'Zero', label: 'repeated motifs' },
  { value: '100%', label: 'worked by hand' },
]

export default function CraftSection() {
  return (
    <section className="cv-auto py-20 md:py-28 px-6 md:px-10 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        {/* Label rule */}
        <RevealText>
          <div className="flex items-center justify-between border-b border-charcoal/15 pb-5">
            <span className="text-[10px] tracking-label uppercase text-brown/60">Rooted in Craft</span>
            <span className="text-[10px] tracking-label uppercase text-brown/40">Karigari</span>
          </div>
        </RevealText>

        {/* Statement */}
        <RevealText
          as="h2"
          delay={0.1}
          className="font-display text-[9vw] md:text-[4.4vw] leading-[1.08] mt-12 md:mt-16 max-w-[18ch] md:max-w-[22ch]"
        >
          Every piece begins with the{' '}
          <span className="italic text-burgundy">hands</span> that make it.
        </RevealText>

        <div className="mt-16 md:mt-24 grid md:grid-cols-12 gap-16 md:gap-12 items-start">
          {/* Images */}
          <div className="md:col-span-5">
            <div className="relative w-[88%] md:w-[85%] mb-16 md:mb-20">
              <RevealText delay={0.1}>
                <div className="relative">
                  {/* offset outline arch */}
                  <div className="absolute -top-3 -left-3 inset-x-3 bottom-3 rounded-t-[999px] border border-burgundy/30 pointer-events-none" />
                  <img
                    loading="eager"
                    decoding="async"
                    src={sized(craftImageLarge, 'half')}
                    alt="Hand embroidery detail"
                    className="relative w-full aspect-[3/4.2] object-cover object-center rounded-t-[999px]"
                  />
                </div>
              </RevealText>

              <RevealText delay={0.25} className="absolute -right-[18%] -bottom-[12%] w-[44%]">
                <img
                  loading="eager"
                  decoding="async"
                  src={sized(craftImageSmall, 'card')}
                  alt="Fabric detail"
                  className="w-full aspect-square object-cover object-center rounded-full border-[6px] border-softwhite"
                />
              </RevealText>
            </div>
          </div>

          {/* Story, facts, materials */}
          <div className="md:col-span-7 md:pt-4">
            <RevealText delay={0.1} className="text-brown/80 leading-relaxed text-sm max-w-lg">
              Our karigars spend weeks on a single dupatta, embroidering by hand across looms passed down
              through generations of Indian craftsmanship. No motif is repeated, so no two pieces catch
              the light in quite the same way.
            </RevealText>

            <RevealText delay={0.2} className="mt-12 grid grid-cols-3 gap-4 border-t border-charcoal/15 pt-8">
              {facts.map((f) => (
                <div key={f.label}>
                  <p className="font-display text-3xl md:text-5xl leading-none text-burgundy">{f.value}</p>
                  <p className="mt-3 text-[10px] leading-snug tracking-[0.14em] uppercase text-brown/60">
                    {f.label}
                  </p>
                </div>
              ))}
            </RevealText>

            <RevealText delay={0.3} className="mt-14 md:mt-20">
              <p className="text-[10px] tracking-label uppercase text-brown/50">Materials</p>
              <ul className="mt-5 border-t border-charcoal/15">
                {materials.map((item) => (
                  <li
                    key={item.no}
                    className="group grid grid-cols-[auto_1fr] md:grid-cols-12 gap-x-5 gap-y-1 items-baseline py-5 md:py-6 border-b border-charcoal/15"
                  >
                    <span className="md:col-span-1 font-display text-sm text-burgundy">{item.no}</span>
                    <p className="md:col-span-5 font-display text-xl md:text-2xl leading-tight transition-all duration-500 ease-out group-hover:translate-x-2 group-hover:text-burgundy">
                      {item.name}
                    </p>
                    <p className="col-start-2 md:col-start-7 md:col-span-6 text-xs text-brown/70 leading-relaxed transition-colors duration-500 group-hover:text-brown">
                      {item.note}
                    </p>
                  </li>
                ))}
              </ul>
            </RevealText>
          </div>
        </div>
      </div>
    </section>
  )
}