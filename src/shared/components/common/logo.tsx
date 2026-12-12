import { LinkBase } from '@/shared/components/primitives/link-base'
import { HomeIcon } from 'lucide-react'

import { Icon } from '@/shared/components/primitives/icon'
import { cn } from '@/shared/lib/utils'

export const Logo = ({
  isDark = true,
  className,
  ariaLabel = 'Finora',
}: {
  isDark?: boolean
  className?: string
  ariaLabel?: string
}) => {
  return (
    <LinkBase href="/" className="items-center gap-1 hover:no-underline" ariaLabel={ariaLabel}>
      {isDark ? (
        <Icon as={HomeIcon} className={cn(className, 'text-black')} />
      ) : (
        <Icon as={HomeIcon} className={cn(className, 'text-white')} />
      )}
    </LinkBase>
  )
}
