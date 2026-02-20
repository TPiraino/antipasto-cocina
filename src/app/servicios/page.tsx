import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Servicios',
  description:
    'Catering personalizado, organizacion de eventos y viandas diarias en Quilmes y alrededores.',
}

const SERVICES = [
  {
    id: 'catering',
    title: 'Catering',
    description:
      'Ofrecemos un servicio de catering completo y personalizado para todo tipo de ocasiones. Desde mesas de finger food y picadas gourmet hasta platos principales elaborados, nos adaptamos a la cantidad de invitados y al estilo de tu evento.',
    features: [
      'Menues personalizados segun tus gustos',
      'Opciones para 10 a 200+ personas',
      'Finger food, picadas, platos principales y postres',
      'Vajilla y presentacion incluida',
      'Personal de servicio disponible',
    ],
    image: '/images/services/catering.jpg',
  },
  {
    id: 'eventos',
    title: 'Eventos',
    description:
      'Nos encargamos de toda la parte gastronomica de tu evento para que vos solo te preocupes por disfrutar. Cumpleanos, casamientos, bautismos, reuniones de empresa, after office... lo que necesites.',
    features: [
      'Cumpleanos y celebraciones familiares',
      'Casamientos y fiestas de 15',
      'Eventos corporativos y reuniones de trabajo',
      'Bautismos y comuniones',
      'Propuestas a medida para cada ocasion',
    ],
    image: '/images/services/eventos.jpg',
  },
  {
    id: 'viandas',
    title: 'Viandas',
    description:
      'Comer rico y casero todos los dias sin cocinar. Nuestras viandas diarias incluyen menu variado con opciones saludables, entregadas en tu casa u oficina en Quilmes y alrededores.',
    features: [
      'Menu semanal variado',
      'Opciones saludables y clasicas',
      'Entrega a domicilio en Quilmes y zona sur',
      'Porciones generosas y caseras',
      'Planes semanales y mensuales disponibles',
    ],
    image: '/images/services/viandas.jpg',
  },
]

export default function ServiciosPage(): React.ReactElement {
  return (
    <>
      {/* Header */}
      <section className="bg-charcoal px-4 py-20 text-center text-white">
        <h1 className="text-4xl font-bold md:text-5xl">Nuestros Servicios</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-300">
          Soluciones gastronomicas para cada necesidad. Siempre con productos
          frescos y mucho amor.
        </p>
      </section>

      {/* Services */}
      <div className="mx-auto max-w-6xl px-4 py-16">
        {SERVICES.map((service, index) => (
          <section
            key={service.id}
            id={service.id}
            className={`flex flex-col gap-8 py-16 md:flex-row md:items-center ${
              index % 2 !== 0 ? 'md:flex-row-reverse' : ''
            } ${index < SERVICES.length - 1 ? 'border-b border-gray-200' : ''}`}
          >
            <div
              className="h-64 flex-shrink-0 rounded-xl bg-cover bg-center md:h-80 md:w-1/2"
              style={{ backgroundImage: `url(${service.image})` }}
            />
            <div className="md:w-1/2">
              <h2 className="mb-4 text-3xl font-bold text-charcoal">
                {service.title}
              </h2>
              <p className="mb-6 text-gray-600">{service.description}</p>
              <ul className="mb-6 space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="mt-1 text-primary">&#10003;</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="https://wa.me/5491100000000?text=Hola!%20Quiero%20consultar%20por%20el%20servicio%20de%20${service.title}"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
              >
                Consultar por {service.title}
              </a>
            </div>
          </section>
        ))}
      </div>
    </>
  )
}
