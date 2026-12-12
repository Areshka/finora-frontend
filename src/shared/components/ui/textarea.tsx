import * as React from 'react'

import { cn } from '@/shared/lib/utils'

export type TextareaProps = Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange'> & {
  onChange?: (value: string) => void
  ref?: React.Ref<HTMLTextAreaElement>
}

const Textarea = React.memo<TextareaProps>(({ className, onChange, ref, ...props }) => {
  return (
    <textarea
      onChange={(e) => {
        onChange?.(e.target.value)
      }}
      className={cn(
        'flex min-h-20 w-full rounded-theme-md border border-input bg-background px-3 py-2 text-body5-normal ring-offset-background placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:text-destructive aria-invalid:focus-visible:ring-destructive',
        className,
      )}
      ref={ref}

      {...props}
    />
  )
})
Textarea.displayName = 'Textarea'

export { Textarea }
