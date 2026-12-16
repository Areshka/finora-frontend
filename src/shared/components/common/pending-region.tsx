'use client'

import { createContext, type ReactNode, type RefObject, use, useCallback, useRef } from 'react'

import { useTransitionWithProgress } from '@/shared/hooks/use-transition-with-progress'
import { cn } from '@/shared/lib/utils'

type StartTransition = ReturnType<typeof useTransitionWithProgress>[1]

interface PendingState {
  isPending: boolean
  startTransition: StartTransition
  /** How many navigations the region has started, to tell that one happened meanwhile. */
  navigations: RefObject<number>
}

const PendingContext = createContext<PendingState | null>(null)

/** Lets the controls of a page and what they change share one navigation in flight. */
export const PendingRegion = ({ children }: { children: ReactNode }) => {
  // The old page stays on screen, dimmed, until the server sends the new one
  const [isPending, start] = useTransitionWithProgress()
  const navigations = useRef(0)

  const startTransition = useCallback<StartTransition>(
    (callback) => {
      navigations.current += 1
      start(callback)
    },
    [start],
  )

  return (
    <PendingContext value={{ isPending, startTransition, navigations }}>{children}</PendingContext>
  )
}

export const usePendingRegion = () => {
  const state = use(PendingContext)
  if (!state) throw new Error('usePendingRegion must be used inside PendingRegion')

  return state
}

/** What is read anew by a navigation, dimmed while it loads. */
export const PendingContent = ({
  as: Component = 'div',
  className,
  children,
}: {
  as?: 'div' | 'ul'
  className?: string
  children: ReactNode
}) => {
  const { isPending } = usePendingRegion()

  return (
    <Component
      className={cn(className, isPending && 'opacity-60 transition-opacity')}
      aria-busy={isPending}
    >
      {children}
    </Component>
  )
}
