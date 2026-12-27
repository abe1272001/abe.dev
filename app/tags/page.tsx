import Link from 'next/link'
import { genPageMetadata } from '@/app/seo'
import { allCoreContent } from '@/utils/contentlayer'
import { allPosts } from 'contentlayer/generated'
import { slug } from 'github-slugger'

import AppPageTitle from '@/components/molecules/app-page-title'
import SectionContainer from '@/components/section-container'

export const metadata = genPageMetadata({
  title: 'Tags',
  description: 'Things I blog about',
})

function countTags() {
  const counts = new Map<string, { name: string; count: number }>()
  for (const name of allCoreContent(allPosts).flatMap((post) => post.tags)) {
    const key = slug(name)
    const count = (counts.get(key)?.count ?? 0) + 1
    counts.set(key, { name, count })
  }
  return Array.from(counts, ([key, tag]) => ({ key, ...tag })).sort(
    (a, b) => b.count - a.count
  )
}

export default function TagsPage() {
  const tags = countTags()
  const most = tags[0]?.count ?? 1

  return (
    <SectionContainer>
      <AppPageTitle>Tags</AppPageTitle>
      <ul className="mt-12">
        {tags.map(({ key, name, count }) => (
          <li key={key}>
            <Link href={`/tags/${key}`} className="group block pt-5">
              <span className="flex items-baseline justify-between gap-6">
                <span className="text-[clamp(1.4375rem,2.5vw,1.875rem)] font-bold tracking-[-0.02em] transition-colors group-hover:text-accent-text">
                  {name}
                </span>
                <span className="text-base font-medium text-soft">
                  ({count})
                </span>
              </span>
              {/* The longer the line, the more posts it has */}
              <span className="mt-4 block border-b border-line">
                <span
                  className="-mb-0.5 block h-0.75 bg-accent"
                  style={{ width: `${(count / most) * 100}%` }}
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </SectionContainer>
  )
}
