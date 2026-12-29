import { Box } from '@/shared/components/primitives/box'
import { ButtonBase } from '@/shared/components/primitives/button-base'
import { Icon } from '@/shared/components/primitives/icon'
import { TextBase, TextClassContext } from '@/shared/components/primitives/text-base'
import { cn } from '@/shared/lib/utils'
import { cva } from 'class-variance-authority'
import { X } from 'lucide-react'
import React from 'react'

const toastVariants = cva(
  'w-[376px] max-w-[calc(100vw-2rem)] ps-6 pe-8 py-6 relative rounded-theme-md border border-solid shadow-[0px_0px_2px_0px_rgba(199,207,216,0.70)] shadow-[0px_12px_24px_-4px_rgba(145,158,171,0.15)] flex flex-col justify-start items-start gap-2.5 overflow-hidden',
  {
    variants: {
      variant: {
        default: 'bg-card border-border',
        success: 'bg-success border-success',
        error: 'bg-destructive border-destructive',
        warning: 'bg-warning border-warning',
        info: 'bg-info border-info',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

const toastTitleVariants = cva('text-body5-semibold leading-snug', {
  variants: {
    variant: {
      default: 'text-foreground',
      success: 'text-success-foreground',
      error: 'text-destructive-foreground',
      warning: 'text-warning-foreground',
      info: 'text-info-foreground',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

const toastDescriptionVariants = cva('text-body5-normal leading-snug opacity-90', {
  variants: {
    variant: {
      default: 'text-muted-foreground',
      success: 'text-success-foreground',
      error: 'text-destructive-foreground',
      warning: 'text-warning-foreground',
      info: 'text-info-foreground',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

const toastTextContextVariants = cva('', {
  variants: {
    variant: {
      default: 'text-foreground',
      success: 'text-success-foreground',
      error: 'text-destructive-foreground',
      warning: 'text-warning-foreground',
      info: 'text-info-foreground',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

const toastCloseVariants = cva(
  'w-4 h-4 absolute inset-e-2 top-2 rounded-theme-sm overflow-hidden flex items-center justify-center',
  {
    variants: {
      variant: {
        default: 'text-muted-foreground/70',
        success: 'text-success-foreground/70',
        error: 'text-destructive-foreground/70',
        warning: 'text-warning-foreground/70',
        info: 'text-info-foreground/70',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

const toastActionVariants = cva('h-6 px-2 rounded-theme-sm flex justify-center items-center', {
  variants: {
    variant: {
      default: 'bg-foreground',
      success: 'bg-success-foreground',
      error: 'bg-destructive-foreground',
      warning: 'bg-warning-foreground',
      info: 'bg-info-foreground',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

const toastActionTextVariants = cva('text-xs font-normal leading-[18px]', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      success: 'text-success',
      error: 'text-destructive',
      warning: 'text-warning',
      info: 'text-info',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

interface ToastActionProps {
  label: string
  onPress?: () => void
  onClick?: () => void
}

interface ToastProps {
  title?: string
  description?: string
  icon?: React.ReactNode
  action?: ToastActionProps
  variant?: 'default' | 'success' | 'error' | 'warning' | 'info'
  onClose?: () => void
  className?: string
}

const Toast = ({
  ref,
  title,
  description,
  icon,
  action,
  variant = 'default',
  onClose,
  className,
  ...props
}: ToastProps & {
  ref?: React.RefObject<React.ComponentRef<typeof Box>>
}) => {
  const handleActionPress = () => {
    if (action?.onPress) action.onPress()
    if (action?.onClick) action.onClick()
  }

  return (
    <TextClassContext.Provider value={toastTextContextVariants({ variant })}>
      <Box ref={ref} className={cn(toastVariants({ variant }), className)} {...props}>
        {/* Close Button */}
        {onClose ? (
          <ButtonBase onPress={onClose} className={toastCloseVariants({ variant })}>
            <Icon as={X} size={16} />
          </ButtonBase>
        ) : null}

        {/* Content — avoid flex-1 on auto-height column (RN collapses text to 0) */}
        <Box className="w-full flex-row items-center justify-start gap-4">
          {icon ? <Box className="shrink-0">{icon}</Box> : null}

          <Box className="min-w-0 flex-1 flex-col items-start justify-start gap-2">
            {title ? (
              <TextBase className={toastTitleVariants({ variant })}>{title}</TextBase>
            ) : null}
            {description ? (
              <TextBase className={toastDescriptionVariants({ variant })}>{description}</TextBase>
            ) : null}
          </Box>

          {action ? (
            <ButtonBase onPress={handleActionPress} className={toastActionVariants({ variant })}>
              <TextBase className={toastActionTextVariants({ variant })}>{action.label}</TextBase>
            </ButtonBase>
          ) : null}
        </Box>
      </Box>
    </TextClassContext.Provider>
  )
}

Toast.displayName = 'Toast'

export { Toast }
export type { ToastActionProps, ToastProps }
