import Link from 'next/link'
import { type CoreContent } from '@/utils/content'
import type { Post } from 'content-collections'

import { formatDate } from '@/lib/utils'
import AppPostTags from '@/components/molecules/app-post-tags'

interface Props {
  post: CoreContent<Post>
  heading?: 'h2' | 'h3'
}

export default function AppPostCard({ post, heading: Heading = 'h2' }: Props) {
  return (
    <li className="line-row">
      <article className="flex flex-col gap-x-8 gap-y-2 pt-8 pb-9 md:flex-row">
        <time
          dateTime={post.date}
          className="shrink-0 pt-1 text-base font-medium text-soft md:w-1/4"
        >
          {formatDate(post.date)}
        </time>
        <div className="min-w-0 flex-1">
          <Heading className="text-[clamp(1.4375rem,2.5vw,1.875rem)] leading-snug font-bold tracking-[-0.02em]">
            {/* The link covers the whole row; tags sit above it */}
            <Link
              href={`/posts/${post.slug}`}
              className="after:absolute after:inset-0"
            >
              {post.title}
            </Link>
          </Heading>
          {post.summary && <p className="mt-2 text-soft">{post.summary}</p>}
          <AppPostTags tags={post.tags} className="relative z-1 mt-2 w-fit" />
        </div>
      </article>
    </li>
  )
}
