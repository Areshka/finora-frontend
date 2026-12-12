'use client'

import { useQueryStates } from 'nuqs'

import { useTransitionWithProgress } from '@/shared/hooks/use-transition-with-progress'

import { page, sort } from '../schemas/search-params'

export const sortBySchema = {
  page,
  sort,
}

type SortOption = 'newest' | 'oldest'

export const useSortBy = () => {
  const [, startTransition] = useTransitionWithProgress()
  const [searchParams, setSearchParams] = useQueryStates(sortBySchema, {
    shallow: false,
    startTransition,
    history: 'push',
    urlKeys: {
      sort: 'sort',
    },
  })

  const handleSort = (value: string) => {
    void setSearchParams({
      sort: value,
      page: 1,
    })
  }
  return {
    sort: searchParams.sort as SortOption,
    handleSort,
  }
}
