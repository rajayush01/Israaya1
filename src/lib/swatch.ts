const COLORS: Record<string, string> = {
  'sea green': '#3C8D7E', 'powder blue': '#B7D3E8', 'off white': '#F1EBDD', 'bottle green': '#0B4F3A', 'royal blue': '#2A4BA0',
  pista: '#B9D3A0', mint: '#BFE0CC', sage: '#A3B18A', olive: '#808A4F', emerald: '#0F6B4F', green: '#4F8F5B', lime: '#B5CC3A',
  ivory: '#F3ECDD', cream: '#EFE6D2', white: '#FAF8F3', beige: '#D9C7A7', champagne: '#D8C29B', gold: '#C6A15B', silver: '#BDBDBD',
  grey: '#9A9A9A', gray: '#9A9A9A', black: '#1D1A18', peach: '#F4B8A0', coral: '#EE7F6D', orange: '#E58B3A', mustard: '#D9A62E',
  yellow: '#E8C547', marigold: '#EFA927', rust: '#B5532F', terracotta: '#C2674A', brown: '#7A5236', tan: '#B58B5E',
  blush: '#F0C9C9', rose: '#D9808F', pink: '#E89BB0', rani: '#C9186B', fuchsia: '#C2185B', magenta: '#B5176E', mauve: '#B48291',
  red: '#B3262E', maroon: '#6E1423', wine: '#6B1D2F', burgundy: '#6E1423', lavender: '#BFA9D9', lilac: '#C8B2DB',
  purple: '#6C4A8F', plum: '#6A3A5E', indigo: '#35357A', teal: '#2C7A7B', turquoise: '#3FB8AF', aqua: '#7FD0CF',
  sky: '#8EC3E6', blue: '#3A64A8', navy: '#1F2A4A',
}

/** CSS background for a typed colour name, or null when the name is not recognised. */
export function swatchFromName(name: string): string | null {
  let rest = (name || '').toLowerCase()
  const hits: [number, string][] = []
  // Longest names first, so "off white" is not also counted as "white".
  for (const word of Object.keys(COLORS).sort((a, b) => b.length - a.length)) {
    const at = rest.search(new RegExp(`\\b${word}\\b`))
    if (at < 0) continue
    hits.push([at, COLORS[word]])
    rest = rest.replace(word, ' '.repeat(word.length))
  }
  const [a, b] = hits.sort((x, y) => x[0] - y[0]).map((h) => h[1])
  if (!a) return null
  return b ? `linear-gradient(135deg, ${a}, ${b})` : a
}
