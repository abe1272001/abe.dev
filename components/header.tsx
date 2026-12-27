import Link from 'next/link'
import headerNavLinks from '@/data/headerNavLinks'
import siteMetadata from '@/data/siteMetadata'

import AppMobileNav from '@/components/molecules/app-mobile-nav'
import { ThemeSwitcher } from '@/components/theme-switcher'

export default function Header() {
  return (
    <header className="relative z-30 mx-auto flex w-full max-w-300 flex-wrap items-center justify-between gap-x-8 gap-y-1 p-6">
      <Link className="text-[1.375rem] font-bold tracking-[-0.02em]" href="/">
        {siteMetadata.headerTitle}
      </Link>
      <div className="flex items-center gap-4 sm:gap-6">
        <nav className="hidden gap-6 text-base font-medium sm:flex">
          {headerNavLinks
            .filter((link) => link.href !== '/')
            .map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-2 transition-colors hover:text-accent-text"
              >
                {link.title}
              </Link>
            ))}
        </nav>
        <ThemeSwitcher />
        <AppMobileNav />
      </div>
    </header>
  )
}
