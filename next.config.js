const { withContentlayer } = require('next-contentlayer2')

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Do not generate AGENTS.md when running `next dev`
  agentRules: false,
  experimental: { agentUpgrade: false },
  typescript: {
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    ignoreBuildErrors: true,
  },
}

module.exports = withContentlayer(nextConfig)
