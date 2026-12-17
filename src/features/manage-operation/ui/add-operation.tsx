'use client'

import { Plus } from 'lucide-react'
import { useState } from 'react'

import { FormattedMessage } from '@/shared/components/intl'
import { Icon } from '@/shared/components/primitives/icon'
import { Button } from '@/shared/components/ui/button'

import { LazyOperationFormDialog } from './lazy-operation-form-dialog'

/** The "Add an operation" button and its form. */
export const AddOperation = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button
        className="w-full sm:w-auto"
        startIcon={<Icon as={Plus} className="h-4 w-4" />}
        onClick={() => setIsOpen(true)}
      >
        <FormattedMessage id="operations.add" defaultMessage="Add an operation" />
      </Button>
      {isOpen ? <LazyOperationFormDialog onClose={() => setIsOpen(false)} /> : null}
    </>
  )
}
