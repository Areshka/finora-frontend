import { z } from 'zod'

const booleanSchema = z
  .string()
  .refine((s) => s === 'true' || s === 'false')
  .transform((s) => s === 'true')

export const envSchema = {
  APP_ENV: z.enum(['local', 'staging', 'production']),
  NEXTAUTH_SECRET: z.string().min(1).optional(),
  IS_BROWSER: booleanSchema,
  APP_URL: z.string().min(1),
  API_URL: z.string().min(1),
  IMG_PROXY_ORIGIN_HOST: z.string().min(1).optional(),
} as const

export type AppEnv = {
  [K in keyof typeof envSchema]: z.infer<(typeof envSchema)[K]>
}
