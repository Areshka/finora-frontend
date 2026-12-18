import { defineMessage } from '@formatjs/intl'

import { getCurrentLocaleByParam } from '@/shared/services/intl/i18n.config'
import { createPageMetadata } from '@/shared/services/intl/page-metadata'

import { getHomeStats, Home } from '@/views/home'

// ISR: the totals on the page are at most a minute old
export const revalidate = 60

export const generateMetadata = createPageMetadata({
  url: '/',
  isPublic: true,
  isFullTitle: true,
  hasPreviewImage: true,
  title: defineMessage({
    id: 'meta.home.title',
    defaultMessage: 'Finora — track spending from your PrivatBank statement',
  }),
  description: defineMessage({
    id: 'meta.home.description',
    defaultMessage:
      'Finora reads your PrivatBank statement and suggests categories. Check them and see where your money went this month.',
  }),
})

const HomePage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const locale = getCurrentLocaleByParam((await params).locale)

  return <Home locale={locale} stats={await getHomeStats()} />
}

export default HomePage
