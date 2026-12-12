'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useEffect, useState } from 'react'

interface ReactQueryProviderProps {
  children?: React.ReactNode
}

export const ReactQueryProvider = ({ children }: ReactQueryProviderProps) => {
  // eslint-disable-next-line react/hook-use-state
  const [queryClient] = useState(() => {
    const queryClientInitial = new QueryClient({
      defaultOptions: {
        queries: {
          retry: 0,
          refetchInterval: false,
          refetchOnWindowFocus: false,
        },
      },
    })

    return queryClientInitial
  })

  // Mount Devtools only after hydration — module-level `typeof window` causes SSR mismatch
  const [isDevtoolsVisible, setIsDevtoolsVisible] = useState(false)

  useEffect(() => {
    const isWeb = typeof window !== 'undefined' && typeof document !== 'undefined'
    setIsDevtoolsVisible(isWeb)
  }, [])

  return (
    <QueryClientProvider client={queryClient}>
      {children}

      {isDevtoolsVisible ? <ReactQueryDevtools initialIsOpen={false} /> : null}
    </QueryClientProvider>
  )
}
