import Link from 'next/link'
import { type CoreContent } from '@/utils/content'
import type { Post } from 'content-collections'

import { formatDate } from '@/lib/utils'
import AppComments from '@/components/molecules/app-comments'
import AppPageTitle from '@/components/molecules/app-page-title'
import AppPostTags from '@/components/molecules/app-post-tags'
import ReadingProgress from '@/components/reading-progress'
import ScrollTopAndComment from '@/components/scroll-top-and-comment'
import SectionContainer from '@/components/section-container'

interface PostLink {
  slug: string
  title: string
}

interface PostLayoutProps {
  children: React.ReactNode
  content: CoreContent<Post>
  next?: PostLink
  prev?: PostLink
}

const ARTICLE_ID = 'article'

export default function PostLayout({
  children,
  content,
  next,
  prev,
}: PostLayoutProps) {
  const { date, title, readingTime, tags } = content
  const neighbors = [
    { label: 'Previous Article', post: prev },
    { label: 'Next Article', post: next },
  ]

  return (
    <>
      <ReadingProgress target={ARTICLE_ID} />
      <SectionContainer>
        <article id={ARTICLE_ID}>
          <AppPageTitle>{title}</AppPageTitle>
          <div className="mt-10 flex flex-col gap-8 md:mt-16 md:flex-row">
            <div className="shrink-0 text-base font-medium text-soft md:w-1/4">
              <time dateTime={date}>{formatDate(date)}</time>
              <p>{readingTime.text}</p>
              <AppPostTags tags={tags} />
            </div>
            <div className="prose min-w-0 flex-1">{children}</div>
          </div>
        </article>
        <div className="mt-20 md:ml-[calc(25%+2rem)]">
          <nav aria-label="More articles">
            {neighbors.map(
              ({ label, post }) =>
                post && (
                  <Link
                    key={label}
                    href={`/posts/${post.slug}`}
                    className="line-row block py-5"
                  >
                    <span className="block text-base font-medium text-soft">
                      {label}
                    </span>
                    <span className="text-xl font-bold">{post.title}</span>
                  </Link>
                )
            )}
          </nav>
          <div className="mt-10">
            <AppComments />
          </div>
        </div>
      </SectionContainer>
      <ScrollTopAndComment />
    </>
  )
}
