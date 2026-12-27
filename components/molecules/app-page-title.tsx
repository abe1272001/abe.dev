import { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function AppPageTitle({ children }: Props) {
  return (
    <h1 className="leading-1.18 max-w-[17em] text-[clamp(2.25rem,5.6vw,4.5rem)] font-extrabold tracking-[-0.04em]">
      {children}
    </h1>
  )
}
