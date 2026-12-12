import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

const reels = [
  {
    id: 1,
    product: 'The Festive Edit',
    productHref: '/shop',
    instagramHref: 'https://www.instagram.com/reel/DgURU8cJY8b/',
  },
  {
    id: 2,
    product: 'Statement Jewellery',
    productHref: '/shop',
    instagramHref: 'https://www.instagram.com/reel/Df4QDJ7vhl7/',
  },
  {
    id: 3,
    product: 'The Signature Look',
    productHref: '/shop',
    instagramHref: 'https://www.instagram.com/reel/Dfw_67cPxGl/',
  },
  {
    id: 4,
    product: 'Occasion Wear',
    productHref: '/shop',
    instagramHref: 'https://www.instagram.com/reel/Dfhn05yvQ3p/',
  },
  {
    id: 5,
    product: 'Everyday Elegance',
    productHref: '/shop',
    instagramHref: 'https://www.instagram.com/reel/DfSAy-ESGX_/',
  },
]

type Reel = (typeof reels)[number]

/** Extracts the shortcode from an Instagram reel URL and builds its embed URL. */
function getEmbedSrc(url: string) {
  const match = url.match(/instagram\.com\/(?:reel|reels|p)\/([^/?#]+)/)
  return match ? `https://www.instagram.com/reel/${match[1]}/embed` : null
}

function InstagramIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function ReelCard({ reel }: { reel: Reel }) {
  const embedSrc = getEmbedSrc(reel.instagramHref)

  return (
    <article className="group relative aspect-[9/16] min-w-0 overflow-hidden rounded-[10px] bg-[#d8d0c7]">
      {/*
        Instagram embed.
        The iframe is pushed up and made taller than the card so Instagram's
        own header / footer chrome is clipped by the card's overflow-hidden,
        leaving just the video. Tweak the two values below if the crop is off.
      */}
      {embedSrc ? (
        <iframe
          src={embedSrc}
          title={`${reel.product} – Instagram reel`}
          loading="lazy"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          scrolling="no"
          className="absolute left-0 w-full border-0 bg-[#d8d0c7]"
          style={{ top: '-56px', height: 'calc(100% + 150px)' }}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center px-4 text-center">
          <p className="font-serif text-lg text-[#49413b]">{reel.product}</p>
        </div>
      )}

      {/* Soft gradient for legibility (non-blocking so the embed stays clickable) */}
      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-black/10 via-transparent to-black/50" />

      {/* Bottom row: Instagram + shop the look */}
      <div className="absolute inset-x-3 bottom-3 z-[3]">
        <a
          href={reel.instagramHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch ${reel.product} on Instagram`}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-md transition-colors hover:bg-black/50"
        >
          <InstagramIcon size={16} />
        </a>

        <Link
          to={reel.productHref}
          className="absolute bottom-0 right-0 z-[3] flex items-center justify-center rounded-lg bg-white/10 p-2 backdrop-blur-md transition-colors hover:bg-white"
        >
          <span className="min-w-0">
            <span className="block text-[9px] font-semibold uppercase tracking-[0.22em] text-[#ffffff]">
              Shop the look
            </span>
          </span>

          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#201e1d] text-white transition-transform duration-300 group-hover:rotate-12">
            <ArrowUpRight size={10} strokeWidth={1.7} />
          </span>
        </Link>
      </div>
    </article>
  )
}

export default function ReelsSection() {
  return (
    <section className="overflow-hidden bg-[#faf7f2] px-4 py-16 sm:px-6 sm:py-20 lg:px-[4.1%] lg:py-24">
      <div className="mx-auto max-w-[1700px]">
        <div className="text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#77706a] sm:text-xs">
            In Motion
          </p>

          <h2
            className="mt-5 text-[clamp(2.7rem,5vw,3.1rem)] italic leading-none text-[#292522]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Shop by reels
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:mt-16 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-[30px]">
          {reels.map((reel) => (
            <ReelCard key={reel.id} reel={reel} />
          ))}
        </div>

        <div className="mt-12 flex justify-center sm:mt-14">
          <Link
            to="/stories"
            className="inline-flex min-h-[60px] items-center justify-center gap-3 rounded-[5px] bg-[#201e1d] px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.19em] text-white shadow-[0_10px_30px_rgba(0,0,0,0.16)] transition-colors hover:bg-[#49413b]"
          >
            View all reels
            <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  )
}

// More reels to add later:
// https://www.instagram.com/reel/DfJ0RMeg82m/
// https://www.instagram.com/reel/DewxegQPj-u/
// https://www.instagram.com/reel/Dd6m8O2ShJE/
// https://www.instagram.com/reel/DdoP3AOAUJA/
// https://www.instagram.com/reel/DcSwhNnvCXS/