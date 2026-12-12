import { ChartPie } from 'lucide-react'

import { Icon } from '@/shared/components/primitives/icon'
import { LinkBase } from '@/shared/components/primitives/link-base'
import { Text } from '@/shared/components/ui/text'
import { cn } from '@/shared/lib/utils'

export const AuthBrand = ({ className }: { className?: string }) => (
  <LinkBase
    href="/"
    className={cn('inline-flex items-center gap-2 hover:no-underline', className)}
    ariaLabel="Finora"
  >
    <Icon as={ChartPie} />
    <Text as="span" variant="body3" weight="bold">
      Finora
    </Text>
  </LinkBase>
)
