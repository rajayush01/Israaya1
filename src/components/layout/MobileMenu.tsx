import { Link } from 'react-router-dom'
import { m } from 'framer-motion'
import { X } from 'lucide-react'
import { siteImages } from '@/data/images'
import { useAuth } from '@/lib/auth'

const links = [
  { label: 'Shop', to: '/shop' },
  { label: 'Collections', to: '/collections' },
  { label: 'About', to: '/about' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
]

export default function MobileMenu({ onClose }: { onClose: () => void }) {
  const signedIn = useAuth((s) => Boolean(s.token))
  const items = [...links, signedIn ? { label: 'My Account', to: '/account' } : { label: 'Sign In', to: '/login' }]
  return (
    <m.div
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
      className="fixed inset-0 z-[60] bg-charcoal"
    >
      <div
        className="absolute inset-0 opacity-30 bg-cover bg-center"
        style={{
          backgroundImage: `url('${siteImages.menuBackground}')`,
        }}
      />
      <div className="relative h-full flex flex-col">
        <div className="flex justify-between items-center px-6 py-7">
          <span className="font-display text-xl tracking-[0.15em] text-softwhite">
            ISRAAYA
          </span>
          <button onClick={onClose} className="text-softwhite" aria-label="Close menu">
            <X size={24} strokeWidth={1.2} />
          </button>
        </div>

        <nav className="flex-1 flex flex-col justify-center px-8 gap-2">
          {items.map((link, i) => (
            <m.div
              key={link.to}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.08, duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
            >
              <Link
                to={link.to}
                onClick={onClose}
                className="font-display text-2xl sm:text-3xl text-softwhite/90 py-2 sm:py-3 block"
              >
                {link.label}
              </Link>
            </m.div>
          ))}
        </nav>

        <div className="px-8 pb-10 text-softwhite/50 text-xs tracking-label uppercase">
          Made in India. Worn Around the World.
        </div>
      </div>
    </m.div>
  )
}
