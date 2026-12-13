import { z } from 'zod'

export const GOOGLE_ISSUER = 'https://accounts.google.com'
const LOCAL_ADDRESS = /^http:\/\/(localhost|127\.0\.0\.1|\[::1\]):\d+$/

const booleanSchema = z
  .string()
  .refine((s) => s === 'true' || s === 'false')
  .transform((s) => s === 'true')

export const envSchema = {
  APP_ENV: z.enum(['local', 'staging', 'production']),
  NEXTAUTH_SECRET: z.string().min(1).optional(),
  // Google sign-in: off while either key is empty
  GOOGLE_CLIENT_ID: z.string().min(1).optional(),
  GOOGLE_CLIENT_SECRET: z.string().min(1).optional(),
  // Another issuer only on this machine, for the fake Google of the tests
  GOOGLE_ISSUER: z
    .string()
    .refine((value) => value === GOOGLE_ISSUER || LOCAL_ADDRESS.test(value), {
      error: `GOOGLE_ISSUER must be ${GOOGLE_ISSUER} or a localhost address`,
    })
    .default(GOOGLE_ISSUER),
  IS_BROWSER: booleanSchema,
  APP_URL: z.string().min(1),
  API_URL: z.string().min(1),
  IMG_PROXY_ORIGIN_HOST: z.string().min(1).optional(),
} as const

export type AppEnv = {
  [K in keyof typeof envSchema]: z.infer<(typeof envSchema)[K]>
}
