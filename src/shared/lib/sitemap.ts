import { env } from '@/shared/env'

import { i18nConfig } from '@/shared/services/intl'

export const localizeSitemap = (url: string) => {
  const { locales, defaultLocale } = i18nConfig

  return locales.reduce(
    (acc, locale) => ({
      [locale]:
        locale === defaultLocale ? `${env.APP_URL}/${url}` : `${env.APP_URL}/${locale}/${url}`,
      ...acc,
    }),
    {},
  ) as Record<string, string>
}
