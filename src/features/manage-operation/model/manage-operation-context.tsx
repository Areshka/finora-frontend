'use client'

import { useRouter } from 'next/navigation'
import { createContext, type ReactNode, use, useMemo } from 'react'

import type { Category } from '@/entities/category'
import { operationsPath } from '@/entities/operation'

import { localizePath } from '@/shared/services/intl/localize-path'
import { usePageLocale } from '@/shared/services/intl/use-page-locale'

interface ManageOperationState {
  categories: Pick<Category, 'id' | 'name' | 'icon'>[]
  /** Called once an operation is added or changed, with the month it is counted in. */
  onSaved: (month: string) => void
  /** Called once an operation is deleted. */
  onDeleted: () => void
}

const ManageOperationContext = createContext<ManageOperationState | null>(null)

interface ManageOperationProviderProps {
  categories: Pick<Category, 'id' | 'name' | 'icon'>[]
  /** The month on screen, `YYYY-MM`. */
  month: string
  children: ReactNode
}

/**
 * Gives the form and the menus of the rows one list of categories, sent once with the page.
 * The page reads on the server, so after a change it is read again; an operation counted in
 * another month opens that month.
 */
export const ManageOperationProvider = ({
  categories,
  month,
  children,
}: ManageOperationProviderProps) => {
  const router = useRouter()
  const locale = usePageLocale()

  const state = useMemo<ManageOperationState>(
    () => ({
      categories,
      onSaved: (saved) =>
        saved === month
          ? router.refresh()
          : router.push(localizePath(operationsPath(saved), locale)),
      // A deleted last row of the page makes the server open the previous page
      onDeleted: () => router.refresh(),
    }),
    [categories, month, router, locale],
  )

  return <ManageOperationContext value={state}>{children}</ManageOperationContext>
}

export const useManageOperation = () => {
  const state = use(ManageOperationContext)
  if (!state) throw new Error('useManageOperation must be used inside ManageOperationProvider')

  return state
}
