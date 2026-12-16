'use client'

import { FormattedMessage } from 'react-intl'

import { Button } from '@/shared/components/ui/button'
import { Text } from '@/shared/components/ui/text'

export const NotFoundScreen = () => (
  <section className="flex flex-col flex-1">
    <div className="container-xl flex flex-1 items-center justify-center text-center w-full py-20">
      <div className="flex w-full sm:w-[600px] flex-col items-center gap-4">
        <Text variant="h1" weight="bold" className="text-foreground" aria-hidden>
          <FormattedMessage id="notFound.errorCode" defaultMessage="404" />
        </Text>
        <Text as="h1" variant="h3" weight="bold" className="text-foreground">
          <FormattedMessage
            id="notFound.title"
            defaultMessage="Oh no. {break} We lost this page."
            values={{
              break: <br className="md:hidden" />,
            }}
          />
        </Text>

        <Text variant="body3" className="text-foreground">
          <FormattedMessage
            id="notFound.description"
            defaultMessage="We searched everywhere but couldn't find what you're looking for. Let's find a better place for you to go."
          />
        </Text>

        <Button size="lg" asLink href="/" className="w-full sm:w-auto">
          <FormattedMessage id="notFound.backButton" defaultMessage="Back to Homepage" />
        </Button>
      </div>
    </div>
  </section>
)
