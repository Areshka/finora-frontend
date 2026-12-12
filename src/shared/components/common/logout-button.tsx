'use client'

import { useIntl } from 'react-intl'
import { VariantProps } from 'class-variance-authority'
import { Loader2 } from 'lucide-react'

import { Button, ButtonProps } from '@/shared/components/ui/button'
import { Text } from '@/shared/components/ui/text'
import { cn } from '@/shared/lib/utils'

import { signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'

const useLogout = () => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const handleLogout = () => {
    startTransition(async () => {
      await signOut()
      router.refresh()
    })
  }

  return { isPending, handleLogout }
}

interface LogoutButtonProps extends ButtonProps {
  weight?: VariantProps<typeof Text>['weight']
  textVariant?: VariantProps<typeof Text>['variant']
}

export const LogoutButton = ({
  className,
  textVariant = 'body4',
  weight = 'normal',
  children,
  ...props
}: LogoutButtonProps) => {
  const intl = useIntl()
  const { isPending, handleLogout } = useLogout()

  return (
    <Button
      variant="ghost"
      size="md"
      className={cn(
        'w-full inline-flex px-3 gap-2 bg-transparent hover:bg-transparent active:bg-transparent',
        className,
      )}
      onClick={handleLogout}
      disabled={isPending}
      aria-label={intl.formatMessage({ id: 'auth.logout', defaultMessage: 'Log out' })}
      {...props}
    >
      {isPending ? <Loader2 className="h-6 w-6 text-destructive animate-spin" /> : null}

      <Text as="span" variant={textVariant} weight={weight} className="text-destructive">
        {children ?? intl.formatMessage({ id: 'auth.logout', defaultMessage: 'Log out' })}
      </Text>
    </Button>
  )
}
