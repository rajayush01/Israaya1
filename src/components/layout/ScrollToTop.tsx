import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getLenis } from '@/hooks/useSmoothScroll'

/** Jump to the top instantly (works with Lenis smooth scroll and with native scrolling). */
export function scrollToTopNow() {
  const lenis = getLenis()
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  window.scrollTo(0, 0)
  document.documentElement.scrollTop = 0
  document.body.scrollTop = 0
}

/**
 * Makes every navigation land at the top of the page:
 *  - clicking any internal link that points at the page you are already on scrolls up smoothly
 *  - query-string changes on the same page (search results, filters) jump to the top
 * Route changes are handled in App's AnimatedRoutes, right after the old page has faded out.
 */
export default function ScrollToTop() {
  const { search } = useLocation()

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
  }, [])

  useEffect(() => {
    scrollToTopNow()
  }, [search])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const anchor = (e.target as HTMLElement | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return
      const href = anchor.getAttribute('href') || ''
      if (!href || href.startsWith('#') || /^(mailto:|tel:|javascript:)/i.test(href)) return
      const url = new URL(anchor.href, window.location.href)
      if (url.origin !== window.location.origin) return
      if (url.pathname === window.location.pathname) {
        const lenis = getLenis()
        if (lenis) lenis.scrollTo(0, { duration: 0.9, force: true })
        else window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
