import type { Metadata } from 'next'
import GalleryGrid from '@/components/GalleryGrid'
import { galleryImages } from '@/lib/gallery'

export const metadata: Metadata = {
  title: 'Galeria',
  description:
    'Mirá nuestros platos, eventos y viandas. Galeria de fotos de Antipasto Cocina.',
}

export default function GaleriaPage(): React.ReactElement {
  return (
    <>
      <section className="bg-charcoal px-4 py-20 text-center text-white">
        <h1 className="text-4xl font-bold md:text-5xl">Galeria</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-300">
          Una muestra de lo que hacemos. Cada plato es preparado con dedicacion.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <GalleryGrid images={galleryImages} />
      </section>
    </>
  )
}
