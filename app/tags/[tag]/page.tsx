import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { allCoreContent, sortPosts } from '@/utils/contentlayer'
import { genPageMetadata } from 'app/seo'
import { allPosts } from 'contentlayer/generated'
import { slug } from 'github-slugger'

import AppPageTitle from '@/components/molecules/app-page-title'
import AppPostCard from '@/components/molecules/app-post-card'
import SectionContainer from '@/components/section-container'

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

/** The tag as written in the posts, e.g. `Vue` for `vue`. */
function getTagName(tag: string) {
  const names = getPostsByTag(tag).flatMap((post) => post.tags)
  return names.find((name) => slug(name) === tag) ?? tag
}

export async function generateMetadata({
  params,
}: TagPageProps): Promise<Metadata> {
  const name = getTagName(decodeURIComponent((await params).tag))

  return genPageMetadata({
    title: `#${name}`,
    description: `Posts tagged with ${name}`,
  })
}

export default async function TagPage({ params }: TagPageProps) {
  const tag = decodeURIComponent((await params).tag)
  const posts = getPostsByTag(tag)

  if (!posts.length) return notFound()

  return (
    <SectionContainer>
      <AppPageTitle>#{getTagName(tag)}</AppPageTitle>
      <Link
        href="/tags"
        className="mt-5 mb-12 inline-block font-medium text-accent-text underline-offset-4 hover:underline"
      >
        &larr; All Tags
      </Link>
      <ul>
        {posts.map((post) => (
          <AppPostCard key={post.slug} post={post} />
        ))}
      </ul>
    </SectionContainer>
  )
}
