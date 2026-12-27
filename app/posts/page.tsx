import { allCoreContent, sortPosts } from '@/utils/contentlayer'
import { genPageMetadata } from 'app/seo'
import { allPosts } from 'contentlayer/generated'

import AppPageTitle from '@/components/molecules/app-page-title'
import AppPostCard from '@/components/molecules/app-post-card'
import SectionContainer from '@/components/section-container'

export const metadata = genPageMetadata({
  title: 'Posts',
  description: 'Abe Chen 的所有文章，主題包含 AI agent、前端與開發。',
})

export default function PostsPage() {
  const posts = allCoreContent(sortPosts(allPosts))

  return (
    <SectionContainer>
      <AppPageTitle>All Posts</AppPageTitle>
      <ul className="mt-12">
        {posts.map((post) => (
          <AppPostCard key={post.slug} post={post} />
        ))}
      </ul>
    </SectionContainer>
  )
}
