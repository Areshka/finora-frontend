import { parseValue, stringifyValue } from './value-parser'

export type WebStorageType = 'localStorage' | 'sessionStorage'

export const webStorageUtils = {
  get: <T>(key: string, type: WebStorageType = 'localStorage'): T | null => {
    if (typeof window === 'undefined') return null

    const storage = type === 'sessionStorage' ? window.sessionStorage : window.localStorage
    const item = storage.getItem(key)
    return item ? parseValue<T>(item) : null
  },

  set: (key: string, value: unknown, type: WebStorageType = 'localStorage'): void => {
    if (typeof window === 'undefined') return

    const storage = type === 'sessionStorage' ? window.sessionStorage : window.localStorage
    storage.setItem(key, stringifyValue(value))
  },

  remove: (key: string, type: WebStorageType = 'localStorage'): void => {
    if (typeof window === 'undefined') return

    const storage = type === 'sessionStorage' ? window.sessionStorage : window.localStorage
    storage.removeItem(key)
  },
}
