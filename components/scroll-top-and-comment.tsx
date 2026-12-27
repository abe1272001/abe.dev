'use client'

import { useEffect, useState } from 'react'
import siteMetadata from '@/data/siteMetadata'
import { ArrowUp, MessageSquareMoreIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

const ScrollTopAndComment = () => {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const handleWindowScroll = () => {
      if (window.scrollY > 50) setShow(true)
      else setShow(false)
    }

    window.addEventListener('scroll', handleWindowScroll)
    return () => window.removeEventListener('scroll', handleWindowScroll)
  }, [])

  const handleScrollTop = () => {
    window.scrollTo({ top: 0 })
  }
  const handleScrollToComment = () => {
    document.getElementById('comments-container')?.scrollIntoView()
  }
  return (
    <div
      className={cn(
        // Sticky, not fixed, so the buttons stop above the footer
        'pointer-events-none sticky bottom-8 z-10 -mt-24 mr-8 ml-auto hidden h-24 w-fit flex-col justify-end gap-3 md:flex',
        !show && 'invisible'
      )}
    >
      {siteMetadata.comments?.provider && (
        <button
          aria-label="Scroll To Comment"
          onClick={handleScrollToComment}
          className="pointer-events-auto rounded-full border border-line bg-paper p-2.5 transition-colors hover:text-accent-text"
        >
          <MessageSquareMoreIcon className="size-5" />
        </button>
      )}
      <button
        aria-label="Scroll To Top"
        onClick={handleScrollTop}
        className="pointer-events-auto rounded-full border border-line bg-paper p-2.5 transition-colors hover:text-accent-text"
      >
        <ArrowUp className="size-5" />
      </button>
    </div>
  )
}

export default ScrollTopAndComment
