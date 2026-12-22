import { useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { X } from 'lucide-react'
import RevealText from '@/components/ui/RevealText'
import { sized } from '@/lib/img'
// import InstagramIcon from '@/components/ui/InstagramIcon'
// import { useStore } from '@/lib/store'


// import { siteImages } from '@/data/images'


const reelImage = sized("https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/Israaya-Media-Assets/BW.webp", 1600)
// const INSTAGRAM_HANDLE = 'israayaindiaofficial'
// const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`


export default function CampaignVideo() {
  const [open, setOpen] = useState(false)
  // const { setNewsletterOpen } = useStore()


  return (
    <section className="relative bg-cream overflow-hidden">
      {/* Diagonal-framed cinematic band — referencing House On The Clouds' "Soul + Cinema" section */}
      <div
        className="relative bg-charcoal"
        style={{ clipPath: 'polygon(0 7%, 100% 0%, 100% 93%, 0% 100%)' }}
      >
        <img loading="lazy" decoding="async"
          src={reelImage}
          alt="Israaya in motion"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/75 via-charcoal/45 to-charcoal/75" />


        <div className="relative flex flex-col items-center text-center px-6 py-28 md:py-40">
          <RevealText className="text-[10px] tracking-label uppercase text-softwhite/60 mb-6">
            The Art of Making


          </RevealText>


          <RevealText
            as="h2"
            delay={0.1}
            className="font-display text-softwhite text-[6vw] md:text-[clamp(1.5rem,2.2vw,2.25rem)] leading-none tracking-tight"
          >
            Fewer pieces, made properly


          </RevealText>


          <RevealText
            delay={0.2}
            className="font-display italic text-softwhite/80 text-sm md:text-lg max-w-xl mt-8 leading-relaxed"
          >
          We work in chapters, each one small by design, with only as many pieces as we can make well. Nothing is made in bulk and nothing goes to waste. Every piece is made with intention for the person who will actually wear it. The wait is part of the craft, and good things are worth it.


          </RevealText>
        </div>
      </div>


      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-charcoal/95 flex items-center justify-center p-6"
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-8 right-8 text-softwhite"
              aria-label="Close video"
            >
              <X size={26} strokeWidth={1.2} />
            </button>
            <m.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
              className="w-full max-w-sm aspect-[9/16] bg-charcoal border border-softwhite/10 flex items-center justify-center overflow-hidden rounded-2xl"
            >
              {/* Replace with an embedded Instagram reel (blockquote embed) once the
                  live reel URL from @israayaindiaofficial is available. */}
              <img loading="lazy" decoding="async"
                src={reelImage}
                alt="Campaign placeholder"
                className="w-full h-full object-cover"
              />
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  )
}