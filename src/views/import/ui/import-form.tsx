'use client'

import { useRouter } from 'next/navigation'

import type { Category } from '@/entities/category'

import { ImportStatement } from '@/features/import-statement'

import { localizePath } from '@/shared/services/intl/localize-path'
import { usePageLocale } from '@/shared/services/intl/use-page-locale'

/** The upload and review form; after saving it opens the month of the imported operations. */
export const ImportForm = ({ categories }: { categories: Category[] }) => {
  const router = useRouter()
  const locale = usePageLocale()

  return (
    <ImportStatement
      categories={categories}
      onSaved={(month) => router.push(localizePath(`/operations?month=${month}`, locale))}
    />
  )
}
