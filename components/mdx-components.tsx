import * as runtime from 'react/jsx-runtime'
import Image from 'next/image'
import { runSync } from '@mdx-js/mdx'
import type { MDXComponents } from 'mdx/types'

import { CustomPre } from './mdx/Pre'

const mdxComponents: MDXComponents = {
  // The page title is the only h1, so a `#` heading in the content becomes an h2
  h1: ({ children, ...props }) => (
    <h2 {...props} className="mdx-h1">
      {children}
    </h2>
  ),
  Image: (props) => <Image {...props} alt={props?.alt} />,
  pre: (props) => <CustomPre {...props} />,
  Hidden: (props) => <div className="hidden" {...props} />,
}

interface MdxProps {
  code: string
}

export function MDXRenderer({ code }: MdxProps) {
  const { default: MDXContent } = runSync(code, {
    ...runtime,
    baseUrl: import.meta.url,
  })

  return <MDXContent components={mdxComponents} />
}
