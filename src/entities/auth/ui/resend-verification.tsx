'use client'

import { useIntl } from 'react-intl'
import { Box } from '@/shared/components/primitives/box'
import { Button } from '@/shared/components/ui/button'
import { Text } from '@/shared/components/ui/text'
import { cn } from '@/shared/lib/utils'

interface ResendVerificationProps {
  isDisabled?: boolean
  isDescription?: boolean
  label?: string
  className?: string
  onClick?: () => Promise<void>
}

export const ResendVerification = ({
  isDisabled,
  label,
  isDescription = true,
  className,
  onClick,
}: ResendVerificationProps) => {
  const intl = useIntl()
  return (
    <Box className={cn('flex flex-col items-center gap-2', className)}>
      <Box className="flex items-center gap-2">
        {isDescription ? (
          <Text variant="body4">
            {intl.formatMessage({
              id: 'auth.code.notReceived',
              defaultMessage: "Didn't get the code?",
            })}
          </Text>
        ) : null}

        <Button variant="ghost" size="md" onClick={onClick} disabled={isDisabled}>
          {label ??
            intl.formatMessage({ id: 'auth.code.resend', defaultMessage: 'Click to Resend' })}
        </Button>
      </Box>

      {isDisabled ? (
        <Text variant="body5" className="text-muted-foreground text-center">
          {intl.formatMessage({
            id: 'auth.code.resendLimit',
            defaultMessage: 'Resend limit reached, please wait 60 seconds before trying again',
          })}
        </Text>
      ) : null}
    </Box>
  )
}
