import Link from 'next/link'
import { allCoreContent, sortPosts } from '@/utils/contentlayer'
import { allPosts } from 'contentlayer/generated'

import AppPostCard from '@/components/molecules/app-post-card'
import PersonJsonLd from '@/components/person-json-ld'
import Silk from '@/components/silk/silk'

const MAX_POSTS = 5

export default function HomePage() {
  const posts = allCoreContent(sortPosts(allPosts))

  return (
    <>
      <PersonJsonLd />
      <div className="pointer-events-none relative mx-auto max-w-300 px-6 pt-11">
        <h1 className="ml-[-0.05em] text-[clamp(3.125rem,12.4vw,10.5rem)] leading-display font-extrabold tracking-[-0.04em]">
          Hello, I am Abe
        </h1>
        <p className="mt-7 text-[clamp(1.1875rem,1.9vw,1.5rem)] font-medium">
          我是軟體工程師，專注 AI agent。
        </p>
      </div>
      <Silk />
      <section className="mx-auto max-w-300 px-6 pt-26 pb-24">
        <h2 className="mb-7 text-[clamp(2rem,4vw,3rem)] leading-tight font-extrabold tracking-[-0.035em]">
          Recent Posts
        </h2>
        <ul>
          {posts.slice(0, MAX_POSTS).map((post) => (
            <AppPostCard key={post.slug} post={post} heading="h3" />
          ))}
        </ul>
        {posts.length > MAX_POSTS && (
          <Link
            href="/posts"
            className="font-medium text-accent-text underline underline-offset-4"
          >
            All Posts &rarr;
          </Link>
        )}
      </section>
    </>
  )
}
