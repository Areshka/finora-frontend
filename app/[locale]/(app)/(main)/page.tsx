import { getCurrentLocaleByParam } from '@/shared/services/intl/i18n.config'

import { getHomeStats, Home } from '@/views/home'

// ISR: the totals on the page are at most a minute old
export const revalidate = 60

const HomePage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const locale = getCurrentLocaleByParam((await params).locale)

  return <Home locale={locale} stats={await getHomeStats()} />
}

export default HomePage
