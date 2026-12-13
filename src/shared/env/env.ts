/* eslint-disable no-restricted-globals */
import { createEnv } from '@t3-oss/env-core'
import { type AppEnv, envSchema } from './schema'
import { createEnvWithoutPrefixes } from './utils'

const rawEnv = createEnv({
  server: {
    NEXTAUTH_SECRET: envSchema.NEXTAUTH_SECRET,
    GOOGLE_CLIENT_ID: envSchema.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: envSchema.GOOGLE_CLIENT_SECRET,
    GOOGLE_ISSUER: envSchema.GOOGLE_ISSUER,
  },
  clientPrefix: 'NEXT_PUBLIC_',
  client: {
    NEXT_PUBLIC_APP_URL: envSchema.APP_URL,
    NEXT_PUBLIC_API_URL: envSchema.API_URL,
    NEXT_PUBLIC_APP_ENV: envSchema.APP_ENV,
    NEXT_PUBLIC_IS_BROWSER: envSchema.IS_BROWSER,
  },
  runtimeEnv: {
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    GOOGLE_ISSUER: process.env.GOOGLE_ISSUER,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,
    NEXT_PUBLIC_IS_BROWSER: typeof window !== 'undefined' ? 'true' : 'false',
    NEXT_PUBLIC_IMG_PROXY_ORIGIN_HOST: process.env.NEXT_PUBLIC_IMG_PROXY_ORIGIN_HOST,
  },
  emptyStringAsUndefined: true,
})

export const env: AppEnv = createEnvWithoutPrefixes(rawEnv, 'NEXT_PUBLIC_')
