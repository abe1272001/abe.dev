import siteMetadata from '@/data/siteMetadata'
import { allCoreContent, sortPosts } from '@/utils/contentlayer'
import { allPosts } from 'contentlayer/generated'

export const dynamic = 'force-static'

const escapeXml = (text: string) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

export function GET() {
  const { siteUrl, title, description, language } = siteMetadata
  const posts = allCoreContent(sortPosts(allPosts))

  const items = posts.map((post) => {
    const url = `${siteUrl}/${post.path}`

    return `
    <item>
      <guid>${escapeXml(url)}</guid>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(url)}</link>
      <description>${escapeXml(post.summary ?? '')}</description>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>${post.tags
        .map((tag) => `\n      <category>${escapeXml(tag)}</category>`)
        .join('')}
    </item>`
  })

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(title)}</title>
    <link>${siteUrl}</link>
    <description>${escapeXml(description)}</description>
    <language>${language}</language>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />${items.join('')}
  </channel>
</rss>
`

  return new Response(feed, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })
}
