import bundleAnalyzer from '@next/bundle-analyzer'
import withSvgr from 'next-plugin-svgr'

const getDomain = (url = '') => (url ? new URL(url).hostname : '')

const assetsDomain = getDomain(process.env.ASSETS_URL)
const appDomain = getDomain(process.env.NEXT_PUBLIC_APP_URL)

const getRemotePatterns = () => {
  const basePatterns = [
    {
      protocol: 'https',
      hostname: 'picsum.photos',
      port: '',
      pathname: '/**',
    },
    {
      protocol: 'https',
      hostname: 'images.unsplash.com',
      port: '',
      pathname: '/**',
    },
  ]

  // Add dynamic domains if they exist
  const dynamicPatterns = []

  if (assetsDomain) {
    dynamicPatterns.push({
      protocol: 'https',
      hostname: assetsDomain,
      port: '',
      pathname: '/**',
    })
  }

  if (appDomain) {
    dynamicPatterns.push({
      protocol: 'https',
      hostname: appDomain,
      port: '',
      pathname: '/**',
    })
  }

  return [...basePatterns, ...dynamicPatterns]
}

const trueEnv = ['true', '1', 'yes']

const withBundleAnalyzer = bundleAnalyzer({
  enabled: trueEnv.includes(process.env.ANALYZE ?? 'false'),
})

// Features
const NEXTJS_IGNORE_ESLINT = trueEnv.includes(process.env.NEXTJS_IGNORE_ESLINT ?? 'false')
const NEXTJS_IGNORE_TYPECHECK = trueEnv.includes(process.env.NEXTJS_IGNORE_TYPECHECK ?? 'false')

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Do not let `next dev` / `next build` write agent instructions into AGENTS.md
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  // next-plugin-svgr only configures webpack; Turbopack needs its own rule
  turbopack: {
    rules: {
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },
  env: {
    NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV || undefined,
    NEXTAUTH_URL: process.env.NEXTAUTH_URL || undefined,
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET || undefined,
    NEXT_PUBLIC_IMGPROXY_ORIGIN_HOST: process.env.NEXT_PUBLIC_IMGPROXY_ORIGIN_HOST || undefined,
  },
  images: {
    remotePatterns: getRemotePatterns(),
  },
  typescript: {
    ignoreBuildErrors: NEXTJS_IGNORE_TYPECHECK,
  },
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
}

const withSvgPlugin = (config) => {
  const svgrOptions = {
    svgrOptions: {
      svgo: true,
    },
  }

  return withSvgr(config, svgrOptions)
}

const nextConfigWithPlugins = () => {
  const plugins = [withBundleAnalyzer, withSvgPlugin]

  return plugins.reduce((acc, next) => next(acc), nextConfig)
}

export default nextConfigWithPlugins
