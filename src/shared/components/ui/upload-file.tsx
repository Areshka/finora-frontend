'use client'

import { File as FileIcon, UploadCloud, X } from 'lucide-react'
import { ReactNode, useState } from 'react'
import { type Accept, type FileRejection, useDropzone } from 'react-dropzone'
import { useIntl } from 'react-intl'

import { FormattedMessage } from '@/shared/components/intl'
import { Icon } from '@/shared/components/primitives/icon'
import { Button } from '@/shared/components/ui/button'
import { Loader } from '@/shared/components/ui/loader'
import { cn } from '@/shared/lib/utils'

const DEFAULT_MAX_SIZE = 1024 * 1024 * 5

export interface UploadFileProps {
  value: File | null
  onChange: (file: File | null) => void
  /** MIME types with their extensions; the dialog and the drop take only these. */
  accept: Accept
  /** In bytes. */
  maxSize?: number
  description?: ReactNode
  disabled?: boolean
  loading?: boolean
  /** An error about the chosen file, found after it was taken. */
  error?: string | null
  testID?: string
}

/** One file, dropped on the area or chosen by clicking it. */
export const UploadFile = ({
  value,
  onChange,
  accept,
  maxSize = DEFAULT_MAX_SIZE,
  description,
  disabled = false,
  loading = false,
  error,
  testID,
}: UploadFileProps) => {
  const intl = useIntl()
  const [dropError, setDropError] = useState<string>()

  const isDisabled = disabled || loading
  const errorMessage = dropError ?? error
  const formats = Object.values(accept).flat().join(', ')
  const limit = intl.formatNumber(maxSize / 1024 / 1024, {
    style: 'unit',
    unit: 'megabyte',
    maximumFractionDigits: 1,
  })

  const rejectionMessage = ({ errors }: FileRejection) => {
    switch (errors[0]?.code) {
      case 'file-too-large':
        return intl.formatMessage(
          { id: 'upload.tooLarge', defaultMessage: 'The file is larger than {limit}' },
          { limit },
        )
      case 'too-many-files':
        return intl.formatMessage({
          id: 'upload.tooMany',
          defaultMessage: 'Choose one file',
        })
      default:
        return intl.formatMessage(
          { id: 'upload.invalidType', defaultMessage: 'Only {formats} files are accepted' },
          { formats },
        )
    }
  }

  const { isDragActive, getRootProps, getInputProps } = useDropzone({
    accept,
    maxSize,
    multiple: false,
    disabled: isDisabled,
    onDrop: ([file], [rejection]) => {
      setDropError(rejection ? rejectionMessage(rejection) : undefined)
      if (file) onChange(file)
    },
  })

  return (
    <div className="flex w-full flex-col gap-3" data-testid={testID}>
      <div
        {...getRootProps({ role: 'button', 'aria-disabled': isDisabled })}
        className={cn(
          'relative flex cursor-pointer flex-col items-center justify-center px-6 sm:px-10',
          value ? 'py-5' : 'py-10',
          'rounded-theme-lg border border-dashed border-muted-foreground bg-card transition-colors',
          'hover:border-info-border hover:bg-info',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          isDragActive && 'border-info-border bg-info',
          errorMessage && 'border-destructive hover:border-destructive',
          isDisabled && 'cursor-not-allowed opacity-50 hover:border-muted-foreground hover:bg-card',
        )}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center gap-1">
          <span
            aria-hidden
            className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-primary"
          >
            <Icon as={UploadCloud} className="h-6 w-6" strokeWidth={1.5} />
          </span>
          <p className="text-center text-body4-medium">
            <FormattedMessage
              id="upload.title"
              defaultMessage="Drag a file here or click to choose"
            />
          </p>
          <p className="text-center text-body5-normal text-muted-foreground">
            <FormattedMessage
              id="upload.limits"
              defaultMessage="{formats}, no more than {limit}"
              values={{ formats, limit }}
            />
            {description ? <span className="block">{description}</span> : null}
          </p>
        </div>
      </div>

      {errorMessage ? (
        <p role="alert" className="text-body5-normal text-destructive">
          {errorMessage}
        </p>
      ) : null}

      {value ? (
        <div
          className={cn(
            'flex flex-row items-center gap-3 rounded-theme-lg border bg-card p-3 shadow-xs',
            error && 'border-destructive',
          )}
          title={value.name}
        >
          <span
            aria-hidden
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-theme-md bg-muted"
          >
            <Icon as={FileIcon} className="h-5 w-5" />
          </span>
          <div className="flex min-w-0 flex-1 flex-col">
            <p className="line-clamp-1 wrap-anywhere text-body4-medium text-foreground">
              {value.name}
            </p>
            <p className="text-body5-normal text-muted-foreground">
              {loading ? (
                <span role="status">
                  <FormattedMessage id="upload.reading" defaultMessage="Reading the file…" />
                </span>
              ) : (
                intl.formatNumber(value.size / 1024, {
                  style: 'unit',
                  unit: 'kilobyte',
                  maximumFractionDigits: 2,
                })
              )}
            </p>
          </div>
          {loading ? (
            <Loader className="mx-3 h-5 w-5 shrink-0 text-muted-foreground" />
          ) : (
            <Button
              variant="ghost"
              size="icon"
              className="h-11 w-11 shrink-0 rounded-full"
              disabled={disabled}
              aria-label={intl.formatMessage({
                id: 'upload.remove',
                defaultMessage: 'Remove the file',
              })}
              onClick={() => {
                setDropError(undefined)
                onChange(null)
              }}
            >
              <Icon as={X} className="h-4 w-4" />
            </Button>
          )}
        </div>
      ) : null}
    </div>
  )
}
