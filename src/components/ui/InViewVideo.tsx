import { useEffect, useRef, useState } from 'react'

type Props = {
  src: string
  poster?: string
  className?: string
}

const saveData = () =>
  Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData)

/**
 * Autoplaying muted loop that is gentle on the browser:
 *  - nothing is downloaded until the video is about to scroll into view,
 *  - it plays only while visible (and pauses when the tab is hidden),
 *  - far off-screen it is unloaded again so ten reels never hold ten decoders at once.
 * Respects reduced-motion / data-saver (the poster stays instead).
 */
export default function InViewVideo({ src, poster, className = '' }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const [active, setActive] = useState(false)
  const visibleRef = useRef(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || saveData()) return

    const sync = () => {
      if (visibleRef.current && !document.hidden) video.play().catch(() => {})
      else video.pause()
    }

    // Near-screen: load + play. Far-screen: unload.
    const near = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: '600px 0px' })
    const inView = new IntersectionObserver(
      ([e]) => {
        visibleRef.current = e.isIntersecting
        sync()
      },
      { threshold: 0.15 },
    )
    near.observe(video)
    inView.observe(video)
    document.addEventListener('visibilitychange', sync)
    return () => {
      near.disconnect()
      inView.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  // Attach / detach the source as the video comes near / leaves.
  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (active) {
      if (!video.getAttribute('src')) {
        video.src = src
        video.load()
      }
    } else if (video.getAttribute('src')) {
      video.pause()
      video.removeAttribute('src')
      video.load()
    }
  }, [active, src])

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      disablePictureInPicture
      controlsList="nodownload noplaybackrate"
      preload="none"
      onLoadedData={() => {
        if (visibleRef.current && !document.hidden) ref.current?.play().catch(() => {})
      }}
      poster={poster}
      className={className}
    />
  )
}
