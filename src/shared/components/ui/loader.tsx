import { Icon } from '@/shared/components/primitives/icon'
import { Loader2, LucideProps } from 'lucide-react'
import { cn } from '../../lib/utils'

export const Loader = ({ size, className, ...props }: Omit<LucideProps, 'ref'>) => {
  const iconSize = size ?? 24
  return <Icon as={Loader2} size={iconSize} className={cn('animate-spin', className)} {...props} />
}
