import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { allCoreContent, sortPosts } from '@/utils/contentlayer'
import { genPageMetadata } from 'app/seo'
import { allPosts } from 'contentlayer/generated'
import { slug } from 'github-slugger'

import AppPostCard from '@/components/molecules/app-post-card'

interface TagParams {
  tag: string
}

interface TagPageProps {
  params: Promise<TagParams>
}

function getPostsByTag(tag: string) {
  return allCoreContent(sortPosts(allPosts)).filter((post) =>
    post.tags.some((t) => slug(t) === tag)
  )
}

export const dynamicParams = false

export const generateStaticParams = async (): Promise<TagParams[]> => {
  const tags = allCoreContent(allPosts).flatMap((post) =>
    post.tags.map((tag) => slug(tag))
  )
  return Array.from(new Set(tags)).map((tag) => ({ tag }))
}

export async function generateMetadata({
  params,
}: TagPageProps): Promise<Metadata> {
  const tag = decodeURIComponent((await params).tag)

  return genPageMetadata({
    title: `#${tag}`,
    description: `Posts tagged with ${tag}`,
  })
}

export default async function TagPage({ params }: TagPageProps) {
  const tag = decodeURIComponent((await params).tag)
  const posts = getPostsByTag(tag)

  if (!posts.length) return notFound()

  return (
    <>
      <div className="pt-6 pb-8">
        <h1 className="text-3xl leading-9 font-extrabold text-gray-900 uppercase sm:leading-10 md:text-4xl md:leading-10 dark:text-gray-100">
          #{tag}
        </h1>
        <Link
          href="/tags"
          className="mt-2 inline-block text-sm font-medium text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
        >
          &larr; All Tags
        </Link>
      </div>
      <ul className="mt-4 flex flex-col gap-2">
        {posts.map((post) => (
          <AppPostCard key={post.slug} {...post} />
        ))}
      </ul>
    </>
  )
}
