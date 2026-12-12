'use client'

import { useEffect } from 'react'
import { FormattedMessage } from 'react-intl'

import { Button } from '@/shared/components/ui/button'
import { Text } from '@/shared/components/ui/text'

export interface ErrorScreenProps {
  error: Error & { digest?: string }
  reset: () => void
}

export const ErrorScreen = ({ error, reset }: ErrorScreenProps) => {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <section className="flex flex-col flex-1">
      <div className="container-xl flex flex-1 items-center justify-center text-center w-full py-20">
        <div className="flex w-full sm:w-[600px] flex-col items-center gap-4">
          <Text as="h1" variant="h3" weight="bold" className="text-foreground">
            <FormattedMessage id="error.title" defaultMessage="Something went wrong!" />
          </Text>

          <Text variant="body3" className="text-foreground">
            <FormattedMessage
              id="error.description"
              defaultMessage="We're unable to process your request at this moment. Please try again later. We apologize for the inconvenience and appreciate your patience."
            />
          </Text>

          <Button onClick={reset} size="lg" className="w-full sm:w-auto">
            <FormattedMessage id="error.tryAgain" defaultMessage="Try again" />
          </Button>
        </div>
      </div>
    </section>
  )
}
