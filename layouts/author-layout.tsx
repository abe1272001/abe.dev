import { ReactNode } from 'react'
import Image from 'next/image'
import type { Author } from 'contentlayer/generated'

import AppPageTitle from '@/components/molecules/app-page-title'
import SectionContainer from '@/components/section-container'

interface Props {
  author: Pick<Author, 'name' | 'avatar'>
  children: ReactNode
}

export default function AuthorLayout({ author, children }: Props) {
  return (
    <SectionContainer>
      <AppPageTitle>About Me</AppPageTitle>
      <div className="mt-10 flex flex-col gap-8 md:mt-16 md:flex-row">
        {author.avatar && (
          <div className="w-40 shrink-0 md:w-1/4">
            <Image
              src={author.avatar}
              alt={author.name}
              width={460}
              height={460}
              sizes="(min-width: 768px) 25vw, 10rem"
              priority
              className="w-full"
            />
          </div>
        )}
        <div className="prose min-w-0 flex-1">{children}</div>
      </div>
    </SectionContainer>
  )
}
