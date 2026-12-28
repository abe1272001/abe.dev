const { withContentlayer } = require('next-contentlayer2')

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Do not generate AGENTS.md when running `next dev`
  agentRules: false,
  experimental: { agentUpgrade: false },
}

module.exports = withContentlayer(nextConfig)
