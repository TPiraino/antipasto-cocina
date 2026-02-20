import Link from 'next/link'

export default function NotFound(): React.ReactElement {
  return (
    <section className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary">404</h1>
        <p className="mt-4 text-xl text-charcoal">Pagina no encontrada</p>
        <p className="mt-2 text-gray-500">
          La pagina que buscas no existe o fue movida.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-full bg-primary px-8 py-3 font-semibold text-white transition-colors hover:bg-primary-dark"
        >
          Volver al inicio
        </Link>
      </div>
    </section>
  )
}
