import { ReactNode } from 'react'
import siteMetadata from '@/data/siteMetadata'

interface Props {
  children: ReactNode
}

export default function AuthorLayout({ children }: Props) {
  return (
    <>
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        <div className="space-y-2 pt-6 pb-8 md:space-y-5">
          <h1 className="text-3xl leading-9 font-extrabold text-gray-900 sm:text-3xl sm:leading-10 md:text-4xl md:leading-14 dark:text-gray-100">
            About Me
          </h1>
          <p>{siteMetadata.description}</p>
        </div>
        <div className="prose max-w-none py-8 xl:col-span-2 dark:prose-invert">
          {children}
        </div>
      </div>
    </>
  )
}
