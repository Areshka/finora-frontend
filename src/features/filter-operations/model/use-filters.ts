'use client'

import { useEffect, useRef, useState } from 'react'

import { type OperationFilters, toAmountBound } from '@/entities/operation'

import { usePendingRegion } from '@/shared/components/common/pending-region'

import { useOpenFilters } from './use-open-filters'

/** Typing is applied after a pause, so that not every letter reads the list. */
const TYPING_PAUSE = 500

export type FilterError = 'amount' | 'order'

const check = ({ from, to }: OperationFilters) => {
  const low = toAmountBound(from)
  const high = toAmountBound(to)

  return {
    low,
    high,
    fromError: low === null ? ('amount' as FilterError) : undefined,
    toError:
      high === null
        ? ('amount' as FilterError)
        : low && high && Number(low) > Number(high)
          ? ('order' as FilterError)
          : undefined,
  }
}

const toKey = (month: string, { category, from, to, search }: OperationFilters) =>
  JSON.stringify([month, category, from, to, search])

/** The fields of the filters: what is typed, what is wrong with it, and when it is applied. */
export const useFilters = (month: string, filters: OperationFilters) => {
  const open = useOpenFilters(month)
  const { isPending, navigations } = usePendingRegion()
  const [draft, setDraft] = useState(filters)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const requested = useRef<string>(undefined)
  const latest = useRef(filters)
  const { category, from, to, search } = filters

  const cancel = () => {
    clearTimeout(timer.current)
    timer.current = undefined
  }

  // "Back", "Reset", another month or link changed the address: the fields follow it and what
  // was typed is dropped. An address asked for here leaves the fields as they were typed
  useEffect(() => {
    latest.current = { category, from, to, search }
    const key = toKey(month, latest.current)

    if (isPending || key === requested.current) return

    requested.current = undefined
    cancel()
    setDraft(latest.current)
  }, [month, category, from, to, search])

  useEffect(() => {
    // The browser's "Back" is not a navigation of the region
    window.addEventListener('popstate', cancel)

    return () => {
      window.removeEventListener('popstate', cancel)
      cancel()
    }
  }, [])

  const apply = (next: OperationFilters) => {
    cancel()
    const { low, high, fromError, toError } = check(next)

    // A wrong amount is explained next to its field and leaves that bound as it was; the other
    // conditions apply. Bounds in the wrong order both stay as they were
    let bounds = { from: fromError ? from : (low ?? ''), to: toError ? to : (high ?? '') }
    const isReversed = bounds.from && bounds.to && Number(bounds.from) > Number(bounds.to)
    if (toError === 'order' || isReversed) bounds = { from, to }

    const wanted = { ...next, ...bounds }
    requested.current = toKey(month, wanted)
    open(wanted)
  }

  const change = (part: Partial<OperationFilters>, pause = TYPING_PAUSE) => {
    const next = { ...draft, ...part }
    setDraft(next)
    cancel()

    if (!pause) return apply(next)

    const startedAt = navigations.current
    timer.current = setTimeout(() => {
      // Something else was opened while the pause ran: what was typed belongs to the old page
      if (navigations.current !== startedAt) {
        timer.current = undefined
        setDraft(latest.current)
        return
      }

      apply(next)
    }, pause)
  }

  const { fromError, toError } = check(draft)

  return { draft, change, fromError, toError }
}
