'use client'

import { useState } from 'react'
import type { GalleryImage } from '@/lib/gallery'

interface GalleryGridProps {
  images: GalleryImage[]
}

export default function GalleryGrid({
  images,
}: GalleryGridProps): React.ReactElement {
  const [selected, setSelected] = useState<GalleryImage | null>(null)

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((img) => (
          <button
            key={img.src}
            onClick={() => setSelected(img)}
            className="group relative overflow-hidden rounded-xl"
          >
            <div
              className="aspect-square bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
              style={{ backgroundImage: `url(${img.src})` }}
            />
            <div className="absolute inset-0 flex items-end bg-black/0 transition-colors group-hover:bg-black/30">
              <p className="w-full translate-y-full p-4 text-sm text-white transition-transform group-hover:translate-y-0">
                {img.alt}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelected(null)}
        >
          <div className="relative max-h-[90vh] max-w-4xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selected.src}
              alt={selected.alt}
              className="max-h-[85vh] rounded-lg object-contain"
            />
            <p className="mt-2 text-center text-sm text-gray-300">
              {selected.alt}
            </p>
            <button
              onClick={() => setSelected(null)}
              className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-charcoal"
              aria-label="Cerrar"
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </>
  )
}
