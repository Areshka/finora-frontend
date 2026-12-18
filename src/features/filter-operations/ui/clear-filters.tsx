'use client'

import { FormattedMessage } from '@/shared/components/intl'
import { Button } from '@/shared/components/ui/button'

import { useOpenFilters } from '../model/use-open-filters'

/** Drops every condition; the fields follow the address. */
export const ClearFilters = ({ month }: { month: string }) => {
  const open = useOpenFilters(month)

  return (
    <Button variant="outline" size="sm" onClick={() => open()}>
      <FormattedMessage id="filters.reset" defaultMessage="Reset" />
    </Button>
  )
}
