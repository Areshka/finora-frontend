'use client'

import { useIntl } from 'react-intl'
import { CheckCircle } from 'lucide-react'

import { Button } from '@/shared/components/ui/button'
import { Text } from '@/shared/components/ui/text'

export const AccountCreatedSuccessful = () => {
  const intl = useIntl()
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center justify-center w-14 h-14 bg-accent rounded-full">
          <CheckCircle className=" w-6 h-6 text-primary" />
        </div>

        <Text variant="h5" weight="bold">
          {intl.formatMessage({ id: 'auth.congratulations', defaultMessage: 'Congratulations' })}
        </Text>

        <Text variant="body3" className="text-center text-muted-foreground">
          {intl.formatMessage({
            id: 'auth.created.description',
            defaultMessage:
              'Thank you for joining us. Your account is successfully created. Please proceed to your profile to complete your setup and explore all available features.',
          })}
        </Text>
      </div>

      <Button asLink variant="secondary" size="lg" className="w-full" href="/account/my-account">
        {intl.formatMessage({ id: 'auth.created.button', defaultMessage: 'My Contact Details' })}
      </Button>
    </div>
  )
}
