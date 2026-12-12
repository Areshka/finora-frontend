import { createIntl } from '@formatjs/intl'

import { Locale } from '@/shared/services/intl/i18n.config'

export const getServerIntl = async (locale: Locale) => {
  const shortLocale = locale.split('-')[0]
  const messages = await import(`../../../application/locales/${shortLocale}/${shortLocale}.json`)

    .then((module) => module.default as Record<string, string>)
    .catch(() => ({}))

  return createIntl({
    locale,
    messages,
  })
}

export const getDirection = (_locale: Locale) => 'ltr'
