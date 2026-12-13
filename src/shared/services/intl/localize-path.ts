import { defaultLocale, locales, type Locale } from './i18n.config'

const localePrefix = new RegExp(`^/(${locales.join('|')})(?=[/?#]|$)`)

/** The path as it is without a language: `/en/sign-in` and `/sign-in` are the same page. */
export const delocalizePath = (path: string): string => {
  const rest = path.replace(localePrefix, '')

  return rest.startsWith('/') ? rest : `/${rest}`
}

/**
 * The address of an internal path in a language. A link without the prefix is redirected
 * for every language but the default one, and Next then prefetches it over and over.
 */
export const localizePath = (path: string, locale: Locale): string => {
  if (!path.startsWith('/') || path.startsWith('//')) return path
  if (locale === defaultLocale || localePrefix.test(path)) return path

  return `/${locale}${path === '/' ? '' : path}`
}
