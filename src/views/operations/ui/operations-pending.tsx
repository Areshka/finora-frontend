'use client'

import { createContext, type ReactNode, use } from 'react'

import { cn } from '@/shared/lib/utils'
import { useTransitionWithProgress } from '@/shared/hooks/use-transition-with-progress'

type StartTransition = ReturnType<typeof useTransitionWithProgress>[1]

interface PendingState {
  isPending: boolean
  startTransition: StartTransition
}

const PendingContext = createContext<PendingState | null>(null)

/** Lets the controls and the list share one navigation in flight; the rest of the page stays on the server. */
export const OperationsPending = ({ children }: { children: ReactNode }) => {
  // The old page stays on screen, dimmed, until the server sends the new one
  const [isPending, startTransition] = useTransitionWithProgress()

  return <PendingContext value={{ isPending, startTransition }}>{children}</PendingContext>
}

export const useOperationsPending = () => {
  const state = use(PendingContext)
  if (!state) throw new Error('useOperationsPending must be used inside OperationsPending')

  return state
}

/** The list, dimmed while the next page loads. Its items come from the server as children. */
export const OperationsList = ({ children }: { children: ReactNode }) => {
  const { isPending } = useOperationsPending()

  return (
    <ul
      className={cn(
        'flex flex-col divide-y overflow-hidden rounded-theme-lg border bg-card shadow-xs',
        isPending && 'opacity-60 transition-opacity',
      )}
      aria-busy={isPending}
    >
      {children}
    </ul>
  )
}
