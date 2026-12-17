import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Eye, EyeOff, Package, Heart, Sparkles } from 'lucide-react'
import { ApiError, safeRedirect, signIn, signUp, useAuth } from '@/lib/auth'
import { siteImages } from '@/data/images'

type Mode = 'signin' | 'signup'
type Fields = { fullName: string; email: string; phone: string; password: string; confirm: string }
type Errors = Partial<Record<keyof Fields, string>>

const EMPTY: Fields = { fullName: '', email: '', phone: '', password: '', confirm: '' }

const perks = [
  { icon: Package, text: 'Track every order, start to finish' },
  { icon: Heart, text: 'Save pieces to your wishlist' },
  { icon: Sparkles, text: 'First access to new collections' },
]

const inputClass = (error?: string) =>
  `peer w-full bg-transparent border-0 border-b px-0 pt-1 pb-3 text-[15px] text-charcoal outline-none transition-colors duration-300 placeholder:text-brown/30 ${
    error ? 'border-burgundy' : 'border-charcoal/25 focus:border-charcoal'
  }`

function validate(mode: Mode, f: Fields): Errors {
  const e: Errors = {}
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = 'Enter a valid email address.'
  if (mode === 'signin') {
    if (!f.password) e.password = 'Enter your password.'
    return e
  }
  if (f.fullName.trim().length < 2) e.fullName = 'Enter your full name.'
  if (f.phone.replace(/\D/g, '').length < 7) e.phone = 'Enter a valid phone number.'
  if (f.password.length < 8) e.password = 'Use at least 8 characters.'
  if (f.confirm !== f.password) e.confirm = 'Passwords do not match.'
  return e
}

function strength(pw: string) {
  let s = 0
  if (pw.length >= 8) s++
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++
  if (/\d/.test(pw)) s++
  if (/[^A-Za-z0-9]/.test(pw) || pw.length >= 12) s++
  return s
}
const strengthLabel = ['Too short', 'Weak', 'Fair', 'Good', 'Strong']

export default function Login() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const token = useAuth((s) => s.token)
  const redirect = safeRedirect(params.get('redirect'))
  const mode: Mode = params.get('mode') === 'signup' ? 'signup' : 'signin'

  const [fields, setFields] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [serverError, setServerError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  if (token && !submitting) return <Navigate to={redirect} replace />

  const switchMode = (next: Mode) => {
    if (next === mode) return
    const copy = new URLSearchParams(params)
    if (next === 'signup') copy.set('mode', 'signup')
    else copy.delete('mode')
    setParams(copy, { replace: true })
    setErrors({})
    setServerError(null)
  }

  const bind = (key: keyof Fields) => ({
    name: key,
    value: fields[key],
    'aria-invalid': Boolean(errors[key]),
    onChange: (e: ChangeEvent<HTMLInputElement>) => {
      setFields((prev) => ({ ...prev, [key]: e.target.value }))
      if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
    },
  })

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (submitting) return
    const found = validate(mode, fields)
    setErrors(found)
    if (Object.keys(found).length) return

    setSubmitting(true)
    setServerError(null)
    try {
      if (mode === 'signin') await signIn(fields.email.trim(), fields.password)
      else
        await signUp({
          fullName: fields.fullName.trim(),
          email: fields.email.trim(),
          phone: fields.phone.trim(),
          password: fields.password,
        })
      navigate(redirect, { replace: true })
    } catch (error) {
      setServerError(error instanceof ApiError ? error.message : 'Something went wrong. Please try again.')
      setSubmitting(false)
    }
  }

  const label = 'block text-[10px] tracking-label uppercase text-brown/60 mb-1'
  const err = (key: keyof Fields) =>
    errors[key] ? (
      <span role="alert" className="block text-xs text-burgundy mt-2">
        {errors[key]}
      </span>
    ) : null

  const score = strength(fields.password)
  const reveal = {
    initial: { opacity: 0, height: 0 },
    animate: { opacity: 1, height: 'auto' },
    exit: { opacity: 0, height: 0 },
    transition: { duration: 0.35, ease: [0.2, 0.7, 0.2, 1] as const },
    style: { overflow: 'hidden' },
  }

  const eyeButton = (
    <button
      type="button"
      onClick={() => setShowPassword((v) => !v)}
      aria-label={showPassword ? 'Hide password' : 'Show password'}
      className="absolute right-0 top-1/2 -translate-y-[60%] p-2 text-brown/50 hover:text-charcoal transition-colors"
    >
      {showPassword ? <EyeOff size={17} strokeWidth={1.4} /> : <Eye size={17} strokeWidth={1.4} />}
    </button>
  )

  return (
    <div className="min-h-screen grid lg:grid-cols-[1.05fr_1fr] bg-softwhite">
      {/* Editorial panel */}
      <aside className="hidden lg:flex relative bg-charcoal overflow-hidden">
        <img
          src={siteImages.newsletter}
          alt=""
          loading="eager"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/25 to-charcoal/40" />

        <div className="relative z-10 flex flex-col justify-between w-full p-12 xl:p-16">
          <Link to="/" className="font-display text-softwhite text-xl tracking-[0.35em] uppercase">
            Israaya
          </Link>

          <div>
            <p className="text-[10px] tracking-label uppercase text-softwhite/60 mb-5">Made in India</p>
            <p className="font-display italic text-3xl xl:text-4xl text-softwhite leading-snug max-w-md">
              Worn around
              <br />
              the world.
            </p>

            <ul className="mt-10 space-y-4 border-t border-softwhite/20 pt-8 max-w-sm">
              {perks.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-4 text-sm text-softwhite/80">
                  <Icon size={16} strokeWidth={1.3} className="shrink-0 text-softwhite/60" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>

      {/* Form panel */}
      <main className="flex items-center justify-center px-6 pt-36 pb-20 lg:pt-24 lg:px-12">
        <div className="w-full max-w-[420px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-[10px] tracking-label uppercase text-brown/60">
                {mode === 'signin' ? 'Welcome back' : 'Create your account'}
              </p>
              <h1 className="font-display text-3xl md:text-4xl mt-3 leading-[1.1]">
                {mode === 'signin' ? 'Sign in to Israaya' : 'Join Israaya'}
              </h1>
              <p className="text-sm text-brown/60 mt-3 leading-relaxed">
                {mode === 'signin'
                  ? 'Access your orders, wishlist and saved details.'
                  : 'Create an account for faster checkout and order tracking.'}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Tabs */}
          <div className="relative grid grid-cols-2 mt-9 mb-9 border-b border-charcoal/15" role="tablist">
            {(['signin', 'signup'] as const).map((m) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={mode === m}
                onClick={() => switchMode(m)}
                className={`py-3 text-[11px] tracking-label uppercase transition-colors duration-300 ${
                  mode === m ? 'text-charcoal' : 'text-brown/45 hover:text-charcoal'
                }`}
              >
                {m === 'signin' ? 'Sign in' : 'Create account'}
              </button>
            ))}
            <motion.span
              aria-hidden="true"
              className="absolute -bottom-px left-0 h-px w-1/2 bg-charcoal"
              animate={{ x: mode === 'signin' ? '0%' : '100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 36 }}
            />
          </div>

          <form onSubmit={onSubmit} noValidate className="space-y-6">
            <AnimatePresence initial={false}>
              {mode === 'signup' && (
                <motion.div key="signup-top" {...reveal} className="space-y-6">
                  <label className="block">
                    <span className={label}>Full name</span>
                    <input {...bind('fullName')} autoComplete="name" className={inputClass(errors.fullName)} />
                    {err('fullName')}
                  </label>
                  <label className="block">
                    <span className={label}>Phone / WhatsApp</span>
                    <input
                      {...bind('phone')}
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      className={inputClass(errors.phone)}
                    />
                    {err('phone')}
                  </label>
                </motion.div>
              )}
            </AnimatePresence>

            <label className="block">
              <span className={label}>Email</span>
              <input
                {...bind('email')}
                type="email"
                inputMode="email"
                autoComplete="email"
                className={inputClass(errors.email)}
              />
              {err('email')}
            </label>

            <label className="block">
              <span className={label}>Password</span>
              <span className="relative block">
                <input
                  {...bind('password')}
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                  className={`${inputClass(errors.password)} pr-10`}
                />
                {eyeButton}
              </span>
              {err('password')}

              {mode === 'signup' && fields.password && (
                <span className="block mt-3">
                  <span className="flex gap-1.5">
                    {[1, 2, 3, 4].map((i) => (
                      <span
                        key={i}
                        className={`h-[2px] flex-1 transition-colors duration-300 ${
                          i <= score ? (score <= 1 ? 'bg-burgundy' : 'bg-charcoal') : 'bg-charcoal/15'
                        }`}
                      />
                    ))}
                  </span>
                  <span className="block text-[11px] text-brown/55 mt-1.5">{strengthLabel[score]}</span>
                </span>
              )}
            </label>

            <AnimatePresence initial={false}>
              {mode === 'signup' && (
                <motion.div key="signup-confirm" {...reveal}>
                  <label className="block">
                    <span className={label}>Confirm password</span>
                    <input
                      {...bind('confirm')}
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      className={inputClass(errors.confirm)}
                    />
                    {err('confirm')}
                  </label>
                </motion.div>
              )}
            </AnimatePresence>

            {serverError && (
              <p role="alert" className="border-l-2 border-burgundy bg-burgundy/5 px-4 py-3 text-sm text-burgundy">
                {serverError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="group relative w-full overflow-hidden bg-charcoal text-softwhite py-4 text-xs tracking-label uppercase transition-colors duration-500 hover:bg-burgundy disabled:opacity-70 disabled:cursor-wait"
            >
              <span className="inline-flex items-center justify-center gap-3">
                {submitting && (
                  <span className="h-3.5 w-3.5 rounded-full border border-softwhite/40 border-t-softwhite animate-spin" />
                )}
                {submitting ? 'Please wait' : mode === 'signin' ? 'Sign in' : 'Create account'}
              </span>
            </button>

            {mode === 'signup' && (
              <p className="text-[11px] leading-relaxed text-brown/50 text-center">
                By creating an account you agree to our terms and privacy policy.
              </p>
            )}
          </form>

          <div className="mt-10 pt-6 border-t border-charcoal/10 flex items-center justify-between text-sm text-brown/70">
            <span>
              {mode === 'signin' ? 'New to Israaya? ' : 'Already a member? '}
              <button
                type="button"
                onClick={() => switchMode(mode === 'signin' ? 'signup' : 'signin')}
                className="underline-reveal text-charcoal"
              >
                {mode === 'signin' ? 'Create an account' : 'Sign in'}
              </button>
            </span>
            <Link to="/shop" className="underline-reveal text-xs text-brown/60">
              Continue browsing
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}