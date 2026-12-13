import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import InViewVideo from '@/components/ui/InViewVideo'

/**
 * REELS
 * - `instagramHref`  the reel on Instagram (always used for the Instagram icon).
 * - `video`          OPTIONAL direct .mp4 link of the same reel. When set, the card plays that
 *                    file: autoplay, muted, looping, no controls, no play button, nothing but video.
 *                    When empty, the card falls back to the Instagram player, cropped to the video.
 *
 * Instagram's own player cannot autoplay or hide its play button from another website, so the
 * .mp4 route is the only way to get the exact look. Export each reel, upload it to your R2
 * bucket, and paste the link into `video`.
 */
const reels: {
  id: number
  product: string
  productHref: string
  instagramHref: string
  video?: string
}[] = [
  { id: 1, product: 'The Festive Edit', productHref: '/shop', instagramHref: 'https://www.instagram.com/reel/DgURU8cJY8b/', video: '' },
  { id: 2, product: 'Statement Jewellery', productHref: '/shop', instagramHref: 'https://www.instagram.com/reel/Df4QDJ7vhl7/', video: '' },
  { id: 3, product: 'The Signature Look', productHref: '/shop', instagramHref: 'https://www.instagram.com/reel/Dfw_67cPxGl/', video: '' },
  { id: 4, product: 'Occasion Wear', productHref: '/shop', instagramHref: 'https://www.instagram.com/reel/Dfhn05yvQ3p/', video: '' },
  { id: 5, product: 'Everyday Elegance', productHref: '/shop', instagramHref: 'https://www.instagram.com/reel/DfSAy-ESGX_/', video: '' },
]

type Reel = (typeof reels)[number]

/* Instagram embed geometry (px, measured at the embed's 320px width). Tweak if the crop is off. */
const EMBED_W = 320
const EMBED_HEADER = 56 // profile bar above the video
const EMBED_VIDEO_H = 400 // height of the video area
const CARD_RATIO = 16 / 9

function getEmbedSrc(url: string) {
  const match = url.match(/instagram\.com\/(?:reel|reels|p)\/([^/?#]+)/)
  return match ? `https://www.instagram.com/reel/${match[1]}/embed` : null
}

function InstagramIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

/** Instagram player scaled and positioned so only the video area fills the 9:16 card. */
function CroppedEmbed({ src, title, width }: { src: string; title: string; width: number }) {
  if (!width) return null
  const cardH = width * CARD_RATIO
  // scale so the (narrower, shorter) video area covers the whole card, like object-fit: cover
  const k = Math.max(width / EMBED_W, cardH / EMBED_VIDEO_H)
  const tx = -(EMBED_W * k - width) / 2
  const ty = -EMBED_HEADER * k
  return (
    <iframe
      src={src}
      title={title}
      loading="lazy"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
      scrolling="no"
      className="absolute left-0 top-0 border-0"
      style={{
        width: EMBED_W,
        height: EMBED_HEADER + EMBED_VIDEO_H + 400,
        transformOrigin: 'top left',
        transform: `translate(${tx}px, ${ty}px) scale(${k})`,
      }}
    />
  )
}

function ReelCard({ reel }: { reel: Reel }) {
  const boxRef = useRef<HTMLElement>(null)
  const [width, setWidth] = useState(0)
  const [near, setNear] = useState(false)
  const embedSrc = getEmbedSrc(reel.instagramHref)

  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Each Instagram player is a whole web page, so only keep one alive while its card is on or
  // close to the screen. Scrolled far away, it is unmounted and frees its memory and CPU.
  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), {
      rootMargin: '300px 0px',
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <article ref={boxRef} className="group relative aspect-[9/16] min-w-0 overflow-hidden rounded-[10px] bg-[#d8d0c7]">
      {reel.video ? (
        <InViewVideo src={reel.video} className="absolute inset-0 h-full w-full object-cover" />
      ) : embedSrc ? (
        near && <CroppedEmbed src={embedSrc} title={`${reel.product} – Instagram reel`} width={width} />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center px-4 text-center">
          <p className="font-serif text-lg text-[#49413b]">{reel.product}</p>
        </div>
      )}

      {/* Soft gradient for legibility (non-blocking so the player stays clickable) */}
      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-black/10 via-transparent to-black/50" />

      <div className="absolute inset-x-3 bottom-3 z-[3]">
        <a
          href={reel.instagramHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch ${reel.product} on Instagram`}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-black/35 text-white transition-colors hover:bg-black/55"
        >
          <InstagramIcon size={16} />
        </a>

        <Link
          to={reel.productHref}
          className="absolute bottom-0 right-0 z-[3] flex items-center justify-center rounded-lg bg-black/30 p-2 transition-colors hover:bg-white/90"
        >
          <span className="min-w-0">
            <span className="block text-[9px] font-semibold uppercase tracking-[0.22em] text-[#ffffff]">Shop the look</span>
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
          <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#77706a] sm:text-xs">In Motion</p>
          <h2 className="mt-5 text-[clamp(2.7rem,5vw,2.1rem)] italic leading-none text-[#292522]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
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
