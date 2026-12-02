// import RevealText from '@/components/ui/RevealText'
// import { siteImages } from '@/data/images'

// const philosophyImage = siteImages.philosophy

// export default function PhilosophySection() {
//   return (
//     <section className="py-24 md:py-36 max-w-[1600px] mx-auto px-6 md:px-10">
//       <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
//         <RevealText>
//           <img loading="eager" decoding="async"
//             src={philosophyImage}
//             alt="Israaya philosophy"
//             className="w-full h-[420px] md:h-[560px] object-cover"
//           />
//         </RevealText>

//         <div>
//           <RevealText as="h2" className="font-display text-[9vw] md:text-[3vw] leading-[1.02]">
//             Made in India.
//             <br />
//             Worn around the world.
//           </RevealText>
//           <RevealText delay={0.15} className="mt-8 text-brown/80 leading-relaxed max-w-md">
//             Israaya explores Indianwear through a contemporary lens —
//             preserving the intimacy of craft while creating pieces for the
//             way women live today. Every silhouette carries a memory of the
//             hands that shaped it.
//           </RevealText>
//         </div>
//       </div>
//     </section>
//   )
// }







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
  return (
    <section className="py-24 md:py-36 max-w-[1600px] mx-auto px-6 md:px-10 overflow-hidden">
      <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">

        {/* Editorial Image Composition */}
        <div className="relative min-h-[480px] md:min-h-[680px]">

          {/* Main Image */}
          <RevealText>
            <img
              src={philosophyImages[0].url}
              alt={philosophyImages[0].alt}
              loading="eager"
              decoding="async"
              className="absolute top-0 left-0 w-[78%] h-[380px] md:h-[560px] object-cover"
            />
          </RevealText>

          {/* Overlapping Image */}
          <RevealText delay={0.2}>
            <img
              src={philosophyImages[1].url}
              alt={philosophyImages[1].alt}
              loading="lazy"
              decoding="async"
              className="absolute bottom-0 right-0 w-[52%] h-[230px] md:h-[340px] object-cover border-[8px] border-white"
            />
          </RevealText>

          {/* Editorial Label */}
          <div className="absolute bottom-2 left-0 md:bottom-8 md:left-2 z-10">
            <span className="text-[9px] tracking-[0.3em] uppercase text-brown/70">
              The Art of Indian Craft
            </span>
          </div>

        </div>

        {/* Content */}
        <div>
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
