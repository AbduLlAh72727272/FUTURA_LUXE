import { Product } from '@/lib/types'
export function ProductSpecs({ product }: { product: Product }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="holo-card p-4">
        <div className="font-semibold mb-2">Description</div>
        <p className="text-sm text-platinum/80">{product.description}</p>
      </div>
      <div className="holo-card p-4">
        <div className="font-semibold mb-2">Specifications</div>
        <ul className="text-sm text-platinum/80 space-y-1">
          {product.specs.map((s, i) => <li key={i}>• {s}</li>)}
        </ul>
      </div>
    </div>
  )
}
