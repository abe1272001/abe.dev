import type { NextConfig } from 'next'
import { withContentCollections } from '@content-collections/next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  typedRoutes: true,
  // Do not generate AGENTS.md when running `next dev`
  agentRules: false,
  experimental: { agentUpgrade: false },
}

export default withContentCollections(nextConfig)
