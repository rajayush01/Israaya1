import { useState, useRef, useEffect } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play } from 'lucide-react'
import productVideo from '@/assets/video/Hansa.mp4'

// Images come first; a product video, when present, is always the last slide.

export default function ProductGallery({
  images,
  videos = [],
  name,
}: {
  images: string[]
  videos?: string[]
  name: string
}) {
  const videoItems = videos.length ? videos : name === 'Hansa' ? [productVideo] : []
  const imageCount = images.length
  const total = imageCount + videoItems.length
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(0)
  const videoRef = useRef<HTMLVideoElement>(null)
  const isVideo = active >= imageCount
  const video = videoItems[active - imageCount]

  // A different colour variant brings a different set of slides — always start on the first image.
  const signature = `${images.join('|')}#${videoItems.join('|')}`
  useEffect(() => {
    setActive(0)
    setDirection(0)
  }, [signature])

  const goTo = (next: number) => {
    if (!total) return
    const target = (next + total) % total
    if (target === active) return
    setDirection(next > active ? 1 : -1)
    setActive(target)
  }

  // Pause video whenever user navigates away from it
  useEffect(() => {
    if (!isVideo) videoRef.current?.pause()
  }, [active, isVideo])

  const slide = {
    initial: { x: direction >= 0 ? '100%' : '-100%', opacity: 0.4 },
    animate: { x: 0, opacity: 1 },
    exit: { x: direction >= 0 ? '-100%' : '100%', opacity: 0.4 },
    transition: { duration: 0.55, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] },
  }

  const imageThumb = (img: string, i: number, size: 'rail' | 'strip') => (
    <button
      key={`img-${i}`}
      onClick={() => goTo(i)}
      className={`overflow-hidden border transition-colors duration-300 ${size === 'strip' ? 'shrink-0 w-16' : ''} ${
        active === i ? 'border-charcoal' : 'border-transparent hover:border-charcoal/30'
      }`}
      aria-label={`View image ${i + 1}`}
    >
      <img
        loading="eager"
        decoding="async"
        src={img}
        alt={`${name} thumbnail ${i + 1}`}
        className="w-full aspect-[3/4] object-cover object-top"
      />
    </button>
  )

  const videoThumb = (videoItem: string, index: number, size: 'rail' | 'strip') => (
    <button
      key={`video-${videoItem}`}
      onClick={() => goTo(imageCount + index)}
      className={`relative overflow-hidden border transition-colors duration-300 ${size === 'strip' ? 'shrink-0 w-16' : ''} ${
        active === imageCount + index ? 'border-charcoal' : 'border-transparent hover:border-charcoal/30'
      }`}
      aria-label={`View video ${index + 1}`}
    >
      <video
        src={videoItem}
        className="w-full aspect-[3/4] object-cover object-top pointer-events-none"
        muted
        playsInline
        preload="metadata"
      />
      <div className="absolute inset-0 flex items-center justify-center bg-charcoal/20">
        <div className="w-6 h-6 rounded-full bg-ivory/90 flex items-center justify-center">
          <Play size={9} strokeWidth={1.5} className="ml-0.5" />
        </div>
      </div>
    </button>
  )

  return (
    <div className="md:h-full md:flex md:flex-col">
      <div className="flex gap-4 md:gap-5 md:flex-1 md:min-h-0">
        {/* ── Thumbnail rail (desktop): images first, video last ── */}
        <div className="hidden sm:flex flex-col gap-3 w-16 md:w-20 shrink-0 md:max-h-full md:overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {images.map((img, i) => imageThumb(img, i, 'rail'))}
          {videoItems.map((v, i) => videoThumb(v, i, 'rail'))}
        </div>

        {/* ── Main viewer ── */}
        <div className="relative flex-1 aspect-[3/4] md:aspect-auto md:h-full overflow-hidden bg-champagne/20">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            {isVideo ? (
              <m.div
                key={`video-${active}`}
                {...slide}
                className="absolute inset-0 w-full h-full"
              >
                <video
                  ref={videoRef}
                  src={video}
                  controls
                  playsInline
                  preload="metadata"
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
              </m.div>
            ) : (
              <m.img
                key={`img-${active}`}
                src={images[active]}
                alt={`${name} ${active + 1}`}
                loading="eager"
                decoding="async"
                {...slide}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
            )}
          </AnimatePresence>

          {total > 1 && (
            <>
              <button
                onClick={() => goTo(active - 1)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-ivory/90 flex items-center justify-center hover:bg-ivory transition-colors z-10"
                aria-label="Previous"
              >
                <ChevronLeft size={16} strokeWidth={1.4} />
              </button>
              <button
                onClick={() => goTo(active + 1)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-ivory/90 flex items-center justify-center hover:bg-ivory transition-colors z-10"
                aria-label="Next"
              >
                <ChevronRight size={16} strokeWidth={1.4} />
              </button>
            </>
          )}

          {/* Dot indicators */}
          <div className="absolute bottom-4 inset-x-0 flex items-center justify-center gap-1.5 z-10">
            {Array.from({ length: total }).map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-1 rounded-full transition-[width,background-color] duration-300 ${
                  i === active ? 'w-6 bg-charcoal' : 'w-1.5 bg-charcoal/25'
                }`}
                aria-label={i >= imageCount ? `View video ${i - imageCount + 1}` : `Go to image ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Thumbnail strip (mobile): images first, video last ── */}
      <div className="sm:hidden flex gap-3 mt-4 overflow-x-auto">
        {images.map((img, i) => imageThumb(img, i, 'strip'))}
        {videoItems.map((v, i) => videoThumb(v, i, 'strip'))}
      </div>
    </div>
  )
}
