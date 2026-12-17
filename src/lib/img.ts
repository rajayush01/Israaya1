/**
 * Every photo lives on R2 as a full-size original.
 * wsrv.nl resizes images and converts them to WebP to reduce
 * network transfer, decoding cost, and scrolling jank.
 *
 * Once images are pre-resized on R2, set USE_IMAGE_RESIZER = false.
 */
export const USE_IMAGE_RESIZER = true

/**
 * Standard image widths used by migrated components.
 */
export const tiers = {
  hero: 1920,
  half: 1200,
  card: 800,
  thumb: 600,
} as const

export type Tier = keyof typeof tiers

/**
 * Build a resized image URL.
 *
 * Supports:
 *   sized(url, 800)
 *   sized(url, 800, { grey: true })
 *   sized(url, 'card')
 */
export function sized(
  url: string,
  widthOrTier: number | Tier,
  opts: { grey?: boolean } = {},
): string {
  if (!USE_IMAGE_RESIZER || !url) return url
  // Leave local assets, data/blob URIs, SVG/GIF and already-resized URLs untouched.
  if (!/^https?:\/\//i.test(url) || /\.(svg|gif)(\?|$)/i.test(url) || url.includes('wsrv.nl')) return url

  const width =
    typeof widthOrTier === 'number'
      ? widthOrTier
      : tiers[widthOrTier]

  return `https://wsrv.nl/?url=${encodeURIComponent(url)}&w=${width}&output=webp&q=75${
    opts.grey ? '&filt=greyscale' : ''
  }`
}

/**
 * Responsive srcset so phones download ~400px images instead of 900px+ ones.
 *   <img src={sized(url, 800)} srcSet={srcSetOf(url, [400, 800, 1200])} sizes="(min-width:768px) 33vw, 50vw" />
 */
export function srcSetOf(url: string, widths: number[] = [400, 800, 1200]): string | undefined {
  if (!USE_IMAGE_RESIZER || !/^https?:\/\//i.test(url) || url.includes('wsrv.nl')) return undefined
  return widths.map((w) => `${sized(url, w)} ${w}w`).join(', ')
}

/**
 * Resolve the original R2 URL from a wsrv.nl URL.
 */
function originalOf(src: string): string | null {
  try {
    const url = new URL(src)

    return url.hostname === 'wsrv.nl'
      ? url.searchParams.get('url')
      : null
  } catch {
    return null
  }
}

/**
 * Global fallback: retry failed resized images using the original URL.
 * Install once in main.tsx.
 */
export function installImageFallback() {
  if (typeof document === 'undefined') return

  document.addEventListener(
    'error',
    (event) => {
      const el = event.target

      if (
        !(el instanceof HTMLImageElement) ||
        el.dataset.fallback
      ) {
        return
      }

      const original = originalOf(el.currentSrc || el.src)

      if (!original) return

      el.dataset.fallback = '1'
      el.removeAttribute('srcset')
      el.src = original
    },
    true,
  )
}

const highPriority = {
  fetchpriority: 'high',
} as const

/**
 * Backward-compatible image props for React and Framer Motion.
 *
 * Examples:
 *   <img {...imgProps(url, 'card')} />
 *   <m.img {...imgProps(url, 'hero', true)} />
 *
 * priority = true:
 *   eager loading + high fetch priority
 *
 * priority = false:
 *   lazy loading + default fetch priority
 */
export function imgProps(
  url: string,
  tier: Tier,
  priority = false,
) {
  return {
    src: sized(url, tier),
    loading: priority ? ('eager' as const) : ('lazy' as const),
    decoding: 'async' as const,
    ...(priority ? highPriority : {}),
  }
}

