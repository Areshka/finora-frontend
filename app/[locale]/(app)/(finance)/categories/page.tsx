import { defineMessage } from '@formatjs/intl'
import { getServerSession } from 'next-auth'

import { authConfig } from '@/auth'

import { getCategories } from '@/entities/category'

import { Categories } from '@/views/categories'

import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/categories',
  title: defineMessage({ id: 'meta.categories.title', defaultMessage: 'Categories' }),
  description: defineMessage({
    id: 'meta.categories.description',
    defaultMessage: 'Add and delete categories of operations.',
  }),
})

// The categories change with every action, so the page is read anew on each visit
export const dynamic = 'force-dynamic'

const CategoriesPage = async () => {
  const session = await getServerSession(authConfig)
  const categories = await getCategories(session?.accessToken ?? '')

  return <Categories categories={categories} />
}

export default CategoriesPage
