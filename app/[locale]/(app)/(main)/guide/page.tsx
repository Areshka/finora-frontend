import { defineMessage } from '@formatjs/intl'

import { Guide } from '@/views/guide'

import { getCurrentLocaleByParam } from '@/shared/services/intl/i18n.config'
import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/guide',
  isPublic: true,
  title: defineMessage({ id: 'meta.guide.title', defaultMessage: 'How to use Finora' }),
  description: defineMessage({
    id: 'meta.guide.description',
    defaultMessage:
      'Step by step: import a PrivatBank statement, check the categories and read your month on the dashboard.',
  }),
})

const GuidePage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const locale = getCurrentLocaleByParam((await params).locale)

  return <Guide locale={locale} />
}

export default GuidePage
