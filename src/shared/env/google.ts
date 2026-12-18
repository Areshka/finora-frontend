import { env } from './env'

/** Server only: the keys never reach the browser. Nothing while either key is missing. */
export const googleKeys = (): { clientId: string; clientSecret: string } | null =>
  env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET
    ? { clientId: env.GOOGLE_CLIENT_ID, clientSecret: env.GOOGLE_CLIENT_SECRET }
    : null

export const isGoogleConfigured = (): boolean => googleKeys() !== null
