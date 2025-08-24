export type Product = {
  id: string
  slug: string
  name: string
  subtitle: string
  price: number
  image: string
  viewer360: string[]
  description: string
  specs: string[]
  category: string
  gender: 'women' | 'men'
  badge?: string
}
