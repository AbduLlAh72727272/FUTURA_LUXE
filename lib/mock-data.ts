import { Product } from './types'

const u = (path: string) => `https://images.unsplash.com/${path}&auto=format&fit=crop&w=1200&q=80`

const products: Product[] = [
  {
    id: 'ring-aurora',
    slug: 'aurora-diamond-ring',
    name: 'Aurora Diamond Ring',
    subtitle: 'Platinum • VVS1 • 1.5ct',
    price: 6499,
    image: u('photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3'),
    viewer360: [u('photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3')],
    description: 'A platinum solitaire ring designed for maximum fire and brilliance. Cut to perfection with future-grade craftsmanship.',
    specs: ['Metal: Platinum', 'Stone: Diamond VVS1', 'Carat: 1.5ct', 'Cut: Ideal'],
    category: 'Rings',
    gender: 'women',
    badge: 'Limited'
  },
  {
    id: 'necklace-halo',
    slug: 'halo-necklace-rose',
    name: 'Halo Necklace',
    subtitle: 'Rose Gold • VS1',
    price: 1799,
    image: u('photo-1520962918287-7448c2878f65?ixlib=rb-4.0.3'),
    viewer360: [u('photo-1520962918287-7448c2878f65?ixlib=rb-4.0.3')],
    description: 'Minimal halo design in rose gold for an elegant daily statement.',
    specs: ['Metal: 18K Rose Gold', 'Stone: Diamond VS1', 'Length: 45cm'],
    category: 'Necklaces',
    gender: 'women'
  },
  {
    id: 'bracelet-orbit',
    slug: 'orbit-bracelet',
    name: 'Orbit Bracelet',
    subtitle: 'White Gold • Pavé',
    price: 1299,
    image: u('photo-1522312346375-d1a52e2b99b3?ixlib=rb-4.0.3'),
    viewer360: [u('photo-1522312346375-d1a52e2b99b3?ixlib=rb-4.0.3')],
    description: 'Sleek orbit motif with pavé diamonds for a continuous shine.',
    specs: ['Metal: 18K White Gold', 'Closure: Invisible clasp'],
    category: 'Bracelets',
    gender: 'women'
  },
  {
    id: 'watch-chrono-x',
    slug: 'chrono-x-ceramic',
    name: 'Chrono-X Ceramic',
    subtitle: 'Automatic • Ceramic Bezel • 42mm',
    price: 4299,
    image: u('photo-1524805444758-089113d48a6d?ixlib=rb-4.0.3'),
    viewer360: [u('photo-1524805444758-089113d48a6d?ixlib=rb-4.0.3')],
    description: 'A precision automatic movement in a ceramic case engineered for the modern professional.',
    specs: ['Movement: Automatic', 'Case: 42mm ceramic', 'WR: 100m', 'Crystal: Sapphire'],
    category: 'Watches',
    gender: 'men',
    badge: 'New'
  },
  {
    id: 'watch-gt',
    slug: 'gt-tourbillon',
    name: 'GT Tourbillon',
    subtitle: 'Manual • Skeleton • 44mm',
    price: 12999,
    image: u('photo-1524805444758-089113d48a6d?ixlib=rb-4.0.3&sat=-50'),
    viewer360: [u('photo-1524805444758-089113d48a6d?ixlib=rb-4.0.3&sat=-50')],
    description: 'Exposed mechanics in a bold skeleton dial. Pure kinetic art for the wrist.',
    specs: ['Movement: Hand-wound', 'Case: 44mm steel', 'Crystal: Sapphire front/back'],
    category: 'Watches',
    gender: 'men'
  },
  {
    id: 'watch-field',
    slug: 'field-pro-41',
    name: 'Field Pro 41',
    subtitle: 'Automatic • 41mm • Steel',
    price: 1199,
    image: u('photo-1524805444758-089113d48a6d?ixlib=rb-4.0.3&hue=180'),
    viewer360: [u('photo-1524805444758-089113d48a6d?ixlib=rb-4.0.3&hue=180')],
    description: 'Everyday reliability with a clean field-dial aesthetic.',
    specs: ['Movement: Automatic', 'Case: 41mm steel', 'WR: 100m'],
    category: 'Watches',
    gender: 'men'
  },
  {
    id: 'earrings-lumen',
    slug: 'lumen-studs',
    name: 'Lumen Studs',
    subtitle: '18K Gold • VS',
    price: 699,
    image: u('photo-1519681393784-d120267933ba?ixlib=rb-4.0.3'),
    viewer360: [u('photo-1519681393784-d120267933ba?ixlib=rb-4.0.3')],
    description: 'Essential round studs for daily luxury.',
    specs: ['Metal: 18K Yellow Gold', 'Backs: Secure screw-back'],
    category: 'Earrings',
    gender: 'women'
  },
  {
    id: 'ring-helix',
    slug: 'helix-band',
    name: 'Helix Band',
    subtitle: 'Titanium • Matte',
    price: 349,
    image: u('photo-1483985988355-763728e1935b?ixlib=rb-4.0.3'),
    viewer360: [u('photo-1483985988355-763728e1935b?ixlib=rb-4.0.3')],
    description: 'Minimal titanium band with a matte finish.',
    specs: ['Metal: Titanium', 'Finish: Matte'],
    category: 'Rings',
    gender: 'men'
  }
]

export async function getAllProducts(): Promise<Product[]> {
  return products
}
export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return products.find(p => p.slug === slug)
}
