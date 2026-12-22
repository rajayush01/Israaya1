import { ApiError, api } from '@/lib/auth'
import { SITE } from '@/lib/siteInfo'
import { formatINR, type CartItem } from '@/lib/store'

export type CheckoutForm = {
  email: string
  phone: string
  fullName: string
  address1: string
  address2: string
  city: string
  state: string
  pin: string
  country: string
  notes: string
  agree: boolean
}

export type CheckoutErrors = Partial<Record<keyof CheckoutForm, string>>

export const EMPTY_FORM: CheckoutForm = {
  email: '',
  phone: '',
  fullName: '',
  address1: '',
  address2: '',
  city: '',
  state: '',
  pin: '',
  country: 'India',
  notes: '',
  agree: false,
}

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan',
  'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi',
  'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
]

export const isIndia = (country: string) => country.trim().toLowerCase() === 'india'

export function validate(form: CheckoutForm): CheckoutErrors {
  const e: CheckoutErrors = {}
  const india = isIndia(form.country)
  const digits = form.phone.replace(/\D/g, '')

  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = 'Enter a valid email address.'
  if (form.fullName.trim().length < 2) e.fullName = 'Enter your full name.'
  if (india ? !/^(91)?[6-9]\d{9}$/.test(digits) : digits.length < 7 || digits.length > 15)
    e.phone = india ? 'Enter a valid 10-digit mobile number.' : 'Enter a valid phone number with country code.'
  if (form.address1.trim().length < 5) e.address1 = 'Enter your street address.'
  if (!form.city.trim()) e.city = 'Enter your city.'
  if (!form.state.trim()) e.state = india ? 'Select your state.' : 'Enter your state or region.'
  if (india ? !/^[1-9]\d{5}$/.test(form.pin.trim()) : form.pin.trim().length < 3)
    e.pin = india ? 'Enter a valid 6-digit PIN code.' : 'Enter your postal code.'
  if (!form.country.trim()) e.country = 'Enter your country.'
  if (!form.agree) e.agree = 'Please confirm to place your order.'
  return e
}

/**
 * Orders go to the Israaya backend: POST {API_BASE}/orders/checkout with the customer's bearer token.
 * The server re-prices every line from its own catalog and checks stock, so `unitPrice` is informational only.
 */
export type OrderPayload = {
  shippingAddress: {
    name: string
    email: string
    phone: string
    addressLine1: string
    addressLine2: string
    city: string
    state: string
    country: string
    pincode: string
  }
  items: { productSlug: string; productDbId?: string; variantId?: string; name: string; size: string; quantity: number }[]
  notes: string
}

export function buildPayload(form: CheckoutForm, items: CartItem[]): OrderPayload {
  return {
    shippingAddress: {
      name: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      addressLine1: form.address1.trim(),
      addressLine2: form.address2.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      country: form.country.trim(),
      pincode: form.pin.trim(),
    },
    items: items.map((i) => ({
      productSlug: i.productId,
      productDbId: i.productDbId,
      variantId: i.variantId,
      name: i.name,
      size: i.size,
      quantity: i.quantity,
    })),
    notes: form.notes.trim(),
  }
}

export class OrderError extends Error {}

type StorefrontProduct = { _id?: string; defaultVariant?: { _id?: string } | string; variants?: { _id?: string }[] }

/** Bags saved before sign-in existed only know the product slug; look the real ids up from the catalog. */
async function resolveIds(item: OrderPayload['items'][number]) {
  if (item.productDbId && item.variantId) return { productId: item.productDbId, variantId: item.variantId }
  try {
    const res = await api<{ data: StorefrontProduct }>(`/storefront/products/${encodeURIComponent(item.productSlug)}`)
    const product = res.data
    const fallbackVariant =
      (typeof product.defaultVariant === 'object' ? product.defaultVariant?._id : product.defaultVariant) || product.variants?.[0]?._id
    const productId = item.productDbId || product._id
    const variantId = item.variantId || fallbackVariant
    if (productId && variantId) return { productId: String(productId), variantId: String(variantId) }
  } catch {
    /* handled below */
  }
  throw new OrderError(`“${item.name}” is not available for online ordering right now. Please remove it from your bag or order on WhatsApp.`)
}


type PaymentDetails = { provider: 'razorpay'; keyId: string; razorpayOrderId: string; amount: number; currency: string }
type CheckoutResponse = { data?: { _id: string; orderNumber?: string; totalAmount?: number }; payment?: PaymentDetails }

declare global { interface Window { Razorpay?: new (options: any) => any } }

function loadRazorpay(): Promise<void> {
  if (window.Razorpay) return Promise.resolve()
  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve()
    script.onerror = () => reject(new OrderError('Secure payment could not be loaded. Please try again.'))
    document.body.appendChild(script)
  })
}


export async function submitOrder(payload: OrderPayload): Promise<{ orderNumber: string; total?: number }> {
  let orderId: string | undefined
  try {
    const items = await Promise.all(
      payload.items.map(async (item) => ({ ...(await resolveIds(item)), size: item.size, quantity: item.quantity })),
    )
    const body = await api<CheckoutResponse>('/orders/checkout', {
      method: 'POST', auth: true, timeoutMs: 30000,
      body: { items, shippingAddress: payload.shippingAddress, paymentMethod: 'RAZORPAY', notes: payload.notes },
    })
    const order = body.data
    const payment = body.payment
    if (!order?._id || !order.orderNumber || !payment?.keyId || !payment.razorpayOrderId) {
      throw new OrderError('The payment order could not be prepared. Please try again.')
    }
    orderId = order._id
    await loadRazorpay()
    if (!window.Razorpay) throw new OrderError('Secure payment could not be loaded. Please try again.')

    await new Promise<void>((resolve, reject) => {
      let settled = false
      const finish = (error?: Error) => {
        if (settled) return
        settled = true
        error ? reject(error) : resolve()
      }
      const checkout = new window.Razorpay!({
        key: payment.keyId,
        amount: payment.amount,
        currency: payment.currency,
        order_id: payment.razorpayOrderId,
        name: 'Israaya',
        description: 'Order ' + order.orderNumber,
        prefill: { name: payload.shippingAddress.name, email: payload.shippingAddress.email, contact: payload.shippingAddress.phone },
        theme: { color: '#6b1d2c' },
        handler: async (response: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
          try {
            await api('/orders/checkout/verify', { method: 'POST', auth: true, body: response })
            finish()
          } catch (error) {
            finish(error instanceof ApiError ? new OrderError(error.message) : new OrderError('Payment was received but could not be confirmed. Contact us with order ' + order.orderNumber + '.'))
          }
        },
        modal: { ondismiss: async () => {
          try { await api('/orders/' + order._id + '/payment-failed', { method: 'POST', auth: true, body: {} }) } catch { /* the order remains visible for reconciliation */ }
          finish(new OrderError('Payment was cancelled. Your bag is unchanged; you can try again.'))
        } },
      })
      checkout.on('payment.failed', async () => {
        try { await api('/orders/' + order._id + '/payment-failed', { method: 'POST', auth: true, body: {} }) } catch { /* the order remains visible for reconciliation */ }
        finish(new OrderError('Payment did not go through. Please try again.'))
      })
      checkout.open()
    })
    return { orderNumber: order.orderNumber, total: order.totalAmount }
  } catch (error) {
    if (orderId && error instanceof OrderError && /could not be loaded|could not be prepared/.test(error.message)) {
      try { await api('/orders/' + orderId + '/payment-failed', { method: 'POST', auth: true, body: {} }) } catch { /* retain order for reconciliation */ }
    }
    if (error instanceof OrderError) throw error
    if (error instanceof ApiError) {
      if (error.status === 401) throw new OrderError('Your session has expired. Please sign in again to place your order.')
      throw new OrderError(error.message)
    }
    throw new OrderError('Something went wrong while placing your order. Please try again.')
  }
}

/** Fallback so a shopper is never stuck: the same order, pre-written for the brand's WhatsApp. */
export function whatsappOrderUrl(form: CheckoutForm, items: CartItem[], subtotal: number): string {
  const lines = items.map(
    (i) => `• ${i.name}${i.color ? ` (${i.color})` : ''} — Size ${i.size} × ${i.quantity} — ${formatINR(i.price * i.quantity)}`,
  )
  const text = [
    `Hello ${SITE.brand}, I'd like to place an order:`,
    '',
    ...lines,
    '',
    `Subtotal: ${formatINR(subtotal)}`,
    '',
    `Name: ${form.fullName}`,
    `Email: ${form.email}`,
    `Phone: ${form.phone}`,
    `Address: ${[form.address1, form.address2, form.city, form.state, form.pin, form.country].filter(Boolean).join(', ')}`,
    form.notes ? `Notes: ${form.notes}` : '',
  ]
    .filter((l, i, arr) => l !== '' || arr[i - 1] !== '')
    .join('\n')
  return `${SITE.whatsappUrl}?text=${encodeURIComponent(text)}`
}
