import { ReactNode } from 'react'
import siteMetadata from '@/data/siteMetadata'

interface Props {
  children: ReactNode
}

export default function AuthorLayout({ children }: Props) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-3 sm:px-6 xl:max-w-5xl xl:px-0">
      <div className="divide-y divide-line">
        <div className="space-y-2 pt-6 pb-8 md:space-y-5">
          <h1 className="text-3xl leading-9 font-extrabold sm:text-3xl sm:leading-10 md:text-4xl md:leading-14">
            About Me
          </h1>
          <p>{siteMetadata.description}</p>
        </div>
        <div className="prose max-w-none py-8 xl:col-span-2">{children}</div>
      </div>
    </div>
  )
}
