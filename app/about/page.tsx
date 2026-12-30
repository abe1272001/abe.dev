import AuthorLayout from '@/layouts/author-layout'
import { genPageMetadata } from 'app/seo'
import { allAuthors, Author } from 'contentlayer/generated'

import { MDXRenderer } from '@/components/mdx-components'
import PersonJsonLd from '@/components/person-json-ld'

export const metadata = genPageMetadata({
  title: 'About Me',
  description:
    '認識 Abe Chen（陳偉信）：前端出身、專注 AI agent 的軟體工程師。',
})

const Page = () => {
  const author = allAuthors.find((p) => p.slug === 'default') as Author

  return (
    <>
      <PersonJsonLd />
      <AuthorLayout author={author}>
        <MDXRenderer code={author.body.code} />
      </AuthorLayout>
    </>
  )
}

export default Page
