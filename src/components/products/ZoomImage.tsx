import { useRef, useState, type MouseEvent } from 'react'

const LEVELS = [1, 2, 3.5]

/** Tap or click to zoom further at that spot; swipe or scroll to pan. */
export default function ZoomImage({ src, alt }: { src: string; alt: string }) {
  const box = useRef<HTMLDivElement>(null)
  const base = useRef(0)
  const [level, setLevel] = useState(0)

  const next = (e: MouseEvent<HTMLImageElement>) => {
    e.stopPropagation()
    const img = e.currentTarget
    const r = img.getBoundingClientRect()
    const fx = (e.clientX - r.left) / r.width
    const fy = (e.clientY - r.top) / r.height
    if (level === 0) base.current = r.width
    setLevel((level + 1) % LEVELS.length)
    requestAnimationFrame(() => {
      const el = box.current
      if (!el) return
      el.scrollTo(img.offsetLeft + fx * img.offsetWidth - el.clientWidth / 2, img.offsetTop + fy * img.offsetHeight - el.clientHeight / 2)
    })
  }

  return (
    <div ref={box} data-lenis-prevent className="absolute inset-0 flex overflow-auto overscroll-contain">
      <img
        src={src}
        alt={alt}
        decoding="async"
        onClick={next}
        style={level ? { width: base.current * LEVELS[level] } : undefined}
        className={`m-auto shrink-0 select-none ${level ? 'max-w-none' : 'max-h-[92svh] max-w-[94vw] object-contain'} ${level === LEVELS.length - 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
      />
    </div>
  )
}
