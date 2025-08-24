'use client'
import { useCartStore } from '@/lib/cart-store'
import Link from 'next/link'
export default function CartPage() {
  const { items, total, remove, clear } = useCartStore()
  return (
    <div className="container mx-auto px-6 md:px-10 py-10">
      <h1 className="text-3xl font-semibold mb-6">Your Cart</h1>
      {items.length === 0 ? (
        <div className="holo-card p-6">Your cart is empty. <Link className="text-neon underline" href="/catalog">Browse products</Link>.</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr,360px] gap-8">
          <div className="space-y-4">
            {items.map((it) => (
              <div key={it.id} className="holo-card p-4 flex items-center gap-4">
                <div className="flex-1">
                  <div className="font-medium">{it.name}</div>
                  <div className="text-sm text-platinum/70">${'{'}it.price.toFixed(2){'}'}</div>
                </div>
                <button onClick={() => remove(it.id)} className="text-rose hover:underline">Remove</button>
              </div>
            ))}
          </div>
          <div className="holo-card p-6">
            <div className="flex items-center justify-between text-lg">
              <span>Subtotal</span><span>${'{'}total().toFixed(2){'}'}</span>
            </div>
            <div className="metal-divider my-4" />
            <Link href="/checkout" className="block text-center px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 transition shadow-glow">Proceed to Checkout</Link>
            <button onClick={clear} className="w-full mt-3 text-sm text-platinum/70 hover:text-platinum/100">Clear cart</button>
          </div>
        </div>
      )}
    </div>
  )
}
