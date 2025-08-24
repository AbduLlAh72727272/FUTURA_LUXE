'use client'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'

export function FilterPanel() {
  const router = useRouter()
  const sp = useSearchParams()
  const [gender, setGender] = useState(sp.get('gender') ?? '')
  const [price, setPrice] = useState(sp.get('price') ?? '')

  const apply = () => {
    const params = new URLSearchParams(sp.toString())
    gender ? params.set('gender', gender) : params.delete('gender')
    price ? params.set('price', price) : params.delete('price')
    router.push('/catalog?' + params.toString())
  }

  return (
    <div className="space-y-4">
      <div>
        <div className="text-sm text-platinum/70 mb-2">Gender</div>
        <select className="w-full holo-card p-2" value={gender} onChange={e => setGender(e.target.value)}>
          <option value="">All</option>
          <option value="women">Women</option>
          <option value="men">Men</option>
        </select>
      </div>
      <div>
        <div className="text-sm text-platinum/70 mb-2">Price</div>
        <select className="w-full holo-card p-2" value={price} onChange={e => setPrice(e.target.value)}>
          <option value="">Any</option>
          <option value="0-500">$0–$500</option>
          <option value="500-2000">$500–$2,000</option>
          <option value="2000-999999">$2,000+</option>
        </select>
      </div>
      <button onClick={apply} className="w-full px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition shadow-glow">Apply</button>
    </div>
  )
}
