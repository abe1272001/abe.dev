import siteMetadata from '@/data/siteMetadata'

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteMetadata.author,
  alternateName: '陳偉信',
  jobTitle: 'Software Engineer',
  url: siteMetadata.siteUrl,
  sameAs: [
    siteMetadata.github,
    siteMetadata.linkedin,
    siteMetadata.x,
    siteMetadata.medium,
  ],
}

/** Tells search engines who runs this site and which profiles are theirs. */
export default function PersonJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
    />
  )
}
