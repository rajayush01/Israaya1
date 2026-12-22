import { useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import InstagramIcon from '@/components/ui/InstagramIcon'

const WORDMARK = 'ISRAAYA'.split('')

const COLUMNS = [
  {
    title: 'Shop',
    links: [
      { label: 'Nikhaar Collection', to: '/collections/nikhaar' },
      { label: 'All Products', to: '/shop' },
      { label: 'Manage Store', to: import.meta.env.VITE_ADMIN_URL || 'http://localhost:5174' },
    ],
  },
  {
    title: 'Customer Care',
    links: [
      { label: 'Contact Us', to: '/contact' },
      { label: 'FAQs', to: '/faqs' },
      { label: 'Shipping & Delivery', to: '/shipping' },
      { label: 'Returns & Exchanges', to: '/returns' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms & Conditions', to: '/terms' },
      { label: 'Shipping Policy', to: '/shipping' },
      { label: 'Return & Exchange Policy', to: '/returns' },
    ],
  },
]

const heading = 'mb-4 text-xs uppercase tracking-label text-softwhite/50'
const linkStyle = 'text-sm text-softwhite/70 underline-offset-4 transition-colors hover:text-softwhite hover:underline'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const subscribe = (e: FormEvent) => {
    e.preventDefault()
    if (email) setSubscribed(true)
  }

  return (
    <footer className="overflow-hidden bg-charcoal pt-16 text-softwhite md:pt-24">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-b border-softwhite/10 pb-14 md:grid-cols-3 lg:grid-cols-5">
          {COLUMNS.map((column) => (
            <FooterCol key={column.title} title={column.title}>
              {column.links.map(({ label, to }) => (
                <li key={label}>
                  {to.startsWith('http') ? (
                    <a href={to} target="_blank" rel="noreferrer" className={linkStyle}>{label}</a>
                  ) : (
                    <Link to={to} className={linkStyle}>{label}</Link>
                  )}
                </li>
              ))}
            </FooterCol>
          ))}

          <FooterCol title="Follow">
            <li>
              <a
                href="https://www.instagram.com/israayaindiaofficial/"
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 ${linkStyle}`}
              >
                <InstagramIcon size={15} />
                Instagram
              </a>
            </li>
          </FooterCol>

          <div className="col-span-2 md:col-span-2 lg:col-span-1">
            <p className={heading}>Letters from Israaya</p>
            {subscribed ? (
              <p className="text-sm text-champagne">You're on the list.</p>
            ) : (
              <form onSubmit={subscribe} className="flex items-center gap-3 border-b border-softwhite/30 pb-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email"
                  aria-label="Your email"
                  className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-softwhite/40 md:text-sm"
                />
                <button type="submit" className="shrink-0 text-xs uppercase tracking-label text-champagne">
                  Subscribe →
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 pt-8 text-[11px] tracking-wide text-softwhite/40 md:flex-row">
          <span>© {new Date().getFullYear()} Israaya India</span>
          <span>Made in India.</span>
        </div>
      </div>

      {/* Wordmark: letters rise from the centre outwards. The parent is observed, so it also works on phones. */}
      <motion.div
        initial="hidden"
        whileInView="shown"
        viewport={{ amount: 0.2 }}
        aria-label="Israaya"
        role="img"
        className="mt-14 flex w-full items-end justify-center overflow-hidden px-2 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:mt-28"
      >
        {WORDMARK.map((letter, index) => (
          <motion.span
            key={index}
            aria-hidden="true"
            variants={{
              hidden: { opacity: 0, y: '60%' },
              shown: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, delay: Math.abs(index - 3) * 0.16, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="shrink-0 font-display text-[22vw] leading-[0.8] text-champagne md:text-[19vw] lg:text-[17vw]"
          >
            {letter}
          </motion.span>
        ))}
      </motion.div>
    </footer>
  )
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className={heading}>{title}</p>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  )
}