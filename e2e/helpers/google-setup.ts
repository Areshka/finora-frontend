/** Starts the fake Google for a run whose `.env` points at it. */
import { existsSync } from 'fs'

import { startFakeGoogle } from './fake-google'

export const fakeGoogleIssuer = (): string | null => {
  if (existsSync('.env')) process.loadEnvFile('.env')

  const issuer = process.env.GOOGLE_ISSUER ?? ''

  return issuer.startsWith('http://') ? issuer : null
}

export default async function globalSetup() {
  const issuer = fakeGoogleIssuer()

  return issuer ? startFakeGoogle(issuer) : undefined
}
