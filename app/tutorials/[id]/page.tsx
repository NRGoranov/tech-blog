import Link from 'next/link'
import { notFound } from 'next/navigation'
import { tutorials } from '@/data/blogData'

export function generateStaticParams() {
  return tutorials.map(({ id }) => ({ id }))
}

export default function TutorialPage({ params }: { params: { id: string } }) {
  const tutorial = tutorials.find((t) => t.id === params.id)
  if (!tutorial) notFound()

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <Link href="/tutorials" className="underline">All tutorials</Link>
      <h1 className="text-4xl font-bold mt-6 mb-4">{tutorial.title}</h1>
      <p className="text-lg">This demo shows the tutorial layout. The lessons are not written.</p>
    </article>
  )
}
