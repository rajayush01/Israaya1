import { useEffect, useState } from 'react'
import DataLoader from '@/components/ui/DataLoader'
import { sized } from '@/lib/img'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ApiError, api, fullNameOf, refreshProfile, signOut, updateProfile, useAuth } from '@/lib/auth'
import { formatINR } from '@/lib/store'

type OrderItem = { title: string; size: string; quantity: number; colorName?: string; coverImage?: string; totalPrice: number }
type Order = {
  _id: string
  orderNumber: string
  createdAt: string
  orderStatus: string
  paymentMethod: string
  paymentStatus: string
  totalAmount: number
  items: OrderItem[]
  progress?: { order?: { steps?: { status: string; state: string }[] } }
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
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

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
    setSaveError(null)
    setEditing(true)
  }

  const save = async () => {
    setSaving(true)
    setSaveError(null)
    try {
      await updateProfile({ fullName: name, phone })
      setEditing(false)
    } catch (error) {
      setSaveError(error instanceof ApiError ? error.message : 'Could not save your details.')
    } finally {
      setSaving(false)
    }
  }

  const input = 'w-full bg-softwhite border border-charcoal/20 px-4 py-3 text-sm outline-none focus:border-charcoal'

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
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-[10px] tracking-label uppercase text-brown/60 mb-2">Full name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} className={input} />
              </label>
              <label className="block">
                <span className="block text-[10px] tracking-label uppercase text-brown/60 mb-2">Phone</span>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} className={input} />
              </label>
              {saveError && <p role="alert" className="sm:col-span-2 text-sm text-burgundy">{saveError}</p>}
              <div className="sm:col-span-2 flex gap-3">
                <button
                  onClick={save}
                  disabled={saving}
                  className="bg-charcoal text-softwhite px-8 py-3 text-xs tracking-label uppercase hover:bg-burgundy transition-colors disabled:opacity-60"
                >
                  {saving ? 'Saving…' : 'Save'}
                </button>
                <button onClick={() => setEditing(false)} className="px-6 py-3 text-xs tracking-label uppercase text-brown/70">
                  Cancel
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
            </dl>
          )}
        </section>

        <section>
          <h2 className="text-xs tracking-label uppercase mb-6 pb-3 border-b border-charcoal/10">Order history</h2>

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
              return (
                <li key={order._id} className="border border-charcoal/10 bg-softwhite p-5 md:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-lg">{order.orderNumber}</p>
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
      </div>
    </div>
  )
}
