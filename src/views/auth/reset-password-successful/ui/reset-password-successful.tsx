'use client'

import { useIntl } from 'react-intl'
import { Check } from 'lucide-react'
import { useRouter } from 'next/navigation'

import { Button } from '@/shared/components/ui/button'
import { Text } from '@/shared/components/ui/text'

export const ResetPasswordSuccessful = () => {
  const intl = useIntl()
  const router = useRouter()

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center justify-center w-14 h-14 bg-accent rounded-full">
          <Check className=" w-6 h-6 text-primary" />
        </div>

        <Text variant="h5" weight="bold">
          {intl.formatMessage({ id: 'auth.congratulations', defaultMessage: 'Congratulations' })}
        </Text>

        <Text variant="body3" className="text-center text-muted-foreground">
          {intl.formatMessage({
            id: 'auth.reset.success',
            defaultMessage: 'Your password has been changed successfully!',
          })}
        </Text>
      </div>

      <Button
        variant="secondary"
        size="lg"
        className="w-full"
        onClick={() => router.push('/sign-in')}
      >
        {intl.formatMessage({ id: 'auth.signIn', defaultMessage: 'Sign in' })}
      </Button>
    </div>
  )
}
