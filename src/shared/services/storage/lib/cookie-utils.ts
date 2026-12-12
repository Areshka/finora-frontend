export interface CookieConfig {
  secure?: boolean
  maxAge?: number
  domain?: string
  path?: string
  expires?: Date | string
  sameSite?: 'strict' | 'lax' | 'none'
}

const toString = (value: Date): string =>
  typeof value.toUTCString === 'function' ? value.toUTCString() : value.toString()

export const cookieUtils = {
  getAll: (): Record<string, string> => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return {}
    }

    return document.cookie
      .split('; ')
      .filter(Boolean)
      .map((cookie) => cookie.split('='))
      .reduce((res: Record<string, string>, [key, value]) => {
        if (key !== undefined && value !== undefined) {
          res[decodeURIComponent(key.trim())] = decodeURIComponent(value.trim())
        }
        return res
      }, {})
  },

  get: (key: string): string | null => {
    return cookieUtils.getAll()[key] ?? null
  },

  set: (key: string, value: string, config?: CookieConfig): void => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return
    }

    const { maxAge, domain, path, expires, sameSite } = config ?? {}
    const cookieParts = [`${encodeURIComponent(key)}=${encodeURIComponent(value)}`]

    if (config?.secure) cookieParts.push('secure')
    if (maxAge && !Number.isNaN(maxAge)) cookieParts.push(`max-age=${maxAge}`)
    if (domain) cookieParts.push(`domain=${domain}`)
    if (path) cookieParts.push(`path=${path}`)
    if (expires) {
      const stringExpiresDate = typeof expires === 'string' ? expires : toString(expires)
      cookieParts.push(`expires=${stringExpiresDate}`)
    }
    if (sameSite) cookieParts.push(`samesite=${sameSite}`)

    document.cookie = cookieParts.join(';')
  },

  remove: (key: string, config?: CookieConfig): void => {
    cookieUtils.set(key, '', { ...config, maxAge: 0 })
  },
}
