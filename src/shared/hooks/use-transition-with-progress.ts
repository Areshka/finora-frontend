'use client'

import NProgress from 'nprogress'
import { useEffect, useTransition } from 'react'

export const useTransitionWithProgress = () => {
  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    if (isPending) {
      NProgress.start()
    } else {
      NProgress.done()
    }
  }, [isPending])

  return [isPending, startTransition] as const
}
