const isProduction = process.env.NODE_ENV === 'production'

const OMIT_KEYS = new Set(['mdx', 'content', '_meta'])

type ContentDoc = {
  mdx: string
  content: string
  _meta: unknown
}

export type CoreContent<T> = Omit<T, 'mdx' | 'content' | '_meta'>

export function dateSortDesc(a: string, b: string) {
  if (a > b) return -1
  if (a < b) return 1
  return 0
}

export function sortPosts<T extends { date: string }>(allBlogs: T[]): T[] {
  return [...allBlogs].sort((a, b) => dateSortDesc(a.date, b.date))
}

export function coreContent<T extends ContentDoc>(doc: T): CoreContent<T> {
  return Object.fromEntries(
    Object.entries(doc).filter(([key]) => !OMIT_KEYS.has(key))
  ) as CoreContent<T>
}

/**
 * Strip compiled MDX, raw markdown, and collection metadata.
 * Filters out `draft: true` documents in production.
 */
export function allCoreContent<T extends ContentDoc>(
  contents: T[]
): CoreContent<T>[] {
  const core = contents.map((c) => coreContent(c))
  if (isProduction) {
    return core.filter((c) => !('draft' in c && c.draft === true))
  }
  return core
}
