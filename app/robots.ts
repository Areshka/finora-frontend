import { MetadataRoute } from 'next'

import { env } from '@/shared/env'

const robots = (): MetadataRoute.Robots => {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${env.APP_URL}/sitemap.xml`,
  }
}

export default robots
