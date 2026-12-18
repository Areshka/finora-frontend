import { defineMessage } from '@formatjs/intl'
import { getServerSession } from 'next-auth'

import { authConfig } from '@/auth'

import { getCategories } from '@/entities/category'
import { getDashboard } from '@/entities/dashboard'
import { parseMonth } from '@/entities/operation'

import { Dashboard } from '@/views/dashboard'

import { createPageMetadata } from '@/shared/services/intl/page-metadata'
import { getCurrentLocaleByParam } from '@/shared/services/intl/i18n.config'

export const generateMetadata = createPageMetadata({
  url: '/dashboard',
  title: defineMessage({ id: 'meta.dashboard.title', defaultMessage: 'Dashboard' }),
  description: defineMessage({
    id: 'meta.dashboard.description',
    defaultMessage: 'Income and expenses of a month.',
  }),
})

// The sums change with every operation, so the page is read anew on each visit
export const dynamic = 'force-dynamic'

interface DashboardPageProps {
  params: Promise<{ locale: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

const DashboardPage = async ({ params, searchParams }: DashboardPageProps) => {
  const [session, { locale }, resolvedSearchParams] = await Promise.all([
    getServerSession(authConfig),
    params,
    searchParams,
  ])
  const accessToken = session?.accessToken ?? ''
  const month = parseMonth(resolvedSearchParams)

  const [dashboard, categories] = await Promise.all([
    getDashboard(accessToken, month),
    getCategories(accessToken),
  ])

  return (
    <Dashboard
      locale={getCurrentLocaleByParam(locale)}
      month={month}
      dashboard={dashboard}
      categories={categories}
    />
  )
}

export default DashboardPage
