import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { ApiError, safeRedirect, signIn, signUp, useAuth } from '@/lib/auth'
import { siteImages } from '@/data/images'

type Mode = 'signin' | 'signup'

type Fields = { fullName: string; email: string; phone: string; password: string; confirm: string }
const EMPTY: Fields = { fullName: '', email: '', phone: '', password: '', confirm: '' }

const inputClass = (error?: string) =>
  `w-full bg-softwhite border px-4 py-3 text-sm outline-none transition-colors placeholder:text-brown/35 focus:border-charcoal ${
    error ? 'border-burgundy' : 'border-charcoal/20'
  }`

function validate(mode: Mode, f: Fields): Partial<Record<keyof Fields, string>> {
  const e: Partial<Record<keyof Fields, string>> = {}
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

export default function Login() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const token = useAuth((s) => s.token)
  const redirect = safeRedirect(params.get('redirect'))
  const mode: Mode = params.get('mode') === 'signup' ? 'signup' : 'signin'

  const [fields, setFields] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({})
  const [serverError, setServerError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  if (token && !submitting) return <Navigate to={redirect} replace />

  const switchMode = (next: Mode) => {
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

  const label = 'block text-[10px] tracking-label uppercase text-brown/60 mb-2'
  const err = (key: keyof Fields) =>
    errors[key] ? (
      <span role="alert" className="block text-xs text-burgundy mt-1.5">
        {errors[key]}
      </span>
    ) : null

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:block relative bg-charcoal">
        <img
          src={siteImages.newsletter}
          alt=""
          loading="eager"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-charcoal/20" />
        <p className="absolute bottom-12 left-12 right-12 font-display italic text-2xl text-softwhite leading-snug">
          Made in India.
          <br />
          Worn around the world.
        </p>
      </div>

      <div className="flex items-center justify-center px-6 pt-36 pb-20 lg:pt-24">
        <div className="w-full max-w-md">
          <p className="text-[10px] tracking-label uppercase text-brown/60">
            {mode === 'signin' ? 'Welcome back' : 'Create your account'}
          </p>
          <h1 className="font-display text-2xl md:text-3xl mt-3 mb-8">
            {mode === 'signin' ? 'Sign in to Israaya' : 'Join Israaya'}
          </h1>

          <div className="grid grid-cols-2 border border-charcoal/15 mb-8" role="tablist">
            {(['signin', 'signup'] as const).map((m) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={mode === m}
                onClick={() => switchMode(m)}
                className={`py-3 text-[11px] tracking-label uppercase transition-colors duration-300 ${
                  mode === m ? 'bg-charcoal text-softwhite' : 'hover:bg-charcoal/5'
                }`}
              >
                {m === 'signin' ? 'Sign in' : 'Create account'}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} noValidate className="space-y-5">
            {mode === 'signup' && (
              <>
                <label className="block">
                  <span className={label}>Full name</span>
                  <input {...bind('fullName')} autoComplete="name" className={inputClass(errors.fullName)} />
                  {err('fullName')}
                </label>
                <label className="block">
                  <span className={label}>Phone / WhatsApp</span>
                  <input {...bind('phone')} type="tel" inputMode="tel" autoComplete="tel" className={inputClass(errors.phone)} />
                  {err('phone')}
                </label>
              </>
            )}

            <label className="block">
              <span className={label}>Email</span>
              <input {...bind('email')} type="email" inputMode="email" autoComplete="email" className={inputClass(errors.email)} />
              {err('email')}
            </label>

            <label className="block">
              <span className={label}>Password</span>
              <span className="relative block">
                <input
                  {...bind('password')}
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                  className={`${inputClass(errors.password)} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brown/50 hover:text-charcoal"
                >
                  {showPassword ? <EyeOff size={16} strokeWidth={1.4} /> : <Eye size={16} strokeWidth={1.4} />}
                </button>
              </span>
              {err('password')}
            </label>

            {mode === 'signup' && (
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
            )}

            {serverError && (
              <p role="alert" className="border border-burgundy/40 bg-burgundy/5 p-4 text-sm text-burgundy">
                {serverError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-burgundy text-softwhite py-4 text-xs tracking-label uppercase hover:bg-wine transition-colors duration-500 disabled:opacity-60 disabled:cursor-wait"
            >
              {submitting ? 'Please wait…' : mode === 'signin' ? 'Sign in' : 'Create account'}
            </button>
          </form>

          <p className="mt-8 text-sm text-brown/70">
            {mode === 'signin' ? 'New to Israaya? ' : 'Already have an account? '}
            <button type="button" onClick={() => switchMode(mode === 'signin' ? 'signup' : 'signin')} className="underline-reveal text-charcoal">
              {mode === 'signin' ? 'Create an account' : 'Sign in'}
            </button>
          </p>
          <p className="mt-3 text-xs text-brown/50">
            <Link to="/shop" className="underline-reveal">Continue browsing</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
