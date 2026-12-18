import { defineMessage } from '@formatjs/intl'
import { getServerSession } from 'next-auth'

import { authConfig } from '@/auth'

import { getImports } from '@/entities/import'

import { Imports } from '@/views/imports'

import { getCurrentLocaleByParam } from '@/shared/services/intl/i18n.config'
import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/imports',
  title: defineMessage({ id: 'meta.imports.title', defaultMessage: 'Imports' }),
  description: defineMessage({
    id: 'meta.imports.description',
    defaultMessage: 'Imported statements, with a way to cancel one.',
  }),
})

export const dynamic = 'force-dynamic'

interface ImportsPageProps {
  params: Promise<{ locale: string }>
}

const ImportsPage = async ({ params }: ImportsPageProps) => {
  const [session, { locale }] = await Promise.all([getServerSession(authConfig), params])
  const imports = await getImports(session?.accessToken ?? '')

  return <Imports locale={getCurrentLocaleByParam(locale)} imports={imports} />
}

export default ImportsPage
