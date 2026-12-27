'use client'

import { useEffect, useRef } from 'react'

/** The page's line, which fills up as the article is read. */
export default function ReadingProgress({ target }: { target: string }) {
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const update = () => {
      const article = document.getElementById(target)
      if (!article || !track.current) return
      const end = article.getBoundingClientRect().bottom + scrollY
      const read = Math.min(1, scrollY / Math.max(1, end - innerHeight))
      track.current.style.setProperty('--read', String(Math.max(0, read)))
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  }, [target])

  return (
    <div
      ref={track}
      aria-hidden="true"
      className="sticky top-0 z-20 h-0.75 bg-line"
    >
      <div className="h-full origin-left scale-x-(--read,0) bg-accent" />
    </div>
  )
}
