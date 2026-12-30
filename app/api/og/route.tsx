import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import siteMetadata from '@/data/siteMetadata'

// Next.js 15+ no longer caches GET handlers by default
export const dynamic = 'force-static'

// The light theme's colors in app/globals.css; CSS variables do not work here
const PAPER = '#ffffff'
const INK = '#111111'
const SOFT = '#5b6270'
const LINE = '#d9dce1'
const ACCENT = '#f6339a'

const PADDING = 72
const PORTRAIT = 320
const LINE_TOP = 488

/** Loads only the letters in `text`, in a format ImageResponse can read. */
async function loadFont(family: string, weight: 500 | 800, text: string) {
  const query = new URLSearchParams({
    family: `${family}:wght@${weight}`,
    text,
  })
  const css = await fetch(`https://fonts.googleapis.com/css2?${query}`)
  const url = /src: url\((.+?)\) format\('(?:truetype|opentype)'\)/.exec(
    await css.text()
  )?.[1]
  if (!url) throw new Error(`Could not load ${family} ${weight}`)

  const data = await (await fetch(url)).arrayBuffer()
  return { name: family, weight, data, style: 'normal' as const }
}

/** The share image. Save its output as public/static/images/og-image.png. */
export async function GET() {
  const { author, tagline, siteUrl } = siteMetadata
  const domain = new URL(siteUrl).host

  const [portrait, ...fonts] = await Promise.all([
    readFile(
      path.join(
        process.cwd(),
        'public/static/favicons/android-chrome-512x512.png'
      ),
      'base64'
    ),
    loadFont('Roboto', 800, author),
    loadFont('Roboto', 500, tagline + domain),
    loadFont('Noto Sans TC', 500, tagline),
  ])

  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        position: 'relative',
        width: '100%',
        height: '100%',
        background: PAPER,
        color: INK,
        fontFamily: 'Roboto, "Noto Sans TC"',
        fontWeight: 500,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          position: 'absolute',
          left: PADDING,
          bottom: 630 - LINE_TOP + 48,
        }}
      >
        <div
          style={{
            fontSize: 152,
            fontWeight: 800,
            letterSpacing: '-0.04em',
            lineHeight: 1,
          }}
        >
          {author}
        </div>
        <div style={{ fontSize: 40, lineHeight: 1.4, marginTop: 28 }}>
          {tagline}
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        src={`data:image/png;base64,${portrait}`}
        width={PORTRAIT}
        height={PORTRAIT}
        style={{
          position: 'absolute',
          right: PADDING,
          top: LINE_TOP - PORTRAIT - 48,
        }}
      />
      {/* The line that runs through every page */}
      <div
        style={{
          position: 'absolute',
          top: LINE_TOP,
          left: 0,
          width: '100%',
          height: 2,
          background: LINE,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: LINE_TOP - 2,
          left: 0,
          width: 1200 - PADDING - PORTRAIT,
          height: 6,
          background: ACCENT,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: PADDING,
          top: LINE_TOP + 44,
          fontSize: 32,
          color: SOFT,
        }}
      >
        {domain}
      </div>
    </div>,
    { width: 1200, height: 630, fonts }
  )
}
