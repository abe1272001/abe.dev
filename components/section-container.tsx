import { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function SectionContainer({ children }: Props) {
  return (
    <div className="mx-auto max-w-300 px-6 pt-14 pb-24 md:pt-20">
      {children}
    </div>
  )
}
