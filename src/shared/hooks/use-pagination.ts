'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { createSerializer, useQueryStates } from 'nuqs'

import { page as pageSchema } from '../schemas/search-params'

export const paginationSchema = {
  page: pageSchema,
}

const serializeParams = createSerializer(paginationSchema)

export const usePagination = () => {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [{ page }] = useQueryStates(paginationSchema, {
    shallow: false,
    history: 'push',
  })

  const createUrl = (newPage: number) => {
    const currentUrl = `${pathname}?${searchParams.toString()}`

    return serializeParams(currentUrl, {
      page: newPage,
    })
  }

  return {
    page,
    createUrl,
  }
}
