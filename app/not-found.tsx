import Link from 'next/link'

import AppPageTitle from '@/components/molecules/app-page-title'
import SectionContainer from '@/components/section-container'

export default function NotFound() {
  return (
    <SectionContainer>
      <AppPageTitle>Not Found</AppPageTitle>
      <p className="mt-5 text-soft">Could not find requested resource.</p>
      <Link
        href="/"
        className="mt-8 inline-block font-medium text-accent-text underline underline-offset-4"
      >
        Back Home
      </Link>
    </SectionContainer>
  )
}
