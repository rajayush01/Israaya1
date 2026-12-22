/** Marks every image and video that is still downloading, so CSS can draw a spinner on it. */
export function installMediaLoader() {
  const done = (el: EventTarget | null) => {
    if (el instanceof HTMLImageElement || el instanceof HTMLVideoElement) delete el.dataset.loading
  }
  const mark = (el: Element) => {
    if (el instanceof HTMLImageElement && !el.complete) el.dataset.loading = '1'
    else if (el instanceof HTMLVideoElement && !el.poster && el.readyState < 2) el.dataset.loading = '1'
  }
  const scan = (node: Node) => {
    if (!(node instanceof Element)) return
    mark(node)
    node.querySelectorAll('img,video').forEach(mark)
  }
  for (const type of ['load', 'loadeddata', 'error']) document.addEventListener(type, (e) => done(e.target), true)
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'attributes') mark(m.target as Element)
      else m.addedNodes.forEach(scan)
    }
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'srcset'] })
  scan(document.body)
}
