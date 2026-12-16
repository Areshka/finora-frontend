'use client'

import { useRouter } from 'next/navigation'

import { usePendingRegion } from '@/shared/components/common/pending-region'
import { PaginationController } from '@/shared/components/common/pagination-controller'
import { usePagination } from '@/shared/hooks/use-pagination'

interface OperationsPaginationProps {
  page: number
  totalPages: number
}

export const OperationsPagination = ({ page, totalPages }: OperationsPaginationProps) => {
  const router = useRouter()
  const { createUrl } = usePagination()
  const { startTransition } = usePendingRegion()

  return (
    <PaginationController
      page={page}
      totalPages={totalPages}
      createUrl={createUrl}
      onChangePage={(next) => startTransition(() => router.push(createUrl(next)))}
    />
  )
}
