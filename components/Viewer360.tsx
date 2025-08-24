'use client'
import Image from 'next/image'
import { useRef, useState } from 'react'

export function Viewer360({ images, alt }: { images: string[], alt: string }) {
  const [idx, setIdx] = useState(0)
  const dragging = useRef(false)
  const lastX = useRef(0)
  const onDown = (e: React.MouseEvent) => { dragging.current = true; lastX.current = e.clientX }
  const onUp = () => { dragging.current = false }
  const onMove = (e: React.MouseEvent) => {
    if (!dragging.current) return
    const delta = e.clientX - lastX.current
    if (Math.abs(delta) > 8) {
      setIdx(v => (v + (delta > 0 ? 1 : -1) + images.length) % images.length)
      lastX.current = e.clientX
    }
  }
  const src = images && images.length ? images[idx % images.length] : '/placeholder.png'
  return (
    <div className="relative w-full aspect-square select-none cursor-ew-resize"
      onMouseDown={onDown} onMouseUp={onUp} onMouseLeave={onUp} onMouseMove={onMove}>
      <Image src={src} alt={alt} fill className="object-contain" />
    </div>
  )
}
