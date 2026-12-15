'use client'

import { useRouter } from 'next/navigation'

import { PaginationController } from '@/shared/components/common/pagination-controller'
import { usePagination } from '@/shared/hooks/use-pagination'

import { useOperationsPending } from './operations-pending'

interface OperationsPaginationProps {
  page: number
  totalPages: number
}

export const OperationsPagination = ({ page, totalPages }: OperationsPaginationProps) => {
  const router = useRouter()
  const { createUrl } = usePagination()
  const { startTransition } = useOperationsPending()

  return (
    <PaginationController
      page={page}
      totalPages={totalPages}
      createUrl={createUrl}
      onChangePage={(next) => startTransition(() => router.push(createUrl(next)))}
    />
  )
}
