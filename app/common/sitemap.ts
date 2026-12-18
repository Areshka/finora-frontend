import { MetadataRoute } from 'next'

import { env } from '@/shared/env'
import { locales } from '@/shared/services/intl/i18n.config'
import { languageAlternates, localizedPath } from '@/shared/services/intl/localized-url'

const PUBLIC_PATHS = ['/', '/guide', '/terms-and-conditions']

const sitemap = (): MetadataRoute.Sitemap =>
  PUBLIC_PATHS.flatMap((path) =>
    locales.map((locale) => ({
      url: `${env.APP_URL}${localizedPath(path, locale)}`,
      lastModified: new Date(),
      alternates: {
        languages: languageAlternates(path, env.APP_URL),
      },
    })),
  )

export default sitemap
