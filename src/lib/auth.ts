import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { API_BASE } from '@/lib/catalog'

export type Address = {
  _id?: string
  name: string
  phone: string
  addressLine1: string
  addressLine2?: string
  landmark?: string
  city: string
  state: string
  country?: string
  pincode: string
  isDefault?: boolean
}

export type Customer = {
  _id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  addresses?: Address[]
}

export const fullNameOf = (c: Pick<Customer, 'firstName' | 'lastName'>) =>
  [c.firstName, c.lastName].filter(Boolean).join(' ')

type AuthState = {
  token: string | null
  customer: Customer | null
  setSession: (token: string, customer: Customer) => void
  setCustomer: (customer: Customer) => void
  logout: () => void
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      customer: null,
      setSession: (token, customer) => set({ token, customer }),
      setCustomer: (customer) => set({ customer }),
      logout: () => set({ token: null, customer: null }),
    }),
    {
      name: 'israaya-auth-v1',
      version: 1,
      storage: createJSONStorage(() => localStorage),
    },
  ),
)

export class ApiError extends Error {
  status: number
  constructor(message: string, status = 0) {
    super(message)
    this.status = status
  }
}

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE'
  body?: unknown
  /** Send the signed-in customer's token. */
  auth?: boolean
  timeoutMs?: number
}

/** Small fetch wrapper: JSON in/out, bearer token, timeout, and a friendly ApiError for every failure. */
export async function api<T = any>(path: string, { method = 'GET', body, auth = false, timeoutMs = 15000 }: RequestOptions = {}): Promise<T> {
  const { token, logout } = useAuth.getState()
  if (auth && !token) throw new ApiError('Please sign in to continue.', 401)

  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(`${API_BASE}${path}`, {
      method,
      headers: {
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...(auth && token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    })
    const data = await response.json().catch(() => ({}))
    if (!response.ok) {
      // An expired or revoked token: drop the session so the UI returns to "signed out".
      if (response.status === 401 && auth) logout()
      throw new ApiError(data?.message || `The server returned ${response.status}.`, response.status)
    }
    return data as T
  } catch (error) {
    if (error instanceof ApiError) throw error
    throw new ApiError('We could not reach the server. Please check your connection and try again.')
  } finally {
    window.clearTimeout(timer)
  }
}

type SessionResponse = { token: string; customer: Customer }

export async function signIn(email: string, password: string) {
  const res = await api<SessionResponse>('/customer-auth/login', { method: 'POST', body: { email, password } })
  useAuth.getState().setSession(res.token, res.customer)
  return res.customer
}

export async function signUp(input: { fullName: string; email: string; phone: string; password: string }) {
  const res = await api<SessionResponse>('/customer-auth/signup', { method: 'POST', body: input })
  useAuth.getState().setSession(res.token, res.customer)
  return res.customer
}

/** Re-validates a saved session against the server (called once on app start). */
export async function refreshProfile() {
  const res = await api<{ data: Customer }>('/customer-auth/profile', { auth: true })
  useAuth.getState().setCustomer(res.data)
  return res.data
}

export async function updateProfile(input: { fullName?: string; phone?: string; addresses?: Address[] }) {
  const res = await api<{ data: Customer }>('/customer-auth/profile', { method: 'PATCH', body: input, auth: true })
  useAuth.getState().setCustomer(res.data)
  return res.data
}

export function signOut() {
  useAuth.getState().logout()
}

/** Only allow same-site redirects after login. */
export const safeRedirect = (value: string | null, fallback = '/account') =>
  value && value.startsWith('/') && !value.startsWith('//') ? value : fallback
