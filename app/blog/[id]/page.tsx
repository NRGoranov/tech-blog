import Link from 'next/link'
import { notFound } from 'next/navigation'
import { blogPosts, featuredPosts } from '@/data/blogData'

const posts = [...featuredPosts, ...blogPosts]

export function generateStaticParams() {
  return Array.from(new Set(posts.map((post) => post.id)), (id) => ({ id }))
}

export default function ArticlePage({ params }: { params: { id: string } }) {
  const post = posts.find((p) => p.id === params.id)
  if (!post) notFound()

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <Link href="/blog" className="underline">All articles</Link>
      <h1 className="text-4xl font-bold mt-6 mb-4">{post.title}</h1>
      <p className="text-sm opacity-70 mb-6">{post.author.name} · {post.readTime} min read · sample article</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={post.image} alt="" className="w-full rounded-xl mb-8" />
      <p className="text-lg mb-4">{post.excerpt}</p>
      <p>This demo shows the article layout. The full text is not written.</p>
    </article>
  )
}
