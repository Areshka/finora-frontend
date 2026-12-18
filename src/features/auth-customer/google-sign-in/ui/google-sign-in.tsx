'use client'

import { useIntl } from 'react-intl'

import { Box } from '@/shared/components/primitives/box'
import { Button } from '@/shared/components/ui/button'
import { Separator } from '@/shared/components/ui/separator'
import { Text } from '@/shared/components/ui/text'

import { useGooglePopup } from '../model/use-google-popup'
import GoogleLogo from './google-logo.svg'

export const GoogleSignIn = () => {
  const intl = useIntl()
  const { isPending, open } = useGooglePopup()

  return (
    <Box className="flex flex-col gap-4">
      <Box className="flex flex-row items-center gap-3">
        <Separator className="flex-1" />
        <Text variant="body5" className="text-muted-foreground">
          {intl.formatMessage({ id: 'auth.google.or', defaultMessage: 'or' })}
        </Text>
        <Separator className="flex-1" />
      </Box>

      <Button
        size="lg"
        variant="outline"
        loading={isPending}
        disabled={isPending}
        onClick={open}
        // As a start icon, so that it gets the button's space before the text
        startIcon={<GoogleLogo aria-hidden className="size-5" />}
      >
        {intl.formatMessage({ id: 'auth.google.continue', defaultMessage: 'Continue with Google' })}
      </Button>
    </Box>
  )
}
