import { defineMessage } from '@formatjs/intl'
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'

import { authConfig } from '@/auth'

import { getCategories } from '@/entities/category'
import { getOperations, operationsPath, parseOperationsSearchParams } from '@/entities/operation'

import { Operations } from '@/views/operations'

import { createPageMetadata } from '@/shared/services/intl/page-metadata'
import { getCurrentLocaleByParam } from '@/shared/services/intl/i18n.config'
import { localizePath } from '@/shared/services/intl/localize-path'

export const generateMetadata = createPageMetadata({
  url: '/operations',
  title: defineMessage({ id: 'meta.operations.title', defaultMessage: 'Operations' }),
  description: defineMessage({
    id: 'meta.operations.description',
    defaultMessage: 'Operations by month.',
  }),
})

// The operations change with every import, so the page is read anew on each visit
export const dynamic = 'force-dynamic'

interface OperationsPageProps {
  params: Promise<{ locale: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

const OperationsPage = async ({ params, searchParams }: OperationsPageProps) => {
  const [session, { locale }, resolvedSearchParams] = await Promise.all([
    getServerSession(authConfig),
    params,
    searchParams,
  ])
  const accessToken = session?.accessToken ?? ''
  const { month, page, filters } = parseOperationsSearchParams(resolvedSearchParams)

  const [operations, categories] = await Promise.all([
    getOperations(accessToken, month, page, filters),
    getCategories(accessToken),
  ])

  // A page past the last one (from an old link or a typed address) goes to the last page
  const totalPages = Math.max(1, Math.ceil(operations.total / operations.pageSize))
  if (operations.total && page > totalPages) {
    redirect(
      localizePath(operationsPath(month, totalPages, filters), getCurrentLocaleByParam(locale)),
    )
  }

  return (
    <Operations
      locale={getCurrentLocaleByParam(locale)}
      month={month}
      page={page}
      filters={filters}
      operations={operations}
      categories={categories.map(({ id, name, icon, color }) => ({ id, name, icon, color }))}
    />
  )
}

export default OperationsPage
