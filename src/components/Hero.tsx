import Link from 'next/link'

export default function Hero(): React.ReactElement {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center bg-charcoal">
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/images/hero.jpg)' }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 text-center text-white">
        <h1 className="mb-4 text-5xl font-bold md:text-7xl">
          Antipasto Cocina
        </h1>
        <p className="mb-8 text-xl text-gray-200 md:text-2xl">
          Catering &middot; Eventos &middot; Viandas
        </p>
        <p className="mx-auto mb-10 max-w-xl text-lg text-gray-300">
          Comida casera con amor para tus momentos especiales. Quilmes y
          alrededores.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/servicios"
            className="rounded-full bg-primary px-8 py-3 font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            Ver Servicios
          </Link>
          <a
            href="https://wa.me/5491100000000?text=Hola!%20Quiero%20consultar%20por%20los%20servicios%20de%20Antipasto%20Cocina"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border-2 border-white px-8 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-charcoal"
          >
            Contactanos por WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
