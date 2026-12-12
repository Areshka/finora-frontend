import { type AppEnv } from './schema'

export function createEnvWithoutPrefixes<T extends Record<string, unknown>>(
  rawEnv: T,
  clientPrefix: string,
): AppEnv {
  const env = {} as Record<string, unknown>

  for (const [key, value] of Object.entries(rawEnv)) {
    if (key.startsWith(clientPrefix)) {
      const keyWithoutPrefix = key.replace(clientPrefix, '')
      env[keyWithoutPrefix] = value
    } else {
      env[key] = value
    }
  }

  return env as AppEnv
}
