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
    <section className="cv-auto py-20 md:py-28 bg-charcoal text-softwhite overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-14 md:gap-10 items-center">
          {/* Story */}
          <div className="md:col-span-5">
            <RevealText>
              <span className="text-[10px] tracking-label uppercase text-gold">Rooted in Craft</span>
            </RevealText>

            <RevealText
              as="h2"
              delay={0.1}
              className="font-display text-[6.5vw] md:text-[1.9vw] leading-[1.15] mt-5 max-w-md"
            >
              Every piece begins with the hands that make it.
            </RevealText>

            <RevealText delay={0.2} className="mt-6 text-softwhite/70 leading-relaxed text-sm max-w-md">
              Our karigars spend weeks on a single dupatta, embroidering by hand across looms passed down
              through generations of Indian craftsmanship. No motif is repeated, so no two pieces catch
              the light in quite the same way.
            </RevealText>

            <RevealText delay={0.3} className="mt-10 grid grid-cols-3 gap-4 border-t border-softwhite/15 pt-6 max-w-md">
              {facts.map((f) => (
                <div key={f.label}>
                  <p className="font-display text-xl md:text-2xl text-champagne">{f.value}</p>
                  <p className="mt-1 text-[10px] leading-snug tracking-[0.14em] uppercase text-softwhite/50">
                    {f.label}
                  </p>
                </div>
              ))}
            </RevealText>
          </div>

          {/* Arched image pair */}
          <div className="md:col-span-7">
            <div className="relative mx-auto max-w-[560px] md:max-w-none md:ml-auto md:w-[92%]">
              <RevealText delay={0.1}>
                <div className="relative w-[72%] ml-auto">
                  {/* offset gold outline arch */}
                  <div className="absolute -top-3 -right-3 inset-x-3 bottom-3 rounded-t-[999px] border border-gold/50 pointer-events-none" />
                  <img
                    loading="eager"
                    decoding="async"
                    src={sized(craftImageLarge, 'half')}
                    alt="Hand embroidery detail"
                    className="relative w-full aspect-[3/4.2] object-cover object-center rounded-t-[999px]"
                  />
                </div>
              </RevealText>

              <RevealText delay={0.25} className="absolute left-0 bottom-[-8%] w-[42%]">
                <img
                  loading="eager"
                  decoding="async"
                  src={sized(craftImageSmall, 'card')}
                  alt="Fabric detail"
                  className="w-full aspect-square object-cover object-center rounded-full border-[6px] border-charcoal"
                />
              </RevealText>
            </div>
          </div>
        </div>

        {/* Materials strip */}
        <RevealText delay={0.1} className="mt-24 md:mt-32">
          <ul className="grid grid-cols-2 md:grid-cols-4 border-t border-softwhite/15">
            {materials.map((item) => (
              <li
                key={item.no}
                className="py-6 pr-4 md:px-6 md:first:pl-0 md:border-l md:first:border-l-0 border-softwhite/15"
              >
                <span className="font-display text-sm text-gold">{item.no}</span>
                <p className="mt-3 font-display text-lg leading-tight">{item.name}</p>
                <p className="mt-2 text-xs text-softwhite/55 leading-relaxed">{item.note}</p>
              </li>
            ))}
          </ul>
        </RevealText>
      </div>
    </section>
  )
}
