import Link from 'next/link'
import { slug } from 'github-slugger'

import { cn } from '@/lib/utils'

interface Props {
  tags: string[]
  className?: string
}

export default function AppPostTags({ tags, className }: Props) {
  if (!tags.length) return null

  return (
    <ul
      aria-label="Tags"
      className={cn(
        'flex flex-wrap gap-x-4 text-base font-medium text-accent-text',
        className
      )}
    >
      {tags.map((tag) => (
        <li key={tag}>
          <Link
            href={`/tags/${slug(tag)}`}
            className="underline-offset-4 hover:underline"
          >
            {tag}
          </Link>
        </li>
      ))}
    </ul>
  )
}
