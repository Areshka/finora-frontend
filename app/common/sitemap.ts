import { MetadataRoute } from 'next'

import { env } from '@/shared/env'
import { localizeSitemap } from '@/shared/lib/sitemap'

const sitemap = (): MetadataRoute.Sitemap => [
  {
    url: `${env.APP_URL}/`,
    lastModified: new Date(),
    changeFrequency: 'yearly',
    priority: 1,
    alternates: {
      languages: localizeSitemap(`${env.APP_URL}/`),
    },
  },
]

export default sitemap
