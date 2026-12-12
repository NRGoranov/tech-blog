import Link from 'next/link'
import { notFound } from 'next/navigation'
import { reviews } from '@/data/blogData'

export function generateStaticParams() {
  return reviews.map(({ id }) => ({ id }))
}

export default function ReviewPage({ params }: { params: { id: string } }) {
  const review = reviews.find((r) => r.id === params.id)
  if (!review) notFound()

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <Link href="/reviews" className="underline">All reviews</Link>
      <h1 className="text-4xl font-bold mt-6 mb-4">{review.title}</h1>
      <p className="text-sm opacity-70 mb-6">Invented sample review · {review.rating}/5</p>
      <p className="text-lg">This demo shows the review layout. The full text is not written.</p>
    </article>
  )
}
