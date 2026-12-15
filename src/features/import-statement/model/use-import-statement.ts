'use client'

import { useMutation } from '@tanstack/react-query'
import { getSession, useSession } from 'next-auth/react'
import { useCallback, useState } from 'react'
import { useIntl } from 'react-intl'

import { toast } from '@/shared/components/ui/toaster'
import { ApiError } from '@/shared/services/api'
import { useTranslateValidation } from '@/shared/services/intl/validation-messages'

import { confirmImport, type PreviewedOperation, previewImport } from '../api/api'

/** Rows the API refused for their category, from its `operations.N.categoryId` errors. */
const refusedRows = (error: unknown): number[] => {
  if (!(error instanceof ApiError) || typeof error.error === 'string') return []

  return Object.keys(error.error.errors).flatMap((field) => {
    const row = /^operations\.(\d+)\.categoryId$/.exec(field)?.[1]

    return row ? [Number(row)] : []
  })
}

export const isMissingCategory = (operation: PreviewedOperation, categoryId?: string) =>
  operation.type === 'expense' && !operation.imported && !categoryId

interface UseImportStatement {
  /** Called once saved, with the month of the newest operation of the statement. */
  onSaved: (month: string) => void
}

export const useImportStatement = ({ onSaved }: UseImportStatement) => {
  const intl = useIntl()
  const translate = useTranslateValidation()
  const { data: session } = useSession()
  const accessToken = session?.accessToken ?? ''

  const [file, setFile] = useState<File | null>(null)
  const [choices, setChoices] = useState<Record<number, string>>({})
  const [markedRows, setMarkedRows] = useState<number[]>([])

  const preview = useMutation({
    // A file can be chosen before the session has loaded
    mutationFn: async (chosen: File) =>
      previewImport(accessToken || ((await getSession())?.accessToken ?? ''), chosen),
    onSuccess: ({ operations }) => {
      setChoices(
        Object.fromEntries(
          operations.flatMap(({ categoryId }, row) => (categoryId ? [[row, categoryId]] : [])),
        ),
      )
    },
  })

  const confirm = useMutation({
    mutationFn: (operations: PreviewedOperation[]) =>
      confirmImport(
        accessToken,
        // The whole list: the API counts equal rows against the ones saved before
        operations.map(
          ({ occurredAt, cardLast4, description, bankCategory, amount, type }, row) => ({
            occurredAt,
            cardLast4,
            description,
            bankCategory,
            amount,
            categoryId: type === 'expense' ? (choices[row] ?? null) : null,
          }),
        ),
      ),
    onSuccess: ({ saved, alreadyImported }, operations) => {
      // The month page is read from the server on every visit, so there is no cache to refresh
      toast({
        variant: 'success',
        title: intl.formatMessage(
          {
            id: 'import.saved',
            defaultMessage: 'Operations saved: {saved}. Already imported: {alreadyImported}',
          },
          { saved, alreadyImported },
        ),
      })

      const newest = operations.map(({ occurredAt }) => occurredAt).sort()[operations.length - 1]
      onSaved((newest ?? '').slice(0, 7))
    },
    onError: (error) => setMarkedRows(refusedRows(error)),
  })

  const errorText = (error: unknown) => {
    if (!error) return null

    if (error instanceof ApiError && typeof error.error === 'string') return translate(error.error)

    if (refusedRows(error).length) {
      return intl.formatMessage({
        id: 'import.missingCategories',
        defaultMessage: 'Choose a category for every expense',
      })
    }

    return intl.formatMessage({
      id: 'import.failed',
      defaultMessage: 'Something went wrong. Please try again',
    })
  }

  const chooseFile = (chosen: File | null) => {
    setFile(chosen)
    setChoices({})
    setMarkedRows([])
    confirm.reset()
    preview.reset()
    if (chosen) preview.mutate(chosen)
  }

  const chooseCategory = useCallback((row: number, categoryId: string) => {
    setChoices((current) => ({ ...current, [row]: categoryId }))
    setMarkedRows((current) => current.filter((marked) => marked !== row))
  }, [])

  /** Saves the list, or marks the expenses without a category and returns the first of them. */
  const save = (): number | undefined => {
    const operations = preview.data?.operations ?? []
    const missing = operations.flatMap((operation, row) =>
      isMissingCategory(operation, choices[row]) ? [row] : [],
    )

    setMarkedRows(missing)
    confirm.reset()
    if (!missing.length) confirm.mutate(operations)

    return missing[0]
  }

  return {
    file,
    chooseFile,
    preview: preview.data,
    isReading: preview.isPending,
    fileError: errorText(preview.error),
    choices,
    chooseCategory,
    markedRows,
    save,
    isSaving: confirm.isPending || confirm.isSuccess,
    saveError: markedRows.length
      ? intl.formatMessage({
          id: 'import.missingCategories',
          defaultMessage: 'Choose a category for every expense',
        })
      : errorText(confirm.error),
  }
}
