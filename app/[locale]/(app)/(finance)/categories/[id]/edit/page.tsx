import { defineMessage } from '@formatjs/intl'
import { notFound } from 'next/navigation'
import { getServerSession } from 'next-auth'

import { authConfig } from '@/auth'

import { getCategories } from '@/entities/category'

import { CategoryFormPage } from '@/views/category-form'

import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/categories',
  title: defineMessage({ id: 'meta.categoryEdit.title', defaultMessage: 'Edit category' }),
  description: defineMessage({
    id: 'meta.categoryEdit.description',
    defaultMessage: 'Change or delete a category of operations.',
  }),
})

// The category changes with every save, so the page is read anew on each visit
export const dynamic = 'force-dynamic'

const EditCategoryPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const [session, { id }] = await Promise.all([getServerSession(authConfig), params])
  const categories = await getCategories(session?.accessToken ?? '')
  const category = categories.find((item) => item.id === id)

  if (!category) notFound()

  return <CategoryFormPage category={category} categories={categories} />
}

export default EditCategoryPage
