'use client'

import * as AvatarPrimitive from '@radix-ui/react-avatar'
import { cva } from 'class-variance-authority'
import { Sparkle } from 'lucide-react'
import * as React from 'react'

import { cn } from '@/shared/lib/utils'

type AvatarSize = 'sm' | 'md' | 'lg'
type AvatarStatusType = 'online' | 'offline' | 'updates' | 'company'

interface AvatarStatusProps {
  status?: 'online' | 'offline' | 'updates' | 'company'
  size?: 'sm' | 'md' | 'lg'
}

const avatarSize: Record<AvatarSize, string> = {
  sm: 'w-10 h-10',
  md: 'w-14 h-14',
  lg: 'w-18 h-18',
} as const

const avatarStatuses = cva(
  'absolute inset-e-0 rounded-full border border-white flex items-center justify-center',
  {
    variants: {
      status: {
        online: 'bg-success-foreground',
        offline: 'bg-error-foreground',
        updates: 'bg-secondary',
        company: 'bg-secondary',
      },
      size: {
        sm: 'w-3 h-3',
        md: 'w-4 h-4',
        lg: 'w-5 h-5',
      },
    },
  },
)

const AvatarStatus = ({ status, size }: AvatarStatusProps) => {
  if (!status) return null

  const isCompany = status === 'company'

  return (
    <>
      <span className={cn('top-0', avatarStatuses({ status, size }))} />

      {isCompany ? (
        <span className={cn('bottom-0', avatarStatuses({ status, size }))}>
          <Sparkle className="w-full h-full p-0.5 fill-white text-white" />
        </span>
      ) : null}
    </>
  )
}

interface AvatarProps extends React.ComponentPropsWithRef<typeof AvatarPrimitive.Root> {
  className?: string
  size?: AvatarSize
  status?: AvatarStatusType
}

const Avatar = ({ className, size, status, ref, ...props }: AvatarProps) => (
  <div className="relative inline-block">
    <AvatarPrimitive.Root
      ref={ref}
      className={cn(
        'flex shrink-0 overflow-hidden rounded-full',
        avatarSize[size ?? 'sm'],
        className,
      )}

      {...props}
    />
    <AvatarStatus status={status} size={size} />
  </div>
)

Avatar.displayName = AvatarPrimitive.Root.displayName

const AvatarImage = ({
  className,
  ref,
  ...props
}: React.ComponentPropsWithRef<typeof AvatarPrimitive.Image> & {}) => (
  <AvatarPrimitive.Image
    ref={ref}
    className={cn('aspect-square h-full w-full', className)}

    {...props}
  />
)
AvatarImage.displayName = AvatarPrimitive.Image.displayName

const AvatarFallback = ({
  className,
  ref,
  ...props
}: React.ComponentPropsWithRef<typeof AvatarPrimitive.Fallback> & {}) => (
  <AvatarPrimitive.Fallback
    ref={ref}
    className={cn(
      'flex h-full w-full items-center justify-center rounded-full bg-primary text-primary-foreground text-body4-normal',
      className,
    )}

    {...props}
  />
)
AvatarFallback.displayName = AvatarPrimitive.Fallback.displayName

export { Avatar, AvatarFallback, AvatarImage }
