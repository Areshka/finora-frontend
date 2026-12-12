import type { StorybookConfig } from '@storybook/nextjs'
import nextEnv from '@next/env'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)

// Load .env files using Next.js env loader
const projectDir = join(dirname(fileURLToPath(import.meta.url)), '..')
nextEnv.loadEnvConfig(projectDir)

function getAbsolutePath(value: string): string {
  return dirname(require.resolve(join(value, 'package.json')))
}

/**
 * Next.js 16 loads SWC bindings lazily via `loadBindings()`.
 * @storybook/nextjs 9 still calls `transform()` / `isWasm()` synchronously,
 * which throws "bindings not loaded yet" unless we initialize them first.
 */
async function ensureNextSwcBindings() {
  const nextSwc = require('next/dist/build/swc') as {
    loadBindings?: () => Promise<unknown>
    isWasm?: () => Promise<boolean>
    getBindingsSync?: () => { isWasm?: boolean }
  }

  if (typeof nextSwc.loadBindings === 'function') {
    await nextSwc.loadBindings()
  }

  if (typeof nextSwc.isWasm !== 'function' && typeof nextSwc.getBindingsSync === 'function') {
    nextSwc.isWasm = async () => Boolean(nextSwc.getBindingsSync?.().isWasm)
  }
}

const config = {
  staticDirs: ['../public'],
  stories: [
    './tokens/**/*.stories.@(js|jsx|ts|tsx)',
    '../src/**/*.mdx',
    '../src/**/*.stories.@(js|jsx|ts|tsx)',
  ],
  addons: [
    getAbsolutePath('@storybook/addon-links'),
    getAbsolutePath('@storybook/addon-docs'),
    getAbsolutePath('storybook-addon-tag-badges'),
    getAbsolutePath('@storybook/addon-designs'),
  ],
  features: { experimentalRSC: true },
  framework: {
    name: getAbsolutePath('@storybook/nextjs'),
    options: {},
  },
  env: (config) => ({
    ...config,
    // Required environment variables for @t3-oss/env-core validation
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001',
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
    NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV || 'local',
    NEXT_PUBLIC_IS_BROWSER: 'true',
  }),
  webpackFinal: async (config) => {
    await ensureNextSwcBindings()

    if (config.resolve) {
      config.resolve.alias = {
        ...config.resolve.alias,
        '@/auth': join(projectDir, 'auth'),
        '@': join(projectDir, 'src'),
      }
    }

    return config
  },
} satisfies StorybookConfig

export default config
