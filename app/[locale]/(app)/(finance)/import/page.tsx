import { defineMessage } from '@formatjs/intl'
import { getServerSession } from 'next-auth'

import { authConfig } from '@/auth'

import { getCategories } from '@/entities/category'

import { Import } from '@/views/import'

import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/import',
  title: defineMessage({ id: 'meta.import.title', defaultMessage: 'Import a statement' }),
  description: defineMessage({
    id: 'meta.import.description',
    defaultMessage: 'Upload a PrivatBank statement.',
  }),
})

export const dynamic = 'force-dynamic'

const ImportPage = async () => {
  const session = await getServerSession(authConfig)
  const categories = await getCategories(session?.accessToken ?? '')

  return <Import categories={categories} />
}

export default ImportPage
