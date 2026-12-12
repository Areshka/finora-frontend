'use client'

import * as CollapsiblePrimitive from '@radix-ui/react-collapsible'
import { useEffect, useRef, useState } from 'react'

import { cn } from '@/shared/lib/utils'

const Collapsible = CollapsiblePrimitive.Root

const { CollapsibleTrigger } = CollapsiblePrimitive

const CollapsibleContent = ({
  ref: forwardedRef,
  className,
  forceMount,
  ...props
}: React.ComponentPropsWithoutRef<typeof CollapsiblePrimitive.CollapsibleContent> & {
  ref?: React.RefObject<React.ComponentRef<typeof CollapsiblePrimitive.CollapsibleContent>>
}) => {
  const localRef = useRef<HTMLDivElement>(null)
  const ref = forwardedRef || localRef
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return <div className={cn('text-body5-normal overflow-hidden', className)} {...props} />
  }

  return (
    <CollapsiblePrimitive.CollapsibleContent
      ref={ref}
      forceMount={forceMount}
      className={cn(
        'text-body5-normal overflow-hidden',
        'transition-all data-[state=closed]:animate-slide-up data-[state=open]:animate-slide-down',
        className,
      )}
      {...props}
    />
  )
}

CollapsibleContent.displayName = 'CollapsibleContent'

export { Collapsible, CollapsibleContent, CollapsibleTrigger }
