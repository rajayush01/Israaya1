import { useState, useRef, useEffect } from 'react'
import { sized } from '@/lib/img'
import { createPortal } from 'react-dom'
import { AnimatePresence, m } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react'
import useScrollLock from '@/hooks/useScrollLock'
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
  const [zoomed, setZoomed] = useState(false)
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

  // Full-image viewer: freeze the page behind it and support Esc / arrow keys.
  useScrollLock(zoomed)
  useEffect(() => {
    if (!zoomed) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(false)
      else if (e.key === 'ArrowLeft') setActive((a) => (imageCount ? (a - 1 + imageCount) % imageCount : a))
      else if (e.key === 'ArrowRight') setActive((a) => (imageCount ? (a + 1) % imageCount : a))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoomed, imageCount])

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
        loading="lazy"
        decoding="async"
        src={sized(img, 220)}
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
                src={sized(images[active], 1400)}
                alt={`${name} ${active + 1}`}
                loading="eager"
                decoding="async"
                {...slide}
                onClick={() => setZoomed(true)}
                className="absolute inset-0 w-full h-full object-cover object-top cursor-zoom-in"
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
      {/* ── Full image viewer: the whole photo, uncropped ── */}
      {createPortal(
        <AnimatePresence>
          {zoomed && !isVideo && (
            <m.div
              key="lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
              className="fixed inset-0 z-[1000] flex items-center justify-center bg-ivory"
              onClick={() => setZoomed(false)}
              role="dialog"
              aria-modal="true"
              aria-label={`${name} full image`}
            >
              <img
                key={active}
                src={sized(images[active], 2000)}
                alt={`${name} ${active + 1}`}
                decoding="async"
                onClick={(e) => e.stopPropagation()}
                className="max-h-[92svh] max-w-[94vw] object-contain select-none"
              />

              <button
                onClick={(e) => { e.stopPropagation(); setZoomed(false) }}
                className="absolute right-4 top-4 md:right-8 md:top-8 w-11 h-11 rounded-full bg-softwhite/90 border border-charcoal/10 flex items-center justify-center hover:bg-softwhite transition-colors"
                aria-label="Close full image"
              >
                <X size={18} strokeWidth={1.3} />
              </button>

              {imageCount > 1 && (
                <>
                  <button
                    onClick={(e) => { e.stopPropagation(); setActive((a) => (a - 1 + imageCount) % imageCount) }}
                    className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-softwhite/90 border border-charcoal/10 flex items-center justify-center hover:bg-softwhite transition-colors"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={18} strokeWidth={1.3} />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); setActive((a) => (a + 1) % imageCount) }}
                    className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-softwhite/90 border border-charcoal/10 flex items-center justify-center hover:bg-softwhite transition-colors"
                    aria-label="Next image"
                  >
                    <ChevronRight size={18} strokeWidth={1.3} />
                  </button>
                  <p className="absolute bottom-5 inset-x-0 text-center text-[10px] tracking-label uppercase text-brown/60">
                    {active + 1} / {imageCount}
                  </p>
                </>
              )}
            </m.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  )
}
