import { defaultLocale, locales, type Locale } from './i18n.config'

/** The address of a page in one language: the default language has no prefix. */
export const localizedPath = (path: string, locale: Locale): string => {
  if (locale === defaultLocale) return path

  return path === '/' ? `/${locale}` : `/${locale}${path}`
}

/** The same page in every language, plus `x-default` for readers of any other one. */
export const languageAlternates = (path: string, origin = ''): Record<string, string> => {
  const address = (locale: Locale) => `${origin}${localizedPath(path, locale)}`

  return {
    ...Object.fromEntries(locales.map((locale) => [locale, address(locale)])),
    'x-default': address(defaultLocale),
  }
}
