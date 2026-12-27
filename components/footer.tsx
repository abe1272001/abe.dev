import siteMetadata from '@/data/siteMetadata'

const LINKS = [
  { title: 'GitHub', href: siteMetadata.github },
  { title: 'LinkedIn', href: siteMetadata.linkedin },
  { title: 'X', href: siteMetadata.x },
  { title: 'Medium', href: siteMetadata.medium },
  { title: 'RSS', href: '/feed.xml' },
]

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-300 flex-wrap justify-between gap-x-8 gap-y-3 px-6 py-8 text-base font-medium">
        <p className="text-soft">
          &copy; {new Date().getFullYear()} {siteMetadata.author}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          {LINKS.map(({ title, href }) => (
            <li key={title}>
              <a
                href={href}
                className="transition-colors hover:text-accent-text"
              >
                {title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
