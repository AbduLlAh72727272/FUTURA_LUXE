import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { MotionReveal } from '@/components/MotionReveal'
import { ProductGrid } from '@/components/ProductGrid'
import { getAllProducts } from '@/lib/mock-data'

export default async function Home() {
  const products = await getAllProducts()
  const featured = products.slice(0, 8)
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-holo pointer-events-none" />
        <div className="container mx-auto px-6 md:px-10 py-16 md:py-24">
          <MotionReveal>
            <div className="max-w-4xl">
              <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">Future-grade Luxury</h1>
              <p className="mt-4 text-platinum/80 max-w-2xl">
                Jewelry for women. Watches for men. Holographic UI, cinematic product views, and a checkout flow smoother than sapphire glass.
              </p>
              <div className="mt-8 flex gap-4">
                <Link href="/women" className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 transition shadow-glow">Explore Jewelry</Link>
                <Link href="/men" className="px-5 py-3 rounded-full border border-white/20 hover:border-white/40 transition">Explore Watches</Link>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>
      <div className="metal-divider my-2" />
      <section className="container mx-auto px-6 md:px-10 py-14">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-semibold">Featured</h2>
          <Link href="/catalog" className="inline-flex items-center gap-2 text-neon hover:underline">View all <ArrowRight size={18} /></Link>
        </div>
        <ProductGrid products={featured} />
      </section>
    </div>
  )
}
