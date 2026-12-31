import {
  defineCollection,
  defineConfig,
  type Context,
} from '@content-collections/core'
import { compile, type CompileOptions } from '@mdx-js/mdx'
import rehypeShiki from '@shikijs/rehype'
import { transformerMetaHighlight } from '@shikijs/transformers'
import readingTime from 'reading-time'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeCodeTitles from 'rehype-code-titles'
import rehypeKatex from 'rehype-katex'
import rehypePresetMinify from 'rehype-preset-minify'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import { remarkAlert } from 'remark-github-blockquote-alert'
import remarkMath from 'remark-math'
import { z } from 'zod'

import siteMetadata from './data/siteMetadata'

const dateString = z
  .union([z.string(), z.date()])
  .transform((val) =>
    val instanceof Date ? val.toISOString().slice(0, 10) : val
  )

const mdxCompileOptions: CompileOptions = {
  outputFormat: 'function-body',
  remarkPlugins: [remarkGfm, remarkMath, remarkAlert],
  rehypePlugins: [
    rehypeSlug,
    rehypeCodeTitles,
    [
      rehypeShiki,
      {
        theme: 'one-dark-pro',
        colorReplacements: {
          // The theme's background, replaced by the site's own
          '#282c34': 'var(--code)',
          // Comments, lighter so they stay readable
          '#7f848e': '#9aa1ad',
        },
        // Load only the languages the posts use. Blocks with no language, or one
        // Shiki does not know, are shown as plain text
        lazy: true,
        defaultLanguage: 'text',
        fallbackLanguage: 'text',
        transformers: [
          transformerMetaHighlight({ className: 'highlight-line' }),
        ],
      },
    ],
    rehypeKatex,
    [
      rehypeAutolinkHeadings,
      {
        properties: {
          className: ['anchor'],
        },
      },
    ],
    rehypePresetMinify,
  ],
}

async function compileMdx(
  context: Pick<Context, 'cache'>,
  content: string
): Promise<string> {
  return context.cache(content, async (source) => {
    const compiled = await compile(source, mdxCompileOptions)
    return String(compiled)
  })
}

function getReadingTime(content: string) {
  const { text, minutes, time, words } = readingTime(content)
  return { text, minutes, time, words }
}

const posts = defineCollection({
  name: 'posts',
  directory: 'data/posts',
  include: '**/*.mdx',
  schema: z.object({
    title: z.string(),
    date: dateString,
    tags: z.array(z.string()).default([]),
    lastmod: dateString.optional(),
    draft: z.boolean().optional(),
    summary: z.string().optional(),
    images: z.union([z.string(), z.array(z.string())]).optional(),
    content: z.string(),
  }),
  transform: async (doc, context) => {
    const mdx = await compileMdx(context, doc.content)
    const slug = doc._meta.path
    const path = `posts/${slug}`
    const firstImage = Array.isArray(doc.images) ? doc.images[0] : doc.images

    return {
      ...doc,
      mdx,
      slug,
      path,
      filePath: `posts/${doc._meta.filePath}`,
      readingTime: getReadingTime(doc.content),
      structuredData: {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        author: {
          '@type': 'Person',
          name: siteMetadata.author,
          url: siteMetadata.siteUrl,
        },
        headline: doc.title,
        datePublished: doc.date,
        dateModified: doc.lastmod || doc.date,
        description: doc.summary,
        // Search engines need a full URL here
        image: new URL(
          firstImage ?? siteMetadata.socialBanner,
          siteMetadata.siteUrl
        ).href,
        url: `${siteMetadata.siteUrl}/${path}`,
      },
    }
  },
})

const authors = defineCollection({
  name: 'authors',
  directory: 'data/authors',
  include: '**/*.mdx',
  schema: z.object({
    name: z.string(),
    avatar: z.string().nullish(),
    occupation: z.string().nullish(),
    company: z.string().nullish(),
    email: z.string().nullish(),
    twitter: z.string().nullish(),
    linkedin: z.string().nullish(),
    github: z.string().nullish(),
    content: z.string(),
  }),
  transform: async (doc, context) => {
    const mdx = await compileMdx(context, doc.content)
    const slug = doc._meta.path

    return {
      ...doc,
      mdx,
      slug,
      path: `authors/${slug}`,
      filePath: `authors/${doc._meta.filePath}`,
      readingTime: getReadingTime(doc.content),
    }
  },
})

export default defineConfig({
  content: [posts, authors],
})
