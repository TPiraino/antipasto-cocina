import Link from 'next/link'

interface ServiceCardProps {
  title: string
  description: string
  image: string
  href: string
}

export default function ServiceCard({
  title,
  description,
  image,
  href,
}: ServiceCardProps): React.ReactElement {
  return (
    <Link href={href} className="group block">
      <div className="overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-lg">
        <div
          className="h-48 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div className="p-6">
          <h3 className="mb-2 text-xl font-bold text-charcoal">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
          <span className="mt-4 inline-block text-sm font-semibold text-primary">
            Ver mas &rarr;
          </span>
        </div>
      </div>
    </Link>
  )
}
