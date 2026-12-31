import './globals.css'
import '@/css/code-block.css'

import type { Metadata } from 'next'
import { Noto_Sans_TC, Roboto, Roboto_Mono } from 'next/font/google'
import siteMetadata from '@/data/siteMetadata'
import { Analytics as VercelAnalytics } from '@vercel/analytics/next'
import { Analytics, AnalyticsConfig } from 'analytics'

import { Footer } from '@/components/footer'
import Header from '@/components/header'
import { MotionProvider } from '@/components/motion-provider'
import { TailwindIndicator } from '@/components/tailwind-indicator'
import { ThemeProvider } from '@/components/theme-provider'

const roboto = Roboto({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto',
})

// Split into many small files; the browser only fetches the characters it needs
const notoSansTC = Noto_Sans_TC({
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  variable: '--font-noto-sans-tc',
})

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  variable: '--font-roboto-mono',
})

const basePath = process.env.BASE_PATH || ''

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: `${siteMetadata.title} | ${siteMetadata.tagline}`,
    template: `%s | ${siteMetadata.author}`,
  },
  description: siteMetadata.description,
  icons: {
    icon: {
      url: `${basePath}/static/favicons/favicon.ico`,
    },
    shortcut: `${basePath}/static/favicons/favicon.ico`,
    apple: `${basePath}/static/favicons/apple-touch-icon.png`,
    other: [
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '32x32',
        url: `${basePath}/static/favicons/favicon-32x32.png`,
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '16x16',
        url: `${basePath}/static/favicons/favicon-16x16.png`,
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '192x192',
        url: `${basePath}/static/favicons/android-chrome-192x192.png`,
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '512x512',
        url: `${basePath}/static/favicons/android-chrome-512x512.png`,
      },
    ],
  },
  manifest: `${basePath}/static/favicons/site.webmanifest`,
  openGraph: {
    title: `${siteMetadata.title} | ${siteMetadata.tagline}`,
    description: siteMetadata.description,
    url: `${basePath}/`,
    siteName: siteMetadata.title,
    images: [siteMetadata.socialBanner],
    locale: siteMetadata.locale,
    type: 'website',
  },
  alternates: {
    canonical: './',
    types: {
      'application/rss+xml': `${siteMetadata.siteUrl}/feed.xml`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    title: `${siteMetadata.title} | ${siteMetadata.tagline}`,
    card: 'summary_large_image',
    images: [siteMetadata.socialBanner],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang={siteMetadata.language}
      suppressHydrationWarning
      className={`scroll-smooth ${roboto.variable} ${notoSansTC.variable} ${robotoMono.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <MotionProvider>
            <div className="flex min-h-svh flex-col">
              <Header />
              <main className="flex-1 overflow-x-clip">{children}</main>
              <Footer />
            </div>
            <TailwindIndicator />
          </MotionProvider>
        </ThemeProvider>
        <VercelAnalytics />
        <Analytics
          analyticsConfig={siteMetadata.analytics as AnalyticsConfig}
        />
      </body>
    </html>
  )
}
