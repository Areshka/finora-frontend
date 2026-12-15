import { FormattedMessage } from '@/shared/components/intl'
import { Badge } from '@/shared/components/ui/badge'
import { cn } from '@/shared/lib/utils'

import type { Operation } from '../api/api'

interface OperationSummaryProps extends Pick<Operation, 'type' | 'description'> {
  /** The amount, already formatted for the language of the screen. */
  amount: string
  /** The date, card and the bank's word, already formatted as one line. */
  details: string
}

/** What an operation is: the description and amount, then when, which card and the bank's word. */
export const OperationSummary = ({ type, description, amount, details }: OperationSummaryProps) => (
  <div className="flex flex-col gap-1 min-w-0">
    <div className="flex flex-row items-start justify-between gap-3">
      <p className="min-w-0 wrap-anywhere text-body4-medium text-foreground">{description}</p>
      <p
        className={cn(
          'shrink-0 whitespace-nowrap text-body4-semibold',
          type === 'income' && 'text-success-foreground',
          type === 'transfer' && 'text-muted-foreground',
        )}
      >
        {amount}
      </p>
    </div>
    <p className="wrap-anywhere text-body5-normal text-muted-foreground">{details}</p>
    {type === 'transfer' ? (
      <Badge variant="outline" className="self-start">
        <FormattedMessage id="operation.transfer" defaultMessage="Transfer between own cards" />
      </Badge>
    ) : null}
  </div>
)
