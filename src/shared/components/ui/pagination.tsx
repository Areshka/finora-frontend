import { Slot } from '@radix-ui/react-slot'
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react'
import * as React from 'react'

import { Icon } from '@/shared/components/primitives/icon'
import { ButtonProps, buttonVariants } from '@/shared/components/ui/button'
import { cn } from '@/shared/lib/utils'

const Pagination = ({ className, ...props }: React.ComponentProps<'nav'> & {}) => (
  <nav
    role="navigation"
    aria-label="pagination"
    className={cn('mx-auto flex w-full justify-center', className)}

    {...props}
  />
)
Pagination.displayName = 'Pagination'

const PaginationContent = ({
  ref,
  className,
  ...props
}: React.ComponentProps<'ul'> & {
  ref?: React.RefObject<HTMLUListElement>
}) => (
  <ul
    ref={ref}
    className={cn('flex flex-row items-center gap-1', className)}

    {...props}
  />
)
PaginationContent.displayName = 'PaginationContent'

const PaginationItem = ({
  ref,
  className,
  ...props
}: React.ComponentProps<'li'> & {
  ref?: React.RefObject<HTMLLIElement>
}) => <li ref={ref} className={className} {...props} />
PaginationItem.displayName = 'PaginationItem'

type PaginationLinkProps = {
  isActive?: boolean
  isDisabled?: boolean
  asChild?: boolean
} & Pick<ButtonProps, 'size'> &
  React.ComponentProps<'a'>

const PaginationLink = ({
  ref,
  className,
  isActive,
  isDisabled,
  size = 'icon',
  asChild = false,
  ...props
}: PaginationLinkProps & {
  ref?: React.RefObject<HTMLAnchorElement>
}) => {
  const Comp = asChild ? Slot : 'a'

  return (
    <Comp
      ref={ref}
      aria-current={isActive ? 'page' : undefined}
      aria-disabled={isDisabled}
      className={cn(
        buttonVariants({
          variant: isActive ? 'outline' : 'ghost',
          size,
        }),
        'active:bg-accent hover:bg-accent',
        isDisabled && 'pointer-events-none opacity-50',
        className,
      )}

      {...props}
    />
  )
}
PaginationLink.displayName = 'PaginationLink'

const PaginationPrevious = ({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) => (
  <PaginationLink
    aria-label="Go to previous page"
    size="md"
    className={cn('gap-1 active:bg-accent', className)}
    {...props}
  >
    <Icon as={ChevronLeft} className="h-4 w-4 rtl:rotate-180" />
    <span>Previous</span>
  </PaginationLink>
)
PaginationPrevious.displayName = 'PaginationPrevious'

const PaginationNext = ({ className, ...props }: React.ComponentProps<typeof PaginationLink>) => (
  <PaginationLink
    aria-label="Go to next page"
    size="md"
    className={cn('gap-1 active:bg-accent', className)}
    {...props}
  >
    <span>Next</span>
    <Icon as={ChevronRight} className="h-4 w-4 rtl:rotate-180" />
  </PaginationLink>
)
PaginationNext.displayName = 'PaginationNext'

const PaginationEllipsis = ({ className, ...props }: React.ComponentProps<'span'> & {}) => (
  <span
    aria-hidden
    className={cn('flex h-9 w-9 items-center justify-center', className)}

    {...props}
  >
    <Icon as={MoreHorizontal} className="h-4 w-4 rtl:rotate-180" />
    <span className="sr-only">More pages</span>
  </span>
)
PaginationEllipsis.displayName = 'PaginationEllipsis'

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
}
