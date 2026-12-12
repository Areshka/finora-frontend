'use client'

import * as TooltipPrimitive from '@radix-ui/react-tooltip'
import * as React from 'react'

import { cn } from '@/shared/lib/utils'

const TooltipProvider = TooltipPrimitive.Provider

const Tooltip = TooltipPrimitive.Root

const TooltipTrigger = TooltipPrimitive.Trigger

const TooltipArrow = TooltipPrimitive.Arrow

const TooltipContent = ({
  ref,
  className,
  sideOffset = 4,
  ...props
}: React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content> & {
  ref?: React.RefObject<React.ComponentRef<typeof TooltipPrimitive.Content>>
}) => (
  <TooltipPrimitive.Content
    ref={ref}
    sideOffset={sideOffset}
    className={cn(
      'group',
      'relative z-50 rounded-theme-lg border border-info-border bg-info px-4 py-2 text-popover-foreground flex flex-col gap-1 animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
      className,
    )}

    {...props}
  >
    <div className="text-body4-semibold">{props.title}</div>
    <div className="text-body5-normal">{props.children}</div>
    <div
      className={cn(
        'absolute z-1 bg-info rounded-theme-lg',
        'group-data-[side=top]:bottom-0 group-data-[side=top]:inset-s-0 group-data-[side=top]:inset-e-0 group-data-[side=top]:w-[50%] group-data-[side=top]:h-px group-data-[side=top]:mx-auto',
        'group-data-[side=bottom]:top-0 group-data-[side=bottom]:inset-s-0 group-data-[side=bottom]:inset-e-0 group-data-[side=bottom]:w-[50%] group-data-[side=bottom]:h-px group-data-[side=bottom]:mx-auto',
        'group-data-[side=left]:top-0 group-data-[side=left]:bottom-0 group-data-[side=left]:inset-e-0 group-data-[side=left]:h-[50%] group-data-[side=left]:w-px group-data-[side=left]:my-auto',
        'group-data-[side=right]:top-0 group-data-[side=right]:bottom-0 group-data-[side=right]:inset-s-0 group-data-[side=right]:h-[50%] group-data-[side=right]:w-px group-data-[side=right]:my-auto',
      )}
    />
    <TooltipPrimitive.Arrow asChild>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="8"
        viewBox="0 0 14 8"
        className="fill-info stroke-info-border -translate-y-px"
      >
        <path
          d="M7.35352 6.93945C7.15827 7.13461 6.84173 7.13462 6.64648 6.93945L1.06055 1.35352C0.74571 1.03856 0.968743 0.500121 1.41406 0.5L12.5859 0.5C13.0313 0.500121 13.2543 1.03856 12.9395 1.35352L7.35352 6.93945Z"
          fill="fill-info"
          stroke="stroke-info-border"
        />
      </svg>
    </TooltipPrimitive.Arrow>
  </TooltipPrimitive.Content>
)

TooltipContent.displayName = TooltipPrimitive.Content.displayName

export { Tooltip, TooltipArrow, TooltipContent, TooltipProvider, TooltipTrigger }
