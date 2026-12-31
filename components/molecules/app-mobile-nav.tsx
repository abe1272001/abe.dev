'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import headerNavLinks from '@/data/headerNavLinks'
import { Menu, X } from 'lucide-react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'

import { cn } from '@/lib/utils'

const AppMobileNav = () => {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen((prevState) => !prevState)
  }

  useEffect(() => {
    if (!isOpen) {
      document.body.classList.remove('overflow-hidden')
      return
    }
    document.body.classList.add('overflow-hidden')
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('overflow-hidden')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  return (
    <div className="sm:hidden">
      <button
        type="button"
        className="size-8 rounded-sm"
        aria-label="Toggle Menu"
        aria-expanded={isOpen}
        onClick={toggleMenu}
      >
        <Menu className={cn('size-8', isOpen ? 'hidden' : 'block')} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <m.div
            className="fixed top-0 left-0 z-50 block size-full bg-paper"
            initial={{
              x: '100%',
              y: '-100%',
              scale: 0,
              opacity: 0,
              borderRadius: '100%',
            }}
            animate={{
              x: 0,
              y: 0,
              scale: 1,
              opacity: 1,
              borderRadius: '0%',
            }}
            exit={{
              x: '100%',
              y: '-100%',
              scale: 0,
              opacity: 0,
              borderRadius: '100%',
            }}
            transition={{
              duration: 0.5,
              ease: 'easeInOut',
            }}
          >
            <button
              type="button"
              className="fixed top-4 right-4 size-8 rounded-sm"
              aria-label="Toggle Menu"
              onClick={toggleMenu}
            >
              <X className="size-8" />
            </button>
            <nav className="fixed mt-16 h-full">
              <ul>
                {headerNavLinks.map((link) => (
                  <li key={link.title} className="px-12 py-4">
                    <Link
                      href={link.href}
                      onClick={toggleMenu}
                      className="text-2xl font-bold tracking-[-0.02em] transition-colors hover:text-accent-text"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default AppMobileNav
