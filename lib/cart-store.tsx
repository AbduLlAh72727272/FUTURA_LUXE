'use client'
import { create } from 'zustand'
import { Product } from './types'

type CartItem = Product
type CartState = {
  items: CartItem[]
  add: (p: Product) => void
  remove: (id: string) => void
  clear: () => void
  total: () => number
}
export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  add: (p) => set(state => ({ items: [...state.items, p] })),
  remove: (id) => set(state => ({ items: state.items.filter(i => i.id !== id) })),
  clear: () => set({ items: [] }),
  total: () => get().items.reduce((s, i) => s + i.price, 0)
}))
export function CartProvider({ children }: { children: React.ReactNode }) { return <>{children}</> }
