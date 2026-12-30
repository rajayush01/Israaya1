import { useEffect, useState } from 'react'
import DataLoader from '@/components/ui/DataLoader'
import { sized } from '@/lib/img'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { ApiError, api, fullNameOf, refreshProfile, signOut, updateProfile, useAuth, type Address } from '@/lib/auth'
import { INDIAN_STATES, isIndia } from '@/lib/checkout'
import { formatINR } from '@/lib/store'

type AddressDraft = Omit<Pick<Address, 'name' | 'phone' | 'addressLine1' | 'addressLine2' | 'city' | 'state' | 'country' | 'pincode'>, 'addressLine2' | 'country'> & { addressLine2: string; country: string }
const emptyAddressDraft: AddressDraft = { name: '', phone: '', addressLine1: '', addressLine2: '', city: '', state: '', country: 'India', pincode: '' }

type OrderItem = { title: string; size: string; quantity: number; colorName?: string; coverImage?: string; totalPrice: number; variant?: string | { _id?: string } }
type Order = {
  _id: string
  orderNumber: string
  createdAt: string
  orderStatus: string
  paymentMethod: string
  paymentStatus: string
  returnStatus?: string
  totalAmount: number
  items: OrderItem[]
  progress?: { order?: { steps?: { status: string; state: string }[] }; return?: { status?: string; requestType?: string; reason?: string; adminRemark?: string } }
}

const STATUS_STYLE: Record<string, string> = {
  Delivered: 'text-emerald-800 border-emerald-800/30',
  Cancelled: 'text-burgundy border-burgundy/30',
  Returned: 'text-burgundy border-burgundy/30',
}

export default function Account() {
  const navigate = useNavigate()
  const token = useAuth((s) => s.token)
  const customer = useAuth((s) => s.customer)

  const [orders, setOrders] = useState<Order[] | null>(null)
  const [ordersError, setOrdersError] = useState<string | null>(null)
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState<AddressDraft>(emptyAddressDraft)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [requestingOrder, setRequestingOrder] = useState<Order | null>(null)
  const [requestType, setRequestType] = useState<'Cancellation' | 'Return'>('Cancellation')
  const [requestReason, setRequestReason] = useState('')
  const [requestSubmitting, setRequestSubmitting] = useState(false)
  const [requestError, setRequestError] = useState<string | null>(null)
  const [requestNotice, setRequestNotice] = useState<string | null>(null)

  useEffect(() => {
    if (!token) return
    let active = true
    refreshProfile().catch(() => undefined)
    api<{ data: Order[] }>('/customer-orders', { auth: true })
      .then((res) => active && setOrders(res.data))
      .catch((error) => active && setOrdersError(error instanceof ApiError ? error.message : 'Could not load your orders.'))
    return () => {
      active = false
    }
  }, [token])

  if (!token || !customer) return <Navigate to="/login?redirect=/account" replace />

  const startEdit = () => {
    setName(fullNameOf(customer))
    setPhone(customer.phone)
    const savedAddress = customer.addresses?.find((item) => item.isDefault) ?? customer.addresses?.[0]
    setAddress(savedAddress ? { name: savedAddress.name, phone: savedAddress.phone, addressLine1: savedAddress.addressLine1, addressLine2: [savedAddress.addressLine2, savedAddress.landmark].filter(Boolean).join(', '), city: savedAddress.city, state: savedAddress.state, country: savedAddress.country || 'India', pincode: savedAddress.pincode } : { ...emptyAddressDraft, name: fullNameOf(customer), phone: customer.phone })
    setSaveError(null)
    setEditing(true)
  }

  const save = async () => {
    const addressStarted = [address.addressLine1, address.city, address.state, address.pincode].some((value) => value.trim())
    if (addressStarted && [address.name, address.phone, address.addressLine1, address.city, address.state, address.country, address.pincode].some((value) => !value.trim())) {
      setSaveError('Complete the required delivery address fields before saving.')
      return
    }
    setSaving(true)
    setSaveError(null)
    try {
      const profileUpdate: { fullName: string; phone: string; addresses?: Address[] } = { fullName: name, phone }
      if (addressStarted) {
        const existingAddresses = customer.addresses ?? []
        const defaultIndex = existingAddresses.findIndex((item) => item.isDefault)
        const primaryIndex = defaultIndex >= 0 ? defaultIndex : (existingAddresses.length ? 0 : -1)
        const primary = primaryIndex >= 0 ? existingAddresses[primaryIndex] : undefined
        profileUpdate.addresses = [
          { ...(primary?._id ? { _id: primary._id } : {}), ...address, landmark: '', isDefault: true },
          ...existingAddresses.filter((_, index) => index !== primaryIndex).map((item) => ({ ...item, isDefault: false })),
        ]
      }
      await updateProfile(profileUpdate)
      setEditing(false)
    } catch (error) {
      setSaveError(error instanceof ApiError ? error.message : 'Could not save your details.')
    } finally {
      setSaving(false)
    }
  }

  const submitOrderRequest = async () => {
    if (!requestingOrder || !requestReason.trim()) return
    setRequestSubmitting(true)
    setRequestError(null)
    try {
      await api('/returns/mine', { method: 'POST', auth: true, body: {
        orderId: requestingOrder._id,
        requestType,
        reason: requestReason.trim(),
        items: requestType === 'Return' ? requestingOrder.items.map((item) => ({
          variantId: typeof item.variant === 'string' ? item.variant : item.variant?._id,
          size: item.size,
          quantity: item.quantity,
        })) : [],
      } })
      const refreshed = await api<{ data: Order[] }>('/customer-orders', { auth: true })
      setOrders(refreshed.data)
      setRequestNotice('Your ' + requestType.toLowerCase() + ' request was sent to Israaya for review.')
      setRequestingOrder(null)
      setRequestReason('')
    } catch (error) {
      setRequestError(error instanceof ApiError ? error.message : 'Could not submit your request.')
    } finally {
      setRequestSubmitting(false)
    }
  }

  // text-base on phones stops iOS from zooming in when a field is focused.
  const input = 'h-12 w-full rounded-none border border-charcoal/15 bg-white/60 px-4 text-base text-charcoal outline-none transition-[border-color,background-color,box-shadow] duration-300 hover:border-charcoal/35 focus:border-charcoal focus:bg-white focus:shadow-[0_0_0_3px_rgba(0,0,0,0.05)] md:text-sm'
  const label = 'mb-2 block text-[10px] font-medium tracking-label uppercase text-brown/70'

  return (
    <div className="pt-32 md:pt-40 pb-24">
      <div className="max-w-[1000px] mx-auto px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[10px] tracking-label uppercase text-brown/60">My account</p>
            <h1 className="font-display text-2xl md:text-3xl mt-2">Hello, {customer.firstName}</h1>
          </div>
          <button
            onClick={() => {
              signOut()
              navigate('/', { replace: true })
            }}
            className="text-xs tracking-label uppercase border border-charcoal/25 px-6 py-3 hover:border-charcoal transition-colors"
          >
            Sign out
          </button>
        </div>

        <section className="border border-charcoal/10 bg-softwhite p-6 md:p-8 mb-12">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xs tracking-label uppercase">Your details</h2>
            {!editing && (
              <button onClick={startEdit} className="text-[10px] tracking-label uppercase text-brown/60 underline-reveal">
                Edit
              </button>
            )}
          </div>
          {editing ? (
            <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
              <label className="block">
                <span className={label}>Full name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} className={input} />
              </label>
              <label className="block">
                <span className={label}>Phone</span>
                <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={input} />
              </label>

              <div className="mt-3 border-t border-charcoal/10 pt-8 sm:col-span-2">
                <h3 className="font-display text-xl text-charcoal">Delivery address</h3>
                <p className="mb-6 mt-1 text-xs text-brown/60">Where should we send your orders?</p>

                <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
                  <label className="block">
                    <span className={label}>Full name</span>
                    <input value={address.name} onChange={(e) => setAddress((current) => ({ ...current, name: e.target.value }))} autoComplete="name" className={input} />
                  </label>
                  <label className="block">
                    <span className={label}>Phone</span>
                    <input type="tel" value={address.phone} onChange={(e) => setAddress((current) => ({ ...current, phone: e.target.value }))} autoComplete="tel" className={input} />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className={label}>Address</span>
                    <input value={address.addressLine1} onChange={(e) => setAddress((current) => ({ ...current, addressLine1: e.target.value }))} autoComplete="address-line1" className={input} />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className={label}>Apartment, landmark <span className="normal-case tracking-normal text-brown/50">(optional)</span></span>
                    <input value={address.addressLine2} onChange={(e) => setAddress((current) => ({ ...current, addressLine2: e.target.value }))} autoComplete="address-line2" className={input} />
                  </label>
                  <label className="block">
                    <span className={label}>City</span>
                    <input value={address.city} onChange={(e) => setAddress((current) => ({ ...current, city: e.target.value }))} autoComplete="address-level2" className={input} />
                  </label>
                  <label className="block">
                    <span className={label}>State</span>
                    {isIndia(address.country) ? (
                      <span className="relative block">
                        <select value={address.state} onChange={(e) => setAddress((current) => ({ ...current, state: e.target.value }))} autoComplete="address-level1" className={`${input} cursor-pointer appearance-none pr-11`}>
                          <option value="">Select state</option>
                          {address.state && !INDIAN_STATES.includes(address.state) && <option value={address.state}>{address.state}</option>}
                          {INDIAN_STATES.map((state) => <option key={state} value={state}>{state}</option>)}
                        </select>
                        <ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-brown/60" />
                      </span>
                    ) : (
                      <input value={address.state} onChange={(e) => setAddress((current) => ({ ...current, state: e.target.value }))} autoComplete="address-level1" className={input} />
                    )}
                  </label>
                  <label className="block">
                    <span className={label}>PIN code</span>
                    <input value={address.pincode} onChange={(e) => setAddress((current) => ({ ...current, pincode: e.target.value }))} autoComplete="postal-code" inputMode={isIndia(address.country) ? 'numeric' : 'text'} className={input} />
                  </label>
                  <label className="block">
                    <span className={label}>Country</span>
                    <input value={address.country} onChange={(e) => setAddress((current) => ({ ...current, country: e.target.value, state: '' }))} autoComplete="country-name" className={input} />
                  </label>
                </div>
              </div>

              {saveError && <p role="alert" className="border-l-2 border-burgundy bg-burgundy/5 px-4 py-3 text-sm text-burgundy sm:col-span-2">{saveError}</p>}

              <div className="flex flex-col-reverse gap-3 border-t border-charcoal/10 pt-6 sm:col-span-2 sm:flex-row sm:justify-end">
                <button type="button" onClick={() => setEditing(false)} className="h-12 border border-charcoal/20 px-8 text-xs tracking-label uppercase text-brown/80 transition-colors hover:border-charcoal">
                  Cancel
                </button>
                <button type="button" onClick={save} disabled={saving} className="h-12 bg-charcoal px-10 text-xs tracking-label uppercase text-softwhite transition-colors duration-300 hover:bg-burgundy disabled:opacity-60">
                  {saving ? 'Saving…' : 'Save changes'}
                </button>
              </div>
            </div>
          ) : (
            <dl className="grid sm:grid-cols-3 gap-5 text-sm">
              <div>
                <dt className="text-[10px] tracking-label uppercase text-brown/50 mb-1">Name</dt>
                <dd>{fullNameOf(customer)}</dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-label uppercase text-brown/50 mb-1">Email</dt>
                <dd className="break-all">{customer.email}</dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-label uppercase text-brown/50 mb-1">Phone</dt>
                <dd>{customer.phone}</dd>
              </div>
              {(() => {
                const savedAddress = customer.addresses?.find((item) => item.isDefault) ?? customer.addresses?.[0]
                return savedAddress ? <div className="sm:col-span-3"><dt className="text-[10px] tracking-label uppercase text-brown/50 mb-1">Delivery address</dt><dd>{savedAddress.name}<br />{[savedAddress.addressLine1, savedAddress.addressLine2, savedAddress.landmark, savedAddress.city, savedAddress.state, savedAddress.pincode, savedAddress.country].filter(Boolean).join(', ')}</dd></div> : null
              })()}
            </dl>
          )}
        </section>

        <section>
          <h2 className="text-xs tracking-label uppercase mb-6 pb-3 border-b border-charcoal/10">Order history</h2>
          {requestNotice && <p role="status" className="mb-5 text-sm text-emerald-800">{requestNotice}</p>}

          {ordersError && <p role="alert" className="text-sm text-burgundy">{ordersError}</p>}
          {!ordersError && orders === null && <DataLoader label="Loading your orders" className="min-h-[20vh]" />}
          {orders && orders.length === 0 && (
            <div className="py-10 text-center">
              <p className="text-brown/60 mb-6">You have not placed an order yet.</p>
              <Link
                to="/shop"
                className="inline-block bg-charcoal text-softwhite px-10 py-4 text-xs tracking-label uppercase hover:bg-burgundy transition-colors duration-500"
              >
                Explore the Shop
              </Link>
            </div>
          )}

          <ul className="space-y-6">
            {orders?.map((order) => {
              const steps = order.progress?.order?.steps ?? []
              const currentOrderStatus = String(order.orderStatus ?? '').trim().toLowerCase()
              const currentRequestStatus = String(order.returnStatus ?? order.progress?.return?.status ?? 'None').trim().toLowerCase()
              const canSubmitOrderRequest = ['none', 'rejected'].includes(currentRequestStatus)
              return (
                <li key={order._id} className="border border-charcoal/10 bg-softwhite p-5 md:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      {/* <p className="font-display text-lg">{order.orderNumber}</p> */}

                       <p className="font-sans text-sm md:text-base font-semibold tracking-wider text-charcoal">
  #{order.orderNumber}
</p>
                      <p className="text-xs text-brown/60 mt-1">
                        {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        {' · '}
                        {order.paymentMethod === 'COD' ? 'Pay on confirmation' : order.paymentMethod} · {order.paymentStatus}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`inline-block text-[10px] tracking-label uppercase border px-2.5 py-1 ${STATUS_STYLE[order.orderStatus] ?? 'text-brown border-charcoal/20'}`}>
                        {order.orderStatus}
                      </span>
                      <p className="mt-2 text-sm">{formatINR(order.totalAmount)}</p>
                      {canSubmitOrderRequest && (['confirmed', 'packed', 'delivered'].includes(currentOrderStatus)) && (
                        <button type="button" onClick={() => { const isCancellation = ['confirmed', 'packed'].includes(currentOrderStatus); setRequestType(isCancellation ? 'Cancellation' : 'Return'); setRequestingOrder(order); setRequestReason(''); setRequestError(null) }} className="mt-4 border border-burgundy/40 bg-burgundy px-5 py-3 text-[10px] tracking-label uppercase text-softwhite hover:bg-charcoal transition-colors">
                          {['confirmed', 'packed'].includes(currentOrderStatus) ? 'Cancel order' : 'Request return'}
                        </button>
                      )}
                    </div>
                  </div>

                  <ul className="mt-5 divide-y divide-charcoal/10">
                    {order.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-4 py-3">
                        {item.coverImage && (
                          <img src={sized(item.coverImage, 160)} alt="" loading="lazy" decoding="async" className="w-12 h-16 object-cover object-top bg-cream" />
                        )}
                        <div className="flex-1 min-w-0 text-sm">
                          <p className="font-display text-base leading-tight">{item.title}</p>
                          <p className="text-xs text-brown/60 mt-1">
                            {[item.colorName, `Size ${item.size}`, `Qty ${item.quantity}`].filter(Boolean).join(' · ')}
                          </p>
                        </div>
                        <p className="text-sm whitespace-nowrap">{formatINR(item.totalPrice)}</p>
                      </li>
                    ))}
                  </ul>

                  {currentRequestStatus !== 'none' && (
                    <p className="mt-4 text-xs tracking-label uppercase text-brown/70">
                      {order.progress?.return?.requestType ?? (order.orderStatus === 'Cancelled' ? 'Cancellation' : 'Return')} request: {order.returnStatus ?? order.progress?.return?.status}
                    </p>
                  )}
{steps.length > 0 && !['Cancelled', 'Returned'].includes(order.orderStatus) && (
                    <ol className="mt-5 flex gap-1" aria-label="Order progress">
                      {steps.map((s) => (
                        <li key={s.status} className="flex-1" title={s.status}>
                          <span className={`block h-1 ${s.state === 'upcoming' ? 'bg-charcoal/10' : 'bg-burgundy'}`} />
                          <span className={`block mt-2 text-[9px] tracking-[0.12em] uppercase leading-tight ${s.state === 'current' ? 'text-charcoal' : 'text-brown/40'}`}>
                            {s.status}
                          </span>
                        </li>
                      ))}
                    </ol>
                  )}
                </li>
              )
            })}
          </ul>
        </section>
      {requestingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/70 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget && !requestSubmitting) setRequestingOrder(null) }}>
          <section role="dialog" aria-modal="true" aria-labelledby="order-request-title" className="w-full max-w-lg border border-charcoal/10 bg-softwhite p-6 md:p-8">
            <p className="text-[10px] tracking-label uppercase text-brown/60">Order {requestingOrder.orderNumber}</p>
            <h2 id="order-request-title" className="mt-2 font-display text-2xl">Request {requestType === 'Cancellation' ? 'cancellation' : 'return'}</h2>
            <p className="mt-3 text-sm text-brown/70">Tell us why you would like to {requestType === 'Cancellation' ? 'cancel this order' : 'return this order'}. Our team will review your request.</p>
            <label className="mt-6 block">
              <span className="mb-2 block text-[10px] tracking-label uppercase text-brown/60">Reason</span>
              <textarea value={requestReason} onChange={(event) => setRequestReason(event.target.value)} rows={4} maxLength={1000} required className="w-full resize-y border border-charcoal/20 bg-white px-4 py-3 text-sm outline-none focus:border-charcoal" placeholder="Enter your reason" />
            </label>
            {requestError && <p role="alert" className="mt-3 text-sm text-burgundy">{requestError}</p>}
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button type="button" disabled={requestSubmitting} onClick={() => setRequestingOrder(null)} className="px-5 py-3 text-[10px] tracking-label uppercase text-brown/70 disabled:opacity-50">Keep order</button>
              <button type="button" disabled={requestSubmitting || !requestReason.trim()} onClick={() => void submitOrderRequest()} className="bg-charcoal px-6 py-3 text-[10px] tracking-label uppercase text-softwhite hover:bg-burgundy disabled:opacity-50">{requestSubmitting ? 'Submitting…' : 'Submit request'}</button>
            </div>
          </section>
        </div>
      )}
      </div>
    </div>
  )
}
