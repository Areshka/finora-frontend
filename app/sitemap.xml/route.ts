import { env } from '@/shared/env'

const generateSiteMapIndex = () => {
  const sitemaps = ['/common/sitemap.xml']

  return `<?xml version="1.0" encoding="UTF-8"?>
  <sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     ${sitemaps
       .map((path) => {
         return `
           <sitemap>
               <loc>${`${env.APP_URL}${path}`}</loc>
           </sitemap>
         `
       })
       .join('')}
   </sitemapindex>
 `
}

export const GET = () => {
  const body = generateSiteMapIndex()

  return new Response(body, {
    status: 200,
    headers: {
      'Cache-control': 'public, s-maxage=86400, stale-while-revalidate',
      'content-type': 'application/xml',
    },
  })
}
