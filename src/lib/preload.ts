import { criticalImages, preloadOrder } from '@/data/images'

// Held at module level so the browser keeps the decoded bitmaps around.
const held: HTMLImageElement[] = []

function load(url: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image()
    img.decoding = 'async'
    img.src = url
    held.push(img)
    // decode() resolves once the bitmap is ready to paint — no decode hitch on first view.
    img.decode().then(() => resolve(), () => resolve())
  })
}

/** Resolves when the hero is decoded (or after a safety timeout). */
export function preloadCritical(timeoutMs = 6000): Promise<void> {
  return Promise.race([
    Promise.all(criticalImages.map(load)).then(() => undefined),
    new Promise<void>((resolve) => setTimeout(resolve, timeoutMs)),
  ])
}

/** Runs work only when the browser is idle, so it never competes with the first paint or scrolling. */
export function whenIdle(task: () => void, timeout = 4000) {
  const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback
  if (ric) ric(task, { timeout })
  else window.setTimeout(task, 1500)
}

function onSlowConnection() {
  const c = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection
  return Boolean(c?.saveData) || c?.effectiveType === 'slow-2g' || c?.effectiveType === '2g'
}

/**
 * Warms the photos a visitor is most likely to meet next, one at a time and only while the browser is idle,
 * so scrolling rarely waits on a download without the warm-up itself slowing the first screen down.
 */
export function preloadRest(limit = 16) {
  if (onSlowConnection()) return
  const queue = [...new Set(preloadOrder)].filter((u) => !criticalImages.includes(u)).slice(0, limit)
  const concurrency = 1
  const worker = async () => {
    while (queue.length) {
      const next = queue.shift()
      if (next) await load(next)
    }
  }
  whenIdle(() => {
    for (let i = 0; i < concurrency; i++) void worker()
  })
}
