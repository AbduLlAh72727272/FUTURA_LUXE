'use client'
import { useCartStore } from '@/lib/cart-store'
import { useState } from 'react'
import Link from 'next/link'

export default function CheckoutPage() {
  const { items, total, clear } = useCartStore()
  const [status, setStatus] = useState<'idle'|'processing'|'done'>('idle')

  const onPay = async () => {
    setStatus('processing'); await new Promise(r => setTimeout(r, 1200)); setStatus('done'); clear()
  }

  if (status === 'done') {
    return (
      <div className="container mx-auto px-6 md:px-10 py-20 text-center">
        <h1 className="text-3xl font-semibold">Payment successful</h1>
        <p className="mt-2 text-platinum/70">You’ll receive a confirmation email shortly.</p>
        <Link href="/catalog" className="inline-block mt-6 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 transition">Continue shopping</Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-6 md:px-10 py-10 grid grid-cols-1 lg:grid-cols-[1fr,420px] gap-10">
      <div className="space-y-4">
        <div className="holo-card p-6">
          <h2 className="text-xl font-semibold mb-4">Contact</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input placeholder="Email" className="holo-card p-3" />
            <input placeholder="Phone" className="holo-card p-3" />
          </div>
        </div>
        <div className="holo-card p-6">
          <h2 className="text-xl font-semibold mb-4">Shipping</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input placeholder="First name" className="holo-card p-3" />
            <input placeholder="Last name" className="holo-card p-3" />
            <input placeholder="Address" className="holo-card p-3 md:col-span-2" />
            <input placeholder="City" className="holo-card p-3" />
            <input placeholder="Postal code" className="holo-card p-3" />
          </div>
        </div>
      </div>
      <div className="holo-card p-6">
        <h2 className="text-xl font-semibold mb-4">Payment</h2>
        <div className="space-y-3">
          <label className="flex items-center gap-3"><input type="radio" name="pay" defaultChecked /> Card (mock)</label>
          <label className="flex items-center gap-3"><input type="radio" name="pay" /> Apple Pay (mock)</label>
          <label className="flex items-center gap-3"><input type="radio" name="pay" /> PayPal (mock)</label>
          <label className="flex items-center gap-3"><input type="radio" name="pay" /> Crypto (mock)</label>
          <button onClick={onPay} className="w-full mt-4 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 transition shadow-glow">
            {status === 'processing' ? 'Processing…' : `Pay $${total().toFixed(2)}`}
          </button>
        </div>
      </div>
    </div>
  )
}
