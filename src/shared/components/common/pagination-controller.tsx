'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Route } from 'next'
import Link from 'next/link'
import { ReactNode } from 'react'
import { useIntl } from 'react-intl'

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
} from '@/shared/components/ui/pagination'

import { FormattedMessage } from '@/shared/components/intl'
import { Icon } from '@/shared/components/primitives/icon'
import { Button } from '../ui/button'

interface BasePaginationProps {
  page: number
  totalPages: number
  createUrl?: (page: number) => string
  onChangePage?: (page: number) => void
}

export const PaginationController = ({
  page,
  totalPages,
  createUrl,
  onChangePage,
}: BasePaginationProps) => {
  const intl = useIntl()

  if (totalPages <= 1) return null

  const renderPaginationLink = (
    pageNumber: number,
    children: ReactNode,
    isNavigation?: boolean,
  ) => {
    const isDisabled = isNavigation && (pageNumber < 1 || pageNumber > totalPages)
    const isActive = !isNavigation && page === pageNumber

    if (createUrl) {
      return (
        <PaginationLink
          href={createUrl(pageNumber)}
          isActive={isActive}
          isDisabled={isDisabled}
          asChild
          size={isNavigation ? 'md' : 'icon'}
          className={isNavigation ? undefined : 'h-11 w-11'}
          onClick={(e) => {
            if (onChangePage) {
              e.preventDefault()
              e.stopPropagation()
              onChangePage(pageNumber)
            }
          }}
        >
          <Link
            href={createUrl(pageNumber) as Route}
            className={isNavigation ? 'flex items-center gap-1 active:bg-accent' : undefined}
          >
            {children}
          </Link>
        </PaginationLink>
      )
    }

    return (
      <Button
        variant={isActive ? 'outline' : 'ghost'}
        disabled={isDisabled}
        aria-current={isActive ? 'page' : undefined}
        size={isNavigation ? 'md' : 'icon'}
        onClick={(e) => {
          e?.preventDefault()
          onChangePage?.(pageNumber)
        }}
        className={isNavigation ? 'flex items-center gap-1' : 'h-11 w-11'}
      >
        {children}
      </Button>
    )
  }

  const renderPageNumbers = () => {
    const items: ReactNode[] = []
    const maxVisiblePages = 5

    if (totalPages <= maxVisiblePages) {
      return Array.from({ length: totalPages }, (_, index) => (
        <PaginationItem key={index + 1}>
          {renderPaginationLink(index + 1, index + 1)}
        </PaginationItem>
      ))
    }

    items.push(<PaginationItem key={1}>{renderPaginationLink(1, 1)}</PaginationItem>)

    if (page > 3) {
      items.push(
        <PaginationItem key="ellipsis-start">
          <PaginationEllipsis />
        </PaginationItem>,
      )
    }

    const start = Math.max(2, page - 1)
    const end = Math.min(totalPages - 1, page + 1)

    items.push(
      ...Array.from({ length: end - start + 1 }, (_, index) => (
        <PaginationItem key={start + index}>
          {renderPaginationLink(start + index, start + index)}
        </PaginationItem>
      )),
    )

    if (page < totalPages - 2) {
      items.push(
        <PaginationItem key="ellipsis-end">
          <PaginationEllipsis />
        </PaginationItem>,
      )
    }

    items.push(
      <PaginationItem key={totalPages}>
        {renderPaginationLink(totalPages, totalPages)}
      </PaginationItem>,
    )

    return items
  }

  return (
    <Pagination
      aria-label={intl.formatMessage({ id: 'pagination.label', defaultMessage: 'Pages' })}
    >
      <PaginationContent className="flex-wrap justify-center">
        <PaginationItem>
          {renderPaginationLink(
            page - 1,
            <>
              <Icon as={ChevronLeft} className="h-4 w-4" />
              <span className="max-sm:sr-only">
                <FormattedMessage id="pagination.previous" defaultMessage="Previous" />
              </span>
            </>,
            true,
          )}
        </PaginationItem>

        {renderPageNumbers()}

        <PaginationItem>
          {renderPaginationLink(
            page + 1,
            <>
              <span className="max-sm:sr-only">
                <FormattedMessage id="pagination.next" defaultMessage="Next" />
              </span>
              <Icon as={ChevronRight} className="h-4 w-4" />
            </>,
            true,
          )}
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
