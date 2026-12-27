import Link from 'next/link'
import { allCoreContent, sortPosts } from '@/utils/contentlayer'
import { allPosts } from 'contentlayer/generated'
import { format, parseISO } from 'date-fns'

import AppPostTag from '@/components/molecules/app-post-tag'

const MAX_DISPLAY = 5

export default function HomePage() {
  const posts = allCoreContent(sortPosts(allPosts))

  return (
    <>
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        <div className="space-y-2 pt-6 pb-8 md:space-y-5">
          <h1 className="text-3xl leading-9 font-extrabold text-gray-900 sm:text-4xl sm:leading-10 md:text-5xl md:leading-10 dark:text-gray-100">
            Hello, I am Abe 👋🏻
          </h1>
          <p>這裡是我的個人網站，我會在這裡分享我的想法和技術知識。</p>
        </div>
        <div className="space-y-2 pt-6 pb-8 md:space-y-5">
          <h2 className="text-2xl leading-9 font-extrabold text-gray-900 sm:text-3xl sm:leading-10 md:text-4xl md:leading-10 dark:text-gray-100">
            Recent Posts
          </h2>
          <ul className="divide-y divide-gray-200 dark:divide-gray-700">
            {!posts.length && 'No posts found.'}
            {posts.slice(0, MAX_DISPLAY).map((post) => {
              const { slug, date, title, summary, tags } = post
              return (
                <li key={slug} className="py-6">
                  <article>
                    <div className="space-y-2 xl:grid xl:grid-cols-4 xl:items-baseline xl:space-y-0">
                      <dl>
                        <dt className="sr-only">Published on</dt>
                        <dd className="text-base leading-6 font-medium text-gray-500 dark:text-gray-400">
                          <time dateTime={date}>
                            {format(parseISO(post.date), 'LLLL d, yyyy')}
                          </time>
                        </dd>
                      </dl>
                      <div className="space-y-5 xl:col-span-3">
                        <div className="space-y-6">
                          <div>
                            <h2 className="text-2xl leading-8 font-bold tracking-tight">
                              <Link
                                href={`/posts/${slug}`}
                                className="text-gray-900 dark:text-gray-100"
                              >
                                {title}
                              </Link>
                            </h2>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {tags.map((tag) => (
                                <AppPostTag key={tag} text={tag} />
                              ))}
                            </div>
                          </div>
                          <div className="prose max-w-none text-gray-500 dark:text-gray-400">
                            {summary}
                          </div>
                        </div>
                        <div className="text-base leading-6 font-medium">
                          <Link
                            href={`/posts/${slug}`}
                            className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
                            aria-label={`Read more: "${title}"`}
                          >
                            Read more &rarr;
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      {posts.length > MAX_DISPLAY && (
        <div className="flex justify-end text-base leading-6 font-medium">
          <Link
            href="/posts"
            className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
            aria-label="All posts"
          >
            All Posts &rarr;
          </Link>
        </div>
      )}
    </>
  )
}
