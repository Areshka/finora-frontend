'use client'

import { useTheme } from 'next-themes'
import React from 'react'
import { Toaster as Sonner, toast as sonner } from 'sonner'
import { Toast as CustomToast } from './toast'

type ToasterProps = React.ComponentProps<typeof Sonner>

interface ActionOption {
  label: string
  onClick?: () => void
  onPress?: () => void
}

export interface ToastOptions {
  title?: string
  description?: string
  duration?: number
  icon?: string | React.ReactNode
  action?: ActionOption
  variant?: 'default' | 'success' | 'error' | 'warning' | 'info'
}

const toast = ({
  title,
  description,
  duration,
  icon,
  action,
  variant = 'default',
}: ToastOptions) => {
  sonner.custom(
    (t) => (
      <CustomToast
        title={title}
        description={description}
        icon={icon}
        action={
          action
            ? {
                label: action.label,
                onClick: action.onClick,
              }
            : undefined
        }
        variant={variant}
        onClose={() => sonner.dismiss(t)}
      />
    ),
    {
      duration,
    },
  )
}

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = 'system' } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps['theme']}
      className="toaster group"
      expand={false}
      // At the bottom it would cover the submit button of a narrow form column
      position="top-right"
      // Remove default styling since we're using custom components
      toastOptions={{
        unstyled: true,
      }}
      {...props}
    />
  )
}

export { toast, Toaster }
