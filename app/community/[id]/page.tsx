import Link from 'next/link'
import { notFound } from 'next/navigation'
import { communityPosts } from '@/data/blogData'

export function generateStaticParams() {
  return communityPosts.map(({ id }) => ({ id }))
}

export default function DiscussionPage({ params }: { params: { id: string } }) {
  const post = communityPosts.find((p) => p.id === params.id)
  if (!post) notFound()

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <Link href="/community" className="underline">All discussions</Link>
      <h1 className="text-4xl font-bold mt-6 mb-4">{post.title}</h1>
      <p className="text-lg">This demo shows the discussion layout. The post and replies are not written.</p>
    </article>
  )
}
