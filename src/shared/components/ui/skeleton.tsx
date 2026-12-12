import { cn } from '@/shared/lib/utils'

const Skeleton = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement> & {}) => (
  <div className={cn('animate-pulse rounded-theme-md bg-muted', className)} {...props} />
)

export { Skeleton }
