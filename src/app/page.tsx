import Hero from '@/components/Hero'
import ServiceCard from '@/components/ServiceCard'
import BlogCard from '@/components/BlogCard'
import Link from 'next/link'
import { getAllPosts } from '@/lib/mdx'

const SERVICES = [
  {
    title: 'Catering',
    description:
      'Menues personalizados para tu evento. Desde finger food hasta platos principales, adaptados a la cantidad de invitados.',
    image: '/images/services/catering.jpg',
    href: '/servicios#catering',
  },
  {
    title: 'Eventos',
    description:
      'Organizamos la gastronomia completa de tu evento: cumpleanos, casamientos, reuniones corporativas y mas.',
    image: '/images/services/eventos.jpg',
    href: '/servicios#eventos',
  },
  {
    title: 'Viandas',
    description:
      'Viandas caseras diarias con menu variado. Comida rica y saludable directo a tu casa u oficina.',
    image: '/images/services/viandas.jpg',
    href: '/servicios#viandas',
  },
]

export default function Home(): React.ReactElement {
  const latestPosts = getAllPosts().slice(0, 3)

  return (
    <>
      <Hero />

      {/* Services section */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="mb-4 text-center text-3xl font-bold text-charcoal">
          Nuestros Servicios
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-gray-600">
          Todo lo que necesitas para disfrutar de buena comida, sin preocuparte
          por nada.
        </p>
        <div className="grid gap-8 md:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </section>

      {/* Latest blog posts */}
      {latestPosts.length > 0 && (
        <section className="bg-warm-gray px-4 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-4 text-center text-3xl font-bold text-charcoal">
              Ultimas del Blog
            </h2>
            <p className="mx-auto mb-12 max-w-2xl text-center text-gray-600">
              Recetas, tips y novedades de Antipasto Cocina.
            </p>
            <div className="grid gap-8 md:grid-cols-3">
              {latestPosts.map((post) => (
                <BlogCard key={post.slug} {...post} />
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link
                href="/blog"
                className="rounded-full bg-primary px-8 py-3 font-semibold text-white transition-colors hover:bg-primary-dark"
              >
                Ver todos los posts
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA section */}
      <section className="bg-primary px-4 py-20 text-center text-white">
        <h2 className="mb-4 text-3xl font-bold">
          Hacemos realidad tu evento
        </h2>
        <p className="mx-auto mb-8 max-w-xl text-lg text-orange-100">
          Contanos que tenes en mente y te armamos una propuesta a medida.
        </p>
        <a
          href="https://wa.me/5491100000000?text=Hola!%20Quiero%20consultar%20por%20los%20servicios%20de%20Antipasto%20Cocina"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full bg-white px-8 py-3 font-semibold text-primary transition-colors hover:bg-cream"
        >
          Escribinos por WhatsApp
        </a>
      </section>
    </>
  )
}
