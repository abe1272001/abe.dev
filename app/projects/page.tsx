import projectsData from '@/data/projectsData'
import { genPageMetadata } from 'app/seo'

import { formatDate } from '@/lib/utils'
import AppPageTitle from '@/components/molecules/app-page-title'
import SectionContainer from '@/components/section-container'

export const metadata = genPageMetadata({
  title: 'Projects',
  description: 'Abe Chen 的作品與簡報，主題是 AI agent。',
})

export default function ProjectsPage() {
  return (
    <SectionContainer>
      <AppPageTitle>Projects</AppPageTitle>
      <ul className="mt-12">
        {projectsData.map(({ title, description, date, href, linkLabel }) => (
          <li
            key={href}
            className="line-row flex flex-col gap-x-8 gap-y-2 pt-8 pb-9 md:flex-row"
          >
            <time
              dateTime={date}
              className="shrink-0 pt-1 text-base font-medium text-soft md:w-1/4"
            >
              {formatDate(date)}
            </time>
            <div className="min-w-0 flex-1">
              <h2 className="text-[clamp(1.4375rem,2.5vw,1.875rem)] leading-snug font-bold tracking-[-0.02em]">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="after:absolute after:inset-0"
                >
                  {title}
                </a>
              </h2>
              <p className="mt-2 text-soft">{description}</p>
              <p className="mt-2 text-base font-medium text-accent-text">
                {linkLabel ?? 'GitHub'}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </SectionContainer>
  )
}
