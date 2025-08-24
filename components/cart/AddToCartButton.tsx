'use client'
import { useCartStore } from '@/lib/cart-store'
import { Product } from '@/lib/types'

export function AddToCartButton({ product }: { product: Product }) {
  const { add } = useCartStore()
  return (
    <button onClick={() => add(product)} className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 transition shadow-glow">
      Add to cart
    </button>
  )
}
