/** Inline loader shown while data is being fetched from the API (no local fallback content). */
export default function DataLoader({
  label = 'Loading',
  className = 'min-h-[40vh]',
}: {
  label?: string
  className?: string
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={`flex flex-col items-center justify-center gap-4 ${className}`}
    >
      <span className="block w-8 h-8 rounded-full border border-charcoal/15 border-t-champagne animate-spin" />
      <span className="text-[10px] tracking-label uppercase text-brown/50">{label}</span>
    </div>
  )
}
