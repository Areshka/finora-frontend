import { defineMessage } from '@formatjs/intl'

import { CategoryFormPage } from '@/views/category-form'

import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/categories/new',
  title: defineMessage({ id: 'meta.categoryNew.title', defaultMessage: 'Add category' }),
  description: defineMessage({
    id: 'meta.categoryNew.description',
    defaultMessage: 'Add a category of operations.',
  }),
})

const NewCategoryPage = () => <CategoryFormPage />

export default NewCategoryPage
