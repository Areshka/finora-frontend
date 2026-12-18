'use client'

import { useRouter } from 'next/navigation'
import { useCallback } from 'react'

import { type OperationFilters, operationsPath } from '@/entities/operation'

import { usePendingRegion } from '@/shared/components/common/pending-region'
import { localizePath } from '@/shared/services/intl/localize-path'
import { usePageLocale } from '@/shared/services/intl/use-page-locale'

/** Puts the filters into the address, on the first page; the server reads the list anew. */
export const useOpenFilters = (month: string) => {
  const router = useRouter()
  const locale = usePageLocale()
  const { startTransition } = usePendingRegion()

  return useCallback(
    (filters?: OperationFilters) =>
      startTransition(() =>
        router.replace(localizePath(operationsPath(month, 1, filters), locale), { scroll: false }),
      ),
    [month, router, locale, startTransition],
  )
}
