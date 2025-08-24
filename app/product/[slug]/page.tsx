import { notFound } from 'next/navigation'
import { getProductBySlug } from '@/lib/mock-data'
import { AddToCartButton } from '@/components/cart/AddToCartButton'
import { ProductSpecs } from '@/components/ProductSpecs'
import { HoloBadge } from '@/components/HoloBadge'
import { Suspense } from 'react'
import { Viewer360 } from '@/components/Viewer360'

export default async function ProductPage({ params }: { params: { slug: string }}) {
  const product = await getProductBySlug(params.slug)
  if (!product) return notFound()

  return (
    <div className="container mx-auto px-6 md:px-10 py-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div className="holo-card p-4 flex items-center justify-center">
        <Suspense fallback={<div className="p-20">Loading 360°…</div>}>
          <Viewer360 images={product.viewer360} alt={product.name} />
        </Suspense>
      </div>
      <div>
        <div className="flex items-start gap-3">
          {product.badge && <HoloBadge>{product.badge}</HoloBadge>}
          <h1 className="text-3xl md:text-4xl font-semibold">{product.name}</h1>
        </div>
        <p className="mt-2 text-platinum/80">{product.subtitle}</p>
        <div className="metal-divider my-6" />
        <div className="text-3xl font-semibold">${'{'}product.price.toFixed(2){'}'}</div>
        <div className="mt-6"><AddToCartButton product={product} /></div>
        <div className="metal-divider my-8" />
        <ProductSpecs product={product} />
      </div>
    </div>
  )
}
