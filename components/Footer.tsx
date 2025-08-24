import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="container mx-auto px-6 md:px-10 py-10 text-sm text-platinum/70 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="font-semibold mb-2">FUTURA • LUXE</div>
          <p>Future-grade jewelry & watches. Digital certificates, cinematic shopping.</p>
        </div>
        <div>
          <div className="font-semibold mb-2">Help</div>
          <ul className="space-y-1">
            <li><Link href="/help/shipping-returns" className="hover:underline">Shipping & Returns</Link></li>
            <li><Link href="/help/care-guides" className="hover:underline">Care Guides</Link></li>
            <li><Link href="/help/support" className="hover:underline">Support</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2">Legal</div>
          <ul className="space-y-1">
            <li><Link href="/legal/privacy" className="hover:underline">Privacy</Link></li>
            <li><Link href="/legal/terms" className="hover:underline">Terms</Link></li>
            <li><Link href="/legal/cookies" className="hover:underline">Cookies</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
