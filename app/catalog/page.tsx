import { FilterPanel } from '@/components/FilterPanel'
import { ProductGrid } from '@/components/ProductGrid'
import { getAllProducts } from '@/lib/mock-data'

export default async function CatalogPage({ searchParams }: { searchParams: Record<string,string|undefined> }) {
  const all = await getAllProducts()
  const gender = searchParams.gender
  const price = searchParams.price
  const products = all.filter(p => (!gender || p.gender === gender) && (!price || (() => {
    const [min,max] = price.split('-').map(Number)
    return p.price >= min && p.price <= max
  })()))

  return (
    <div className="container mx-auto px-6 md:px-10 py-12 grid grid-cols-1 md:grid-cols-[280px,1fr] gap-8">
      <aside className="holo-card p-4"><FilterPanel /></aside>
      <div><ProductGrid products={products} /></div>
    </div>
  )
}
