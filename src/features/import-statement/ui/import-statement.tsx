'use client'

import { useEffect, useState } from 'react'

import { ListChecks, TriangleAlert } from 'lucide-react'

import { FormattedMessage } from '@/shared/components/intl'
import type { Category } from '@/entities/category'
import { OPERATIONS_PAGE_SIZE } from '@/entities/operation'

import { PaginationController } from '@/shared/components/common/pagination-controller'
import { Icon } from '@/shared/components/primitives/icon'
import { Button } from '@/shared/components/ui/button'
import { UploadFile } from '@/shared/components/ui/upload-file'
import { cn } from '@/shared/lib/utils'

import { isMissingCategory, useImportStatement } from '../model/use-import-statement'

import { ReviewRow } from './review-row'

const XLSX = {
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
}

interface ImportStatementProps {
  /** Read by the server page. */
  categories: Category[]
  onSaved: (month: string) => void
}

/** Upload a statement, review its operations and save them. */
export const ImportStatement = ({ categories, onSaved }: ImportStatementProps) => {
  const {
    file,
    chooseFile,
    preview,
    isReading,
    fileError,
    choices,
    chooseCategory,
    markedRows,
    save,
    isSaving,
    saveError,
  } = useImportStatement({ onSaved })

  const [chosenPage, setChosenPage] = useState(1)
  const [focusRow, setFocusRow] = useState<number>()

  const operations = preview?.operations ?? []
  const totalPages = Math.max(1, Math.ceil(operations.length / OPERATIONS_PAGE_SIZE))
  const page = Math.min(chosenPage, totalPages)
  const first = (page - 1) * OPERATIONS_PAGE_SIZE
  const shown = operations.slice(first, first + OPERATIONS_PAGE_SIZE)
  const added = operations.filter(({ imported }) => !imported).length
  const missing = operations.filter((operation, row) =>
    isMissingCategory(operation, choices[row]),
  ).length
  const marked = new Set(markedRows)

  // The first expense without a category may be on another page: open it, then focus it
  useEffect(() => {
    if (focusRow === undefined || Math.floor(focusRow / OPERATIONS_PAGE_SIZE) + 1 !== page) return

    const trigger = document.getElementById(`category-${focusRow}`)
    trigger?.scrollIntoView({ block: 'center' })
    trigger?.focus({ preventScroll: true })
    setFocusRow(undefined)
  }, [focusRow, page])

  const handleSave = () => {
    const row = save()

    if (row !== undefined) {
      setChosenPage(Math.floor(row / OPERATIONS_PAGE_SIZE) + 1)
      setFocusRow(row)
    }
  }

  const handleFile = (chosen: File | null) => {
    setChosenPage(1)
    setFocusRow(undefined)
    chooseFile(chosen)
  }

  return (
    <div className="flex flex-col gap-4">
      <UploadFile
        value={file}
        onChange={handleFile}
        accept={XLSX}
        loading={isReading}
        disabled={isSaving}
        error={fileError}
        description={
          <FormattedMessage
            id="import.fileHint"
            defaultMessage="A statement exported from PrivatBank. The file is not kept."
          />
        }
      />

      {preview ? (
        <>
          <div
            className={cn(
              'flex flex-row items-start gap-3 rounded-theme-lg border p-4',
              missing ? 'border-warning-border bg-warning' : 'bg-card shadow-xs',
            )}
          >
            <span
              aria-hidden
              className={cn(
                'flex h-10 w-10 shrink-0 items-center justify-center rounded-full',
                missing ? 'bg-background text-warning-foreground' : 'bg-accent text-foreground',
              )}
            >
              <Icon as={missing ? TriangleAlert : ListChecks} className="h-5 w-5" />
            </span>
            <div className="flex min-w-0 flex-col gap-1">
              <p className="text-body4-medium">
                <FormattedMessage
                  id="import.summary"
                  defaultMessage="Operations in the file: {total}. New: {added}. Without a category: {missing}"
                  values={{ total: operations.length, added, missing }}
                />
              </p>
              {preview.skippedForeignCurrency ? (
                <p className="text-body5-normal text-muted-foreground">
                  <FormattedMessage
                    id="import.skipped"
                    defaultMessage="Rows skipped because the card is not in hryvnias: {count}"
                    values={{ count: preview.skippedForeignCurrency }}
                  />
                </p>
              ) : null}
            </div>
          </div>

          <ul className="flex flex-col gap-3">
            {shown.map((operation, index) => (
              <ReviewRow
                key={first + index}
                row={first + index}
                operation={operation}
                categories={categories}
                categoryId={choices[first + index]}
                isMarked={marked.has(first + index)}
                onChooseCategory={chooseCategory}
              />
            ))}
          </ul>

          {totalPages > 1 ? (
            <div className="flex flex-col items-center gap-3">
              <p className="text-body5-normal text-muted-foreground" data-testid="page-of">
                <FormattedMessage
                  id="import.pageOf"
                  defaultMessage="Page {page} of {totalPages}"
                  values={{ page, totalPages }}
                />
              </p>
              <PaginationController
                page={page}
                totalPages={totalPages}
                onChangePage={setChosenPage}
              />
            </div>
          ) : null}

          <div className="sticky bottom-3 z-10 flex flex-col gap-2 rounded-theme-lg border bg-card p-3 shadow-lg sm:pl-4">
            {saveError ? (
              <p role="alert" className="text-body5-medium text-destructive">
                {saveError}
              </p>
            ) : null}
            <div className="flex flex-row items-center justify-between gap-3">
              <p className="min-w-0 text-body5-normal text-muted-foreground">
                {added ? (
                  <FormattedMessage
                    id="import.toSave"
                    defaultMessage="To save: {added}"
                    values={{ added }}
                  />
                ) : (
                  <FormattedMessage
                    id="import.nothingNew"
                    defaultMessage="There is nothing new to save"
                  />
                )}
              </p>
              <Button
                className="shrink-0"
                loading={isSaving}
                disabled={!added}
                onClick={handleSave}
              >
                <FormattedMessage id="import.save" defaultMessage="Save operations" />
              </Button>
            </div>
          </div>
        </>
      ) : null}
    </div>
  )
}
