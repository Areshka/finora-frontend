import type { Config } from 'next-i18n-router/dist/types'

export const localesEnum = {
  en: 'en',
  uk: 'uk',
} as const

export const locales = [localesEnum.en, localesEnum.uk] as const

export type Locale = (typeof locales)[number]

export const defaultLocale = localesEnum.uk
export const defaultCurrency = 'USD'

export const i18nConfig: Config = {
  locales,
  defaultLocale,
  // Ukrainian unless the user picked another language, whatever the browser prefers
  localeDetector: false,
}

export const getCurrentLocaleByParam = (locale: string) =>
  (i18nConfig.locales.find((l) => l === locale) ?? i18nConfig.defaultLocale) as Locale
