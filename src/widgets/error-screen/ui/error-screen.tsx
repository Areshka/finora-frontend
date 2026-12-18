'use client'

import { useEffect } from 'react'

import { FormattedMessage } from '@/shared/components/intl'
import { Button } from '@/shared/components/ui/button'
import { Text } from '@/shared/components/ui/text'

export interface ErrorScreenProps {
  error: Error & { digest?: string }
  /** Reads the data of the failed segment anew and renders it again. */
  retry: () => void
}

export const ErrorScreen = ({ error, retry }: ErrorScreenProps) => {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <section className="flex flex-col flex-1">
      <div className="container-xl flex flex-1 items-center justify-center text-center w-full py-20">
        <div role="alert" className="flex w-full sm:w-[600px] flex-col items-center gap-4">
          <Text as="h1" variant="h3" weight="bold" className="text-foreground">
            <FormattedMessage id="error.title" defaultMessage="Something went wrong!" />
          </Text>

          <Text variant="body3" className="text-foreground">
            <FormattedMessage
              id="error.description"
              defaultMessage="We're unable to process your request at this moment. Please try again later. We apologize for the inconvenience and appreciate your patience."
            />
          </Text>

          <div className="flex w-full flex-col justify-center gap-3 sm:flex-row">
            <Button onClick={() => retry()} size="lg">
              <FormattedMessage id="error.tryAgain" defaultMessage="Try again" />
            </Button>

            <Button asLink href="/" size="lg" variant="outline">
              <FormattedMessage id="error.backHome" defaultMessage="Back to Homepage" />
            </Button>
          </div>

          {error.digest ? (
            <Text variant="body5" className="text-muted-foreground">
              <FormattedMessage
                id="error.code"
                defaultMessage="Error code: {code}"
                values={{ code: error.digest }}
              />
            </Text>
          ) : null}
        </div>
      </div>
    </section>
  )
}
