'use client'
import Link from 'next/link'
import { ShoppingBag, Gem, Watch, User2 } from 'lucide-react'
import { useCartStore } from '@/lib/cart-store'

export function NavBar() {
  const { items } = useCartStore()
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-obsidian/60 border-b border-white/10">
      <div className="container mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-widest text-lg">FUTURA • LUXE</Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/women" className="inline-flex items-center gap-2 hover:text-neon">
            <Gem size={18}/> Women
          </Link>
          <Link href="/men" className="inline-flex items-center gap-2 hover:text-neon">
            <Watch size={18}/> Men
          </Link>
          <Link href="/catalog" className="hover:text-neon">Catalog</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/account" className="hover:text-neon"><User2 /></Link>
          <Link href="/cart" className="relative hover:text-neon">
            <ShoppingBag />
            {items.length > 0 && <span className="absolute -top-2 -right-2 text-xs px-1.5 py-0.5 rounded-full bg-white/15">{items.length}</span>}
          </Link>
        </div>
      </div>
    </header>
  )
}
