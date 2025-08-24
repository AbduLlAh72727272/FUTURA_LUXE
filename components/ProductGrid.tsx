import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/lib/types'

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map(p => (
        <Link key={p.id} href={`/product/${p.slug}`} className="group block holo-card overflow-hidden">
          <div className="relative aspect-square bg-metal">
            <Image src={p.image} alt={p.name} fill sizes="(max-width:768px) 50vw, (max-width:1200px) 25vw, 20vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
          </div>
          <div className="p-4">
            <div className="text-sm text-platinum/70">{p.category}</div>
            <div className="font-medium">{p.name}</div>
            <div className="text-platinum/80">${'{'}p.price.toFixed(2){'}'}</div>
          </div>
        </Link>
      ))}
    </div>
  )
}
