import Link from 'next/link'

interface BlogCardProps {
  slug: string
  title: string
  date: string
  excerpt: string
  image: string
}

export default function BlogCard({
  slug,
  title,
  date,
  excerpt,
  image,
}: BlogCardProps): React.ReactElement {
  return (
    <Link href={`/blog/${slug}`} className="group block">
      <article className="overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-lg">
        <div
          className="h-48 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div className="p-6">
          <time className="text-xs text-gray-400">
            {new Date(date).toLocaleDateString('es-AR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
          <h3 className="mt-2 mb-2 text-lg font-bold text-charcoal">
            {title}
          </h3>
          <p className="text-sm text-gray-600">{excerpt}</p>
          <span className="mt-4 inline-block text-sm font-semibold text-primary">
            Leer mas &rarr;
          </span>
        </div>
      </article>
    </Link>
  )
}
