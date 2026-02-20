import Link from 'next/link'

export default function Footer(): React.ReactElement {
  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h3 className="mb-3 text-xl font-bold text-primary-light">
              Antipasto Cocina
            </h3>
            <p className="text-sm text-gray-300">
              Catering, Eventos y Viandas en Quilmes y alrededores. Comida
              casera con amor.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="mb-3 font-semibold">Navegacion</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/" className="hover:text-primary-light">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/servicios" className="hover:text-primary-light">
                  Servicios
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary-light">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/galeria" className="hover:text-primary-light">
                  Galeria
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-primary-light">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-3 font-semibold">Seguinos</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a
                  href="https://www.instagram.com/antipasto.cocina/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-light"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.tiktok.com/@antipasto.cocina"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-light"
                >
                  TikTok
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-600 pt-6 text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} Antipasto Cocina. Todos los
          derechos reservados.
        </div>
      </div>
    </footer>
  )
}
