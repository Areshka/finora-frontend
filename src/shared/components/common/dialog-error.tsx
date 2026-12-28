import type { ReactNode } from 'react'

import { FormattedMessage } from '@/shared/components/intl'
import { Text } from '@/shared/components/ui/text'
import type { FailureReason } from '@/shared/services/error'

interface DialogErrorProps {
  reason: FailureReason
  /** What went wrong and what to do; too many requests have a text of their own. */
  children: ReactNode
}

/**
 * Why the action of a dialog failed, shown inside it: a modal dialog hides a toast from a screen
 * reader. Remove it while the action runs again, so that a repeated failure is announced too.
 */
export const DialogError = ({ reason, children }: DialogErrorProps) => (
  <Text
    role="alert"
    variant="body5"
    className="rounded-theme-md bg-destructive p-3 wrap-anywhere text-destructive-foreground"
  >
    {reason === 'too-many-requests' ? (
      <FormattedMessage
        id="api.tooManyRequests"
        defaultMessage="You sent too many requests. Please wait a while then try again"
      />
    ) : (
      children
    )}
  </Text>
)
