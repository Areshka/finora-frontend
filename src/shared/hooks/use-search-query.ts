'use client'

import { useQueryStates } from 'nuqs'
import { useEffect, useState } from 'react'

import { useDebounce } from '@/shared/hooks/use-debounce'
import { useTransitionWithProgress } from '@/shared/hooks/use-transition-with-progress'

import { page, query } from '../schemas/search-params'

export const searchQuerySchema = {
  page,
  query,
}

export const useSearchQuery = () => {
  const [, startTransition] = useTransitionWithProgress()

  const [searchParams, setSearchParams] = useQueryStates(searchQuerySchema, {
    shallow: false,
    startTransition,
    history: 'push',
    urlKeys: {
      query: 'query',
    },
  })

  const [inputValue, setInputValue] = useState(searchParams.query)

  const debouncedInputValue = useDebounce(inputValue, 500)

  const handleSearch = (value: string) => {
    setInputValue(value)
  }

  useEffect(() => {
    void setSearchParams({
      query: debouncedInputValue,
      page: 1,
    })
  }, [debouncedInputValue, setSearchParams])

  return {
    query: inputValue,
    handleSearch,
  }
}
