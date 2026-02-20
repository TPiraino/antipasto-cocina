import type { Metadata } from 'next'
import BlogCard from '@/components/BlogCard'
import { getAllPosts } from '@/lib/mdx'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Recetas, tips de cocina y novedades de Antipasto Cocina. Todo sobre catering, eventos y viandas en Quilmes.',
}

export default function BlogPage(): React.ReactElement {
  const posts = getAllPosts()

  return (
    <>
      <section className="bg-charcoal px-4 py-20 text-center text-white">
        <h1 className="text-4xl font-bold md:text-5xl">Blog</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-300">
          Recetas, tips y todo lo que pasa en Antipasto Cocina.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        {posts.length === 0 ? (
          <p className="text-center text-gray-500">
            Pronto vamos a compartir contenido nuevo. Seguinos en redes!
          </p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.slug} {...post} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}
