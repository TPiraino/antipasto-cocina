import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contacto',
  description:
    'Contactá a Antipasto Cocina para catering, eventos y viandas en Quilmes. WhatsApp, Instagram y TikTok.',
}

export default function ContactoPage(): React.ReactElement {
  return (
    <>
      <section className="bg-charcoal px-4 py-20 text-center text-white">
        <h1 className="text-4xl font-bold md:text-5xl">Contacto</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-300">
          Escribinos y te respondemos en el dia!
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-12 md:grid-cols-2">
          {/* Info */}
          <div>
            <h2 className="mb-6 text-2xl font-bold text-charcoal">
              Informacion
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-charcoal">Ubicacion</h3>
                <p className="text-gray-600">Quilmes, Buenos Aires, Argentina</p>
              </div>

              <div>
                <h3 className="font-semibold text-charcoal">
                  Zona de cobertura
                </h3>
                <p className="text-gray-600">
                  Quilmes, Bernal, Don Bosco, Ezpeleta, Berazategui y
                  alrededores
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-charcoal">Horarios</h3>
                <p className="text-gray-600">Lunes a Viernes: 8:00 - 20:00</p>
                <p className="text-gray-600">Sabados: 9:00 - 14:00</p>
              </div>

              <div>
                <h3 className="mb-3 font-semibold text-charcoal">
                  Escribinos
                </h3>
                <a
                  href="https://wa.me/5491100000000?text=Hola!%20Quiero%20consultar%20por%20los%20servicios%20de%20Antipasto%20Cocina"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-green-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-600"
                >
                  <svg viewBox="0 0 32 32" className="h-5 w-5 fill-white">
                    <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.132 6.742 3.052 9.376L1.056 31.2l6.012-1.97A15.89 15.89 0 0 0 16.004 32C24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.31 22.594c-.39 1.1-1.932 2.014-3.164 2.28-.844.18-1.946.322-5.66-1.216-4.752-1.966-7.808-6.8-8.044-7.114-.228-.314-1.868-2.488-1.868-4.748s1.182-3.37 1.6-3.83c.39-.426.856-.534 1.14-.534.282 0 .566.004.812.014.262.012.612-.098.958.73.358.856 1.216 2.96 1.322 3.176.108.216.18.468.036.752-.142.29-.214.468-.426.722-.214.254-.45.566-.642.76-.214.214-.436.448-.188.878.248.43 1.104 1.82 2.372 2.95 1.63 1.45 3.004 1.898 3.432 2.112.43.214.678.18.928-.108.254-.29 1.072-1.25 1.358-1.678.284-.43.57-.356.958-.214.39.142 2.49 1.176 2.916 1.39.43.214.714.322.818.498.108.18.108 1.026-.282 2.126z" />
                  </svg>
                  WhatsApp
                </a>
              </div>

              <div>
                <h3 className="mb-3 font-semibold text-charcoal">
                  Redes Sociales
                </h3>
                <div className="flex gap-4">
                  <a
                    href="https://www.instagram.com/antipasto.cocina/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 px-5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://www.tiktok.com/@antipasto.cocina"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-black px-5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-80"
                  >
                    TikTok
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div>
            <h2 className="mb-6 text-2xl font-bold text-charcoal">
              Donde estamos
            </h2>
            <div className="aspect-square overflow-hidden rounded-xl md:aspect-video">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26156.483!2d-58.2654!3d-34.7203!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95a32e7da89709e7%3A0x7ca62f396773e451!2sQuilmes%2C%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1700000000000!5m2!1ses!2sar"
                className="h-full w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicacion de Antipasto Cocina en Quilmes"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
